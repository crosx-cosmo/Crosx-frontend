import { createServerFn } from "@tanstack/react-start";
import { useSession } from "@tanstack/react-start/server";
import { configSchema } from "@/lib/ai-config-schema";
import { requireAdmin } from "@/lib/admin-auth.functions";
import { DEFAULT_AI_CONFIG, AI_PROVIDERS, type AiConfig } from "@/lib/ai-config";

type ConfigSession = { config?: AiConfig; lastTest?: string };

export const getAiConfig = createServerFn({ method: "GET" })
  .middleware([requireAdmin])
  .handler(async () => {
    const password = process.env["ADMIN_SESSION_SECRET"];
    if (!password) throw new Error("Admin configuration unavailable");
    const session = await useSession<ConfigSession>({ password, name: "crosx-admin-ai", cookie: { httpOnly: true, secure: true, sameSite: "lax", path: "/admin" } });
    const configured = Boolean(process.env["UDC_CROSX_GEMINI_2_API_KEY"] && process.env["LOVABLE_API_KEY"]);
    return { config: { ...(session.data.config ?? DEFAULT_AI_CONFIG), apiKeyConfigured: configured }, lastTest: session.data.lastTest ?? null };
  });

export const saveAiConfig = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .inputValidator((input: unknown) => configSchema.parse(input))
  .handler(async ({ data }) => {
    const password = process.env["ADMIN_SESSION_SECRET"];
    if (!password) throw new Error("Admin configuration unavailable");
    const configured = Boolean(process.env["UDC_CROSX_GEMINI_2_API_KEY"] && process.env["LOVABLE_API_KEY"]);
    if (!configured) throw new Error("Gemini connection is not configured");
    const session = await useSession<ConfigSession>({ password, name: "crosx-admin-ai", cookie: { httpOnly: true, secure: true, sameSite: "lax", path: "/admin" } });
    const config: AiConfig = { ...data, apiKeyConfigured: configured, status: "not_connected" };
    await session.update({ config });
    return { config };
  });

export const testAiConnection = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .inputValidator((input: unknown) => configSchema.parse(input))
  .handler(async ({ data }) => {
    const connectionKey = process.env["UDC_CROSX_GEMINI_2_API_KEY"];
    const gatewayKey = process.env["LOVABLE_API_KEY"];
    const password = process.env["ADMIN_SESSION_SECRET"];
    if (!connectionKey || !gatewayKey || !password) return { ok: false as const, message: "Gemini connection is not configured." };
    try {
      const response = await fetch(`https://connector-gateway.lovable.dev/udc_crosx_gemini_2/v1beta/models/${data.model}`, {
        headers: { Authorization: `Bearer ${gatewayKey}`, "X-Connection-Api-Key": connectionKey },
      });
      if (!response.ok) {
        // Never relay a provider body that could echo a credential.
        console.error("Gemini connection check failed", response.status);
        return { ok: false as const, message: `Gemini connection check failed (${response.status}). Check connection access and Google quota.` };
      }
      const model = await response.json() as { name?: string; supportedGenerationMethods?: string[] };
      if (model.name !== `models/${data.model}` || !model.supportedGenerationMethods?.includes("generateContent")) return { ok: false as const, message: "The selected model does not support content generation." };
      const session = await useSession<ConfigSession>({ password, name: "crosx-admin-ai", cookie: { httpOnly: true, secure: true, sameSite: "lax", path: "/admin" } });
      const lastTest = new Date().toISOString();
      const config: AiConfig = { ...data, apiKeyConfigured: true, status: "connected" };
      await session.update({ config, lastTest });
      return { ok: true as const, config, lastTest, message: "Gemini credentials and selected model verified. No generation request was sent." };
    } catch {
      return { ok: false as const, message: "Gemini could not be reached. Try again when the connection is available." };
    }
  });