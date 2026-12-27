import { createMiddleware } from "@tanstack/react-start";
import { crosxAdminSupabase } from "./supabase-admin";

/** Override the publisher bearer only for admin functions, leaving publisher login untouched. */
export const attachAdminAuth = createMiddleware({ type: "function" }).client(async ({ next }) => {
  const { data } = await crosxAdminSupabase.auth.getSession();
  return next({ headers: { Authorization: data.session ? `Bearer ${data.session.access_token}` : "" } });
});