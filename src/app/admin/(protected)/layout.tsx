import React, { Suspense } from "react";
import { requireAdminPage } from "@/lib/auth/require-admin";
import { AdminShell } from "@/components/admin/admin-shell";

async function AdminAuthGate({ children }: { children: React.ReactNode }) {
  const session = await requireAdminPage();

  return (
    <AdminShell
      userEmail={session.email}
      userName={session.profile.full_name}
      roleName={session.roleName}
    >
      {children}
    </AdminShell>
  );
}

export default function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F6F4ED] flex items-center justify-center text-sm text-slate-500">
          Verifying administrative session...
        </div>
      }
    >
      <AdminAuthGate>{children}</AdminAuthGate>
    </Suspense>
  );
}
