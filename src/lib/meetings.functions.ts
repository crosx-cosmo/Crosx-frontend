import { createServerFn } from "@tanstack/react-start";
import { requireCrosxAuth } from "./crosx-auth-middleware";

import { MEETING_TYPES, TIMEZONES } from "./meeting-booking";

import { availabilityQuery, bookingPayload, meetingFromApi, type MeetingApiRow, type MeetingAvailability, type MeetingRecord, type MeetingLookupResult } from "./meeting-api-contract";
export type { MeetingStatus, MeetingRecord, MeetingLookupResult, MeetingAvailability } from "./meeting-api-contract";

type MeetingInput = {
  fullName: string;
  email: string;
  company: string;
  phone: string;
  purpose: string;
  meetingType: string;
  date: string;
  time: string;
  timezone: string;
};

const GENERIC_LOOKUP_ERROR =
  "We could not find a meeting for that Meeting ID and email combination. Please check both and try again.";

/** Deployed Supabase Edge Function that owns confirmation email delivery. */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^\d{2}:\d{2}$/;
const REF_RE = /^[A-Z0-9-]{6,24}$/;

function clean(value: unknown, max = 400) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function validateInput(raw: MeetingInput): MeetingInput {
  const input: MeetingInput = {
    fullName: clean(raw.fullName, 120),
    email: clean(raw.email, 200).toLowerCase(),
    company: clean(raw.company, 160),
    phone: clean(raw.phone, 20),
    purpose: clean(raw.purpose, 1000),
    meetingType: clean(raw.meetingType, 40),
    date: clean(raw.date, 10),
    time: clean(raw.time, 5),
    timezone: clean(raw.timezone, 60),
  };

  if (input.fullName.length < 2) throw new Error("Enter your full name.");
  if (!EMAIL_RE.test(input.email)) throw new Error("Enter a valid email address.");
  if (input.company.length < 2) throw new Error("Enter your company name.");
  if (input.phone.replace(/\D/g, "").length < 8) throw new Error("Enter a valid phone number.");
  if (input.purpose.length < 12) throw new Error("Add a short line about your goals.");
  if (!MEETING_TYPES.some((t) => t.id === input.meetingType))
    throw new Error("Select a valid meeting type.");
  if (!DATE_RE.test(input.date)) throw new Error("Pick a valid date.");
  if (!TIME_RE.test(input.time)) throw new Error("Pick a valid time slot.");
  if (!TIMEZONES.some((tz) => tz.id === input.timezone))
    throw new Error("Select a valid timezone.");

  return input;
}

export const getMeetingAvailability = createServerFn({ method: "GET" })
  .inputValidator((data: { date: string; timezone: string; duration: number }) => {
    const date = clean(data.date, 10);
    const timezone = clean(data.timezone, 60);
    const duration = Number(data.duration);
    if (!DATE_RE.test(date)) throw new Error("Pick a valid date.");
    if (!TIMEZONES.some((tz) => tz.id === timezone)) throw new Error("Select a valid timezone.");
    if (!Number.isInteger(duration) || duration < 15 || duration > 180) throw new Error("Invalid meeting duration.");
    return { date, timezone, duration };
  })
  .handler(async ({ data }): Promise<MeetingAvailability> => {
    const [{ meetingApi }, { setResponseHeader }] = await Promise.all([import("./meeting-api.server"), import("@tanstack/react-start/server")]);
    setResponseHeader("Cache-Control", "no-store");
    return meetingApi<MeetingAvailability>("/meetings/availability", { query: availabilityQuery(data.date, data.timezone, data.duration) });
  });

/** Creates the meeting, then (only on success) sends the confirmation email. */
export const createMeeting = createServerFn({ method: "POST" })
  .inputValidator((data: MeetingInput) => validateInput(data))
  .handler(async ({ data }) => {
    const { meetingApi } = await import("./meeting-api.server");
    const { CROSX_FUNCTIONS_URL, CROSX_SUPABASE_PUBLISHABLE_KEY } = await import("./crosx-supabase.public");
    const record = meetingFromApi(await meetingApi<MeetingApiRow>("/meetings", {
      method: "POST", withAuth: true, body: bookingPayload(data),
    }));

    // Email delivery must never roll back a confirmed meeting.
    // The deployed send-meeting-confirmation Edge Function owns delivery.
    try {
      const response = await fetch(`${CROSX_FUNCTIONS_URL}/send-meeting-confirmation`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          apikey: CROSX_SUPABASE_PUBLISHABLE_KEY,
          Authorization: `Bearer ${CROSX_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({
          name: record.fullName,
          email: record.email,
          company: record.company,
          phone: record.phone,
          meetingId: record.ticketId,
          date: record.date,
          time: record.time,
          timezone: record.timezone,
          meetingType: record.meetingType,
          agenda: record.purpose,
        }),
      });
      const payload = (await response.json().catch(() => null)) as { success?: boolean } | null;
      if (!response.ok || !payload?.success) {
        console.error("[meetings] send-meeting-confirmation failed", response.status, payload);
      }
    } catch (error) {
      console.error("[meetings] confirmation email threw", error);
    }

    return record;
  });

async function lookup(ref: string, email: string): Promise<MeetingLookupResult> {
  const meetingRefValue = clean(ref, 24).toUpperCase();
  const emailValue = clean(email, 200).toLowerCase();

  if (!REF_RE.test(meetingRefValue) || !EMAIL_RE.test(emailValue)) {
    return { ok: false, error: GENERIC_LOOKUP_ERROR };
  }

  try {
    const { meetingApi } = await import("./meeting-api.server");
    const row = await meetingApi<MeetingApiRow>(`/meetings/${meetingRefValue}`, { email: emailValue });
    return { ok: true, meeting: meetingFromApi(row) };
  } catch {
    return { ok: false, error: GENERIC_LOOKUP_ERROR };
  }
}

/** Meeting ID alone is never enough — the booking email must match. */
export const findMeeting = createServerFn({ method: "POST" })
  .inputValidator((data: { meetingId: string; email: string }) => data)
  .handler(async ({ data }): Promise<MeetingLookupResult> => lookup(data.meetingId, data.email));

/** Signed-in customers: only meetings booked with their own verified email. */
export const listMyMeetings = createServerFn({ method: "POST" })
  .middleware([requireCrosxAuth])
  .handler(async (): Promise<MeetingRecord[]> => {
    const { meetingApi } = await import("./meeting-api.server");
    return (await meetingApi<MeetingApiRow[]>("/meetings/mine", { withAuth: true })).map(meetingFromApi);
  });

export const cancelMeeting = createServerFn({ method: "POST" })
  .inputValidator((data: { meetingId: string; email: string }) => data)
  .handler(async ({ data }): Promise<MeetingLookupResult> => {
    const found = await lookup(data.meetingId, data.email);
    if (!found.ok) return found;
    if (found.meeting.status === "cancelled") return found;

    try {
      const { meetingApi } = await import("./meeting-api.server");
      const row = await meetingApi<MeetingApiRow>(`/meetings/${found.meeting.ticketId}/cancel`, {
        method: "POST", body: { email: data.email.trim().toLowerCase() },
      });
      return { ok: true, meeting: meetingFromApi(row) };
    } catch { return { ok: false, error: "We could not cancel this meeting. Please try again." }; }
  });

export const rescheduleMeeting = createServerFn({ method: "POST" })
  .inputValidator((data: { meetingId: string; email: string; date: string; time: string }) => data)
  .handler(async ({ data }): Promise<MeetingLookupResult> => {
    const date = clean(data.date, 10);
    const time = clean(data.time, 5);
    if (!DATE_RE.test(date) || !TIME_RE.test(time)) {
      return { ok: false, error: "Pick a new date and time slot." };
    }

    const found = await lookup(data.meetingId, data.email);
    if (!found.ok) return found;
    if (found.meeting.status === "cancelled") {
      return { ok: false, error: "This meeting was cancelled. Please book a new slot." };
    }

    try {
      const { meetingApi } = await import("./meeting-api.server");
      const row = await meetingApi<MeetingApiRow>(`/meetings/${found.meeting.ticketId}/reschedule`, {
        method: "PATCH", body: { email: data.email.trim().toLowerCase(), meeting_date: date, meeting_time: time, timezone: found.meeting.timezone },
      });
      return { ok: true, meeting: meetingFromApi(row) };
    } catch { return { ok: false, error: "We could not reschedule this meeting. Please try again." }; }
  });
