import { createClient } from "@supabase/supabase-js";
import { isServiceRoleConfigured } from "@/lib/supabase/env";

/**
 * Server-only Supabase admin client using the service role key.
 * NEVER import this file into any Client Component or browser bundle.
 */
export function createAdminSupabaseClient() {
  if (!isServiceRoleConfigured()) {
    throw new Error(
      "Supabase service role key is not configured on the server."
    );
  }

  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    }
  );
}
