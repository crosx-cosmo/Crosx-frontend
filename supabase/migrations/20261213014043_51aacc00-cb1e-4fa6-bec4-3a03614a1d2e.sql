REVOKE EXECUTE ON FUNCTION public.crosx_mark_email_sent(text) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.crosx_reschedule_meeting(text,text,date,text) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.crosx_cancel_meeting(text,text) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.crosx_find_meeting(text,text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.crosx_mark_email_sent(text) TO service_role;
GRANT EXECUTE ON FUNCTION public.crosx_reschedule_meeting(text,text,date,text) TO service_role;
GRANT EXECUTE ON FUNCTION public.crosx_cancel_meeting(text,text) TO service_role;
GRANT EXECUTE ON FUNCTION public.crosx_find_meeting(text,text) TO service_role;