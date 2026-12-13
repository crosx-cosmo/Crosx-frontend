import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { CROSX_SUPABASE_PUBLISHABLE_KEY, CROSX_SUPABASE_URL } from "./crosx-config";
import { createCrosxFetch } from "./crosx-supabase";

/** Same login provider as publishers, isolated storage for the admin API session. */
export const crosxAdminSupabase = createClient<Database>(
  CROSX_SUPABASE_URL,
  CROSX_SUPABASE_PUBLISHABLE_KEY,
  {
    global: { fetch: createCrosxFetch(CROSX_SUPABASE_PUBLISHABLE_KEY) },
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      storageKey: "crosx-admin-api-session",
    },
  },
);
