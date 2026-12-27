"""Admin challenge gating/retry regression. Run against the local preview with Python."""
import asyncio
from pathlib import Path
from playwright.async_api import async_playwright, expect

ARTIFACTS = Path("/tmp/browser/admin-turnstile")
STUB = """
window.adminChallengeTest = { renders: 0, removes: 0 };
window.turnstile = {
  render(el, options) {
    window.adminChallengeTest.renders++;
    window.adminChallengeTest.options = options;
    el.textContent = 'Security check pending';
    return String(window.adminChallengeTest.renders);
  },
  remove() { window.adminChallengeTest.removes++; },
  reset() {}
};
"""


async def main():
    ARTIFACTS.mkdir(parents=True, exist_ok=True)
    async with async_playwright() as playwright:
        browser = await playwright.chromium.launch(headless=True)
        context = await browser.new_context()
        await context.route("https://challenges.cloudflare.com/turnstile/v0/api.js*",
                            lambda route: route.fulfill(content_type="application/javascript", body=STUB))
        page = await context.new_page()
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        await page.goto("http://localhost:8080/admin/dashboard", wait_until="domcontentloaded")
        signin = page.get_by_role("button", name="Sign In", exact=True)
        await expect(signin).to_be_disabled()
        await page.get_by_role("textbox", name="Administrator email").fill("admin@example.test")
        await page.get_by_placeholder("Password", exact=True).fill("synthetic-password")
        await page.wait_for_function("window.adminChallengeTest?.options")
        await expect(signin).to_be_disabled()
        await page.screenshot(path=str(ARTIFACTS / "pending.png"))

        # Token arrives, then expires: submission must become unavailable again.
        await page.evaluate("window.adminChallengeTest.options.callback('synthetic-challenge-for-regression-test')")
        await expect(signin).to_be_enabled()
        await page.evaluate("window.adminChallengeTest.options['expired-callback']()")
        await expect(signin).to_be_disabled()

        # Two real RPC rejections; each must remount and await a new token.
        for attempt in range(2):
            renders = await page.evaluate("window.adminChallengeTest.renders")
            await page.evaluate("window.adminChallengeTest.options.callback('synthetic-challenge-for-regression-test')")
            await expect(signin).to_be_enabled()
            await signin.click()
            await expect(page.get_by_role("alert")).to_have_text("Security check failed. Please verify again.")
            await page.wait_for_function("previous => window.adminChallengeTest.renders > previous", arg=renders)
            await expect(signin).to_be_disabled()
            await page.screenshot(path=str(ARTIFACTS / f"retry-{attempt + 1}.png"))

        await page.evaluate("window.adminChallengeTest.options.callback('synthetic-challenge-for-regression-test')")
        await expect(signin).to_be_enabled()
        await page.evaluate("window.adminChallengeTest.options['error-callback']()")
        await expect(signin).to_be_disabled()
        assert not errors, f"Unexpected browser runtime errors: {errors}"
        print("PASS: pending, expired and errored challenges block sign-in; two failed requests reset the widget.")
        print("PASS: no browser runtime errors; successful administrator credentials were not exercised.")
        await browser.close()


if __name__ == "__main__":
    asyncio.run(main())