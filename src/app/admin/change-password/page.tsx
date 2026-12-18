import React, { Suspense } from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth/require-admin";
import { ChangePasswordForm } from "@/components/admin/change-password-form";

async function ChangePasswordGate() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login?error=unauthorized");
  }

  if (!session.profile.must_change_password) {
    redirect("/admin/dashboard");
  }

  return <ChangePasswordForm email={session.email} />;
}

export default function AdminChangePasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F6F4ED] flex items-center justify-center text-sm text-[#70766F]">
          Checking security requirements...
        </div>
      }
    >
      <ChangePasswordGate />
    </Suspense>
  );
}
