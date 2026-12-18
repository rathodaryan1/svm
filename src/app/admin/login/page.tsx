"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, GraduationCap, Loader2, Lock, ShieldAlert } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

function AdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const errorParam = searchParams.get("error");
  const setupParam = searchParams.get("setup");
  const nextPath = searchParams.get("next") || "/admin/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(
    errorParam === "unauthorized"
      ? "Your account is not authorized or active in the college admin roster."
      : null
  );

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        const msg = payload.error || "Sign in failed. Check your credentials.";
        setErrorMsg(msg);
        toast.error(msg);
        setLoading(false);
        return;
      }

      toast.success("Signed in successfully.");
      router.push(nextPath.startsWith("/admin") ? nextPath : "/admin/dashboard");
      router.refresh();
    } catch {
      const msg = "Network error while signing in. Please try again.";
      setErrorMsg(msg);
      toast.error(msg);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F4ED] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="mx-auto h-12 w-12 rounded-md bg-[#12372A] flex items-center justify-center text-[#C69B5B]">
            <GraduationCap className="size-6" />
          </div>
          <h1 className="font-heading text-2xl font-bold text-[#12372A]">
            Institutional Admin Portal
          </h1>
          <p className="text-xs uppercase tracking-widest text-[#C69B5B] font-semibold">
            Swami Vivekanand College, Palitana
          </p>
        </div>

        {setupParam === "required" && (
          <Alert className="border-amber-300 bg-amber-50 text-amber-900">
            <ShieldAlert className="size-4" />
            <AlertTitle>Supabase Configuration Required</AlertTitle>
            <AlertDescription className="text-xs leading-relaxed">
              Add <code>NEXT_PUBLIC_SUPABASE_URL</code>,{" "}
              <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code>, and{" "}
              <code>SUPABASE_SERVICE_ROLE_KEY</code> in <code>.env.local</code>,
              run the SQL migrations, and run <code>npm run setup:admin</code>.
            </AlertDescription>
          </Alert>
        )}

        {errorMsg && (
          <Alert variant="destructive">
            <AlertTitle>Authentication Error</AlertTitle>
            <AlertDescription className="text-xs">{errorMsg}</AlertDescription>
          </Alert>
        )}

        <div className="bg-white rounded-lg border border-[#DFE4DD] shadow-xs p-6 sm:p-8">
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="admin_email">Official Email</Label>
              <Input
                id="admin_email"
                type="email"
                required
                autoComplete="email"
                placeholder="admin@svccapalitana.edu.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="admin_password">Password</Label>
              <Input
                id="admin_password"
                type="password"
                required
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-[#12372A] hover:bg-[#0D2920] text-white h-10"
            >
              {loading ? (
                <>
                  <Loader2 className="size-4 mr-2 animate-spin" />
                  Verifying...
                </>
              ) : (
                <>
                  <Lock className="size-4 mr-2 text-[#C69B5B]" />
                  Sign In to Admin Panel
                </>
              )}
            </Button>
          </form>

          <div className="mt-6 pt-5 border-t border-[#DFE4DD] text-xs text-slate-500 space-y-2">
            <p>
              Authorized personnel only. All administrative actions are logged
              for institutional security.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-medium text-[#12372A] hover:underline"
            >
              <ArrowLeft className="size-3.5" />
              Return to Public Website
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F6F4ED] flex items-center justify-center text-sm text-slate-500">
          Loading admin portal...
        </div>
      }
    >
      <AdminLoginForm />
    </Suspense>
  );
}
