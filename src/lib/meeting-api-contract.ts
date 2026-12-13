import { MEETING_TYPES, type BookingDraft } from "./meeting-booking";

export type MeetingStatus = "confirmed" | "rescheduled" | "cancelled" | "completed";
export type MeetingRecord = {
  ticketId: string; fullName: string; email: string; company: string; phone: string;
  purpose: string; meetingType: string; date: string; time: string; timezone: string;
  duration: number; status: MeetingStatus; createdAt: string;
};
export type MeetingLookupResult = { ok: true; meeting: MeetingRecord } | { ok: false; error: string };
export type MeetingAvailability = {
  date: string;
  timezone: string;
  duration: number;
  slots: Array<{ time: string; start_at: string }>;
};

export const availabilityQuery = (date: string, timezone: string, duration: number) => ({ date, timezone, duration });

export type MeetingApiRow = {
  meeting_ref: string; full_name: string; email: string; company?: string | null;
  phone?: string | null; purpose?: string | null; meeting_type: string;
  meeting_date: string; meeting_time: string; timezone: string; duration: number;
  status: MeetingStatus; created_at: string;
};

export function bookingPayload(draft: Omit<BookingDraft, "meetingType"> & { meetingType: string }) {
  return {
    full_name: draft.fullName, email: draft.email, company: draft.company, phone: draft.phone,
    purpose: draft.purpose, meeting_type: draft.meetingType, meeting_date: draft.date,
    meeting_time: draft.time, timezone: draft.timezone,
    duration: MEETING_TYPES.find((type) => type.id === draft.meetingType)?.duration ?? 30,
  };
}

export function meetingFromApi(row: MeetingApiRow): MeetingRecord {
  return {
    ticketId: row.meeting_ref, fullName: row.full_name, email: row.email,
    company: row.company ?? "", phone: row.phone ?? "", purpose: row.purpose ?? "",
    meetingType: row.meeting_type, date: row.meeting_date.slice(0, 10),
    time: row.meeting_time.slice(0, 5), timezone: row.timezone, duration: row.duration,
    status: row.status, createdAt: row.created_at,
  };
}