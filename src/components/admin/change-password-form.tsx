"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Circle,
  KeyRound,
  Loader2,
  LogOut,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function ChangePasswordForm({ email }: { email: string }) {
  const router = useRouter();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const checks = useMemo(
    () => [
      { label: "At least 12 characters", ok: newPassword.length >= 12 },
      { label: "One uppercase letter (A-Z)", ok: /[A-Z]/.test(newPassword) },
      { label: "One lowercase letter (a-z)", ok: /[a-z]/.test(newPassword) },
      { label: "One number (0-9)", ok: /[0-9]/.test(newPassword) },
      {
        label: "One special character (!@#$...)",
        ok: /[^A-Za-z0-9]/.test(newPassword),
      },
      {
        label: "Matches confirmation",
        ok: newPassword.length > 0 && newPassword === confirmPassword,
      },
    ],
    [newPassword, confirmPassword]
  );

  const allPassed = checks.every((c) => c.ok) && currentPassword.length > 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/admin/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          current_password: currentPassword,
          new_password: newPassword,
          confirm_password: confirmPassword,
        }),
      });

      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        const msg = payload.error || "Unable to update password.";
        setErrorMsg(msg);
        toast.error(msg);
        setSubmitting(false);
        return;
      }

      toast.success("Password updated. Accessing admin dashboard...");
      router.push("/admin/dashboard");
      router.refresh();
    } catch {
      setErrorMsg("Network error while updating password.");
      setSubmitting(false);
    }
  };

  const handleSignOut = async () => {
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
    } finally {
      router.push("/admin/login");
      router.refresh();
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F4ED] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-lg space-y-6">
        <div className="text-center space-y-2">
          <div className="mx-auto h-12 w-12 rounded-md bg-[#12372A] flex items-center justify-center text-[#C69B5B]">
            <ShieldCheck className="size-6" />
          </div>
          <h1 className="font-heading text-2xl font-bold text-[#12372A]">
            Mandatory Password Update
          </h1>
          <p className="text-sm text-[#70766F]">
            For institutional security, replace the initial temporary password for{" "}
            <span className="font-semibold text-[#12372A]">{email}</span> before
            entering the admin dashboard.
          </p>
        </div>

        {errorMsg && (
          <Alert variant="destructive">
            <AlertTitle>Password Update Failed</AlertTitle>
            <AlertDescription className="text-xs">{errorMsg}</AlertDescription>
          </Alert>
        )}

        <div className="bg-white rounded-xl border border-[#DFE4DD] shadow-xs p-6 sm:p-8 space-y-5">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="current_password">Temporary Password</Label>
              <Input
                id="current_password"
                type="password"
                required
                autoComplete="current-password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter your temporary password"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="new_password">New Strong Password</Label>
              <Input
                id="new_password"
                type="password"
                required
                autoComplete="new-password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Minimum 12 characters"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="confirm_password">Confirm New Password</Label>
              <Input
                id="confirm_password"
                type="password"
                required
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your new password"
              />
            </div>

            <div className="rounded-lg bg-[#F6F4ED] border border-[#DFE4DD] p-4 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#12372A]">
                Password Requirements
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
                {checks.map((c) => (
                  <li
                    key={c.label}
                    className={`flex items-center gap-1.5 ${
                      c.ok ? "text-[#12372A] font-medium" : "text-[#70766F]"
                    }`}
                  >
                    {c.ok ? (
                      <CheckCircle2 className="size-3.5 text-[#12372A] shrink-0" />
                    ) : (
                      <Circle className="size-3.5 text-[#70766F]/50 shrink-0" />
                    )}
                    <span>{c.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Button
              type="submit"
              disabled={submitting || !allPassed}
              className="w-full bg-[#12372A] hover:bg-[#0D2920] text-white h-10"
            >
              {submitting ? (
                <>
                  <Loader2 className="size-4 mr-2 animate-spin" />
                  Updating Password...
                </>
              ) : (
                <>
                  <KeyRound className="size-4 mr-2 text-[#C69B5B]" />
                  Set New Password &amp; Continue
                </>
              )}
            </Button>
          </form>

          <div className="pt-4 border-t border-[#DFE4DD] flex justify-end">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleSignOut}
              className="text-xs text-[#70766F] hover:text-[#12372A]"
            >
              <LogOut className="size-3.5 mr-1.5" />
              Sign Out
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
