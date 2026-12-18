"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Activity,
  Bell,
  BookOpen,
  Building2,
  Calendar,
  ExternalLink,
  FileText,
  FolderOpen,
  Globe,
  GraduationCap,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Settings,
  Shield,
  UserCheck,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import type { RoleName } from "@/types/database";
import { canAccessModule } from "@/lib/auth/permissions";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

interface AdminShellProps {
  userEmail: string;
  userName: string;
  roleName: RoleName;
  children: React.ReactNode;
}

const ADMIN_NAV = [
  { key: "dashboard", label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { key: "notices", label: "Notices", href: "/admin/notices", icon: Bell },
  { key: "events", label: "Events", href: "/admin/events", icon: Calendar },
  { key: "courses", label: "Courses", href: "/admin/courses", icon: BookOpen },
  { key: "departments", label: "Departments", href: "/admin/departments", icon: Building2 },
  { key: "faculty", label: "Faculty", href: "/admin/faculty", icon: Users },
  { key: "gallery", label: "Gallery", href: "/admin/gallery", icon: ImageIcon },
  { key: "admissions", label: "Admission Enquiries", href: "/admin/admissions", icon: UserCheck },
  { key: "messages", label: "Contact Messages", href: "/admin/messages", icon: Mail },
  { key: "resources", label: "Student Resources", href: "/admin/resources", icon: FileText },
  { key: "calendar", label: "Academic Calendar", href: "/admin/calendar", icon: Calendar },
  { key: "files", label: "File Management", href: "/admin/files", icon: FolderOpen },
  { key: "settings", label: "Website Settings", href: "/admin/settings", icon: Settings },
  { key: "seo", label: "SEO Management", href: "/admin/seo", icon: Globe },
  { key: "users", label: "User Management", href: "/admin/users", icon: Shield },
  { key: "logs", label: "Activity Logs", href: "/admin/logs", icon: Activity },
] as const;

export function AdminShell({
  userEmail,
  userName,
  roleName,
  children,
}: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const visibleNav = ADMIN_NAV.filter((item) =>
    canAccessModule(roleName, item.key)
  );

  const handleLogout = async () => {
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      toast.success("Signed out.");
      router.push("/admin/login");
      router.refresh();
    } catch {
      router.push("/admin/login");
    }
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#12372A] text-slate-100">
      <div className="p-5 border-b border-white/10 flex items-center gap-3">
        <div className="h-9 w-9 rounded bg-white/10 flex items-center justify-center text-[#C69B5B] shrink-0">
          <GraduationCap className="size-5" />
        </div>
        <div className="min-w-0">
          <p className="font-heading text-sm font-bold text-white truncate">
            SVCCA Palitana
          </p>
          <p className="text-[11px] text-[#C69B5B] uppercase tracking-wider">
            Admin Console
          </p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        {visibleNav.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.key}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "flex items-center gap-2.5 px-3 py-2 rounded-md text-xs font-medium transition-colors",
                active
                  ? "bg-[#C69B5B] text-[#12372A] font-semibold"
                  : "text-slate-200 hover:bg-white/10 hover:text-white"
              )}
            >
              <Icon className="size-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10 space-y-3 bg-[#0D2920]">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-white truncate">{userName}</p>
          <p className="text-[11px] text-slate-400 truncate">{userEmail}</p>
          <span className="inline-block mt-1 rounded bg-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-[#C69B5B]">
            {roleName.replace("_", " ")}
          </span>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleLogout}
          className="w-full justify-start border-white/20 bg-transparent text-slate-200 hover:bg-white/10 hover:text-white"
        >
          <LogOut className="size-3.5 mr-2" />
          Sign Out
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F6F4ED] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-14 bg-white border-b border-[#DFE4DD] px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon-sm" className="lg:hidden">
                  <Menu className="size-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-64 p-0 border-0">
                {sidebarContent}
              </SheetContent>
            </Sheet>
            <span className="text-sm font-semibold text-[#12372A]">
              Swami Vivekanand College of Commerce &amp; Arts
            </span>
          </div>

          <Button asChild variant="outline" size="sm" className="text-xs">
            <Link href="/" target="_blank">
              <span>View Public Site</span>
              <ExternalLink className="size-3.5 ml-1.5" />
            </Link>
          </Button>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
