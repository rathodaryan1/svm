#!/usr/bin/env node
/**
 * Secure Server-Side Initial Super Administrator Setup Script
 *
 * Usage:
 *   npm run setup:admin
 *
 * Required server-only environment variables (in .env.local or process env):
 *   NEXT_PUBLIC_SUPABASE_URL
 *   SUPABASE_SERVICE_ROLE_KEY
 *   INITIAL_ADMIN_EMAIL
 *   INITIAL_ADMIN_PASSWORD
 */

import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIdx = line.indexOf("=");
    if (eqIdx <= 0) continue;
    const key = line.slice(0, eqIdx).trim();
    let value = line.slice(eqIdx + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!(key in process.env)) {
      process.env[key] = value;
    }
  }
}

loadEnvFile(path.resolve(process.cwd(), ".env.local"));
loadEnvFile(path.resolve(process.cwd(), ".env"));

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
const adminEmail = process.env.INITIAL_ADMIN_EMAIL?.trim().toLowerCase();
const adminPassword = process.env.INITIAL_ADMIN_PASSWORD;
const adminName =
  process.env.INITIAL_ADMIN_NAME?.trim() || "Super Administrator";

function assertConfig() {
  const missing = [];
  if (!supabaseUrl || supabaseUrl.includes("your-project-id")) {
    missing.push("NEXT_PUBLIC_SUPABASE_URL");
  }
  if (
    !serviceRoleKey ||
    serviceRoleKey.includes("your-supabase-service-role-key")
  ) {
    missing.push("SUPABASE_SERVICE_ROLE_KEY");
  }
  if (!adminEmail) {
    missing.push("INITIAL_ADMIN_EMAIL");
  }
  if (!adminPassword || adminPassword.length < 10) {
    missing.push("INITIAL_ADMIN_PASSWORD (min 10 chars)");
  }

  if (missing.length > 0) {
    console.error(
      `[setup:admin] Missing or placeholder environment variables:\n  - ${missing.join(
        "\n  - "
      )}\nConfigure these in .env.local (never commit secrets) and re-run: npm run setup:admin`
    );
    process.exit(1);
  }
}

async function findAuthUserByEmail(supabase, email) {
  let page = 1;
  const perPage = 200;
  while (true) {
    const { data, error } = await supabase.auth.admin.listUsers({
      page,
      perPage,
    });
    if (error) {
      throw new Error(`Failed to list Supabase Auth users: ${error.message}`);
    }
    const users = data?.users || [];
    const match = users.find((u) => u.email?.toLowerCase() === email);
    if (match) return match;
    if (users.length < perPage) return null;
    page += 1;
  }
}

async function main() {
  assertConfig();

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });

  // 1. Resolve super_admin role
  const { data: roleRow, error: roleError } = await supabase
    .from("roles")
    .select("id, name")
    .eq("name", "super_admin")
    .single();

  if (roleError || !roleRow) {
    console.error(
      "[setup:admin] Could not find 'super_admin' in public.roles. Ensure migrations 001..004 and supabase/seed.sql have been executed."
    );
    process.exit(1);
  }

  // 2. Check existing profile first (idempotency guard)
  const { data: existingProfile } = await supabase
    .from("profiles")
    .select("id, email, role_id, is_active, must_change_password")
    .eq("email", adminEmail)
    .maybeSingle();

  let authUser = await findAuthUserByEmail(supabase, adminEmail);

  if (authUser && existingProfile) {
    // Ensure role is super_admin and account is active without creating a duplicate or overwriting user-changed password
    const updates = {};
    if (existingProfile.role_id !== roleRow.id) updates.role_id = roleRow.id;
    if (!existingProfile.is_active) updates.is_active = true;

    if (Object.keys(updates).length > 0) {
      const { error: patchErr } = await supabase
        .from("profiles")
        .update(updates)
        .eq("id", existingProfile.id);
      if (patchErr) {
        throw new Error(`Failed to update existing profile: ${patchErr.message}`);
      }
      console.log(
        `[setup:admin] Existing administrator (${adminEmail}) verified and updated with super_admin role.`
      );
    } else {
      console.log(
        `[setup:admin] Administrator (${adminEmail}) already exists. No duplicate account created.`
      );
    }
    return;
  }

  // 3. Create Supabase Auth user if missing
  if (!authUser) {
    const { data: created, error: createErr } =
      await supabase.auth.admin.createUser({
        email: adminEmail,
        password: adminPassword,
        email_confirm: true,
        user_metadata: {
          full_name: adminName,
        },
      });

    if (createErr || !created?.user) {
      throw new Error(
        `Failed to create Supabase Auth user: ${createErr?.message || "Unknown error"}`
      );
    }
    authUser = created.user;
    console.log(
      `[setup:admin] Created verified Supabase Auth user for ${adminEmail}.`
    );
  } else {
    console.log(
      `[setup:admin] Found existing Supabase Auth user for ${adminEmail}; linking profile...`
    );
  }

  // 4. Create or link profile with super_admin & mandatory initial password change
  if (!existingProfile) {
    const { error: profileErr } = await supabase.from("profiles").insert({
      id: authUser.id,
      role_id: roleRow.id,
      full_name: adminName,
      email: adminEmail,
      designation: "Super Administrator",
      is_active: true,
      must_change_password: true,
    });

    if (profileErr) {
      throw new Error(
        `Failed to insert super_admin profile: ${profileErr.message}`
      );
    }
  }

  await supabase.from("activity_logs").insert({
    actor_id: authUser.id,
    actor_email: adminEmail,
    action: "INITIAL_ADMIN_PROVISIONED",
    entity_type: "profiles",
    entity_id: authUser.id,
    summary: `Initial super_admin account provisioned via setup:admin (${adminEmail})`,
  });

  console.log(
    `[setup:admin] Initial super_admin setup complete for ${adminEmail}. Mandatory password change will be required on first login.`
  );
}

main().catch((err) => {
  console.error(`[setup:admin] Error: ${err.message}`);
  process.exit(1);
});
