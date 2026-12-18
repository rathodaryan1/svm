"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  Bell,
  BookOpen,
  Calendar,
  FileText,
  Mail,
  Plus,
  UserCheck,
  Users,
  ArrowRight,
  Loader2,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { ActivityLog, AdmissionEnquiry } from "@/types/database";

interface DashboardMetrics {
  noticesCount: number;
  coursesCount: number;
  facultyCount: number;
  admissionsNew: number;
  admissionsTotal: number;
  unreadMessages: number;
  eventsCount: number;
  admissionChart: { status: string; count: number }[];
  recentAdmissions: AdmissionEnquiry[];
  recentLogs: ActivityLog[];
}

export function DashboardOverview() {
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboard() {
      try {
        const [
          noticesRes,
          coursesRes,
          facultyRes,
          admissionsRes,
          messagesRes,
          eventsRes,
          logsRes,
        ] = await Promise.all([
          fetch("/api/admin/records?table=notices"),
          fetch("/api/admin/records?table=courses"),
          fetch("/api/admin/records?table=faculty"),
          fetch("/api/admin/records?table=admissions"),
          fetch("/api/admin/records?table=contact_messages"),
          fetch("/api/admin/records?table=events"),
          fetch("/api/admin/records?table=activity_logs"),
        ]);

        const [
          noticesJ,
          coursesJ,
          facultyJ,
          admissionsJ,
          messagesJ,
          eventsJ,
          logsJ,
        ] = await Promise.all([
          noticesRes.ok ? noticesRes.json() : { data: [] },
          coursesRes.ok ? coursesRes.json() : { data: [] },
          facultyRes.ok ? facultyRes.json() : { data: [] },
          admissionsRes.ok ? admissionsRes.json() : { data: [] },
          messagesRes.ok ? messagesRes.json() : { data: [] },
          eventsRes.ok ? eventsRes.json() : { data: [] },
          logsRes.ok ? logsRes.json() : { data: [] },
        ]);

        const admissions: AdmissionEnquiry[] = admissionsJ.data || [];
        const messages: { status: string }[] = messagesJ.data || [];
        const logs: ActivityLog[] = logsJ.data || [];

        const statusCounts = {
          new: 0,
          contacted: 0,
          in_progress: 0,
          closed: 0,
        };
        admissions.forEach((a) => {
          if (a.status in statusCounts) {
            statusCounts[a.status as keyof typeof statusCounts] += 1;
          }
        });

        setMetrics({
          noticesCount: (noticesJ.data || []).length,
          coursesCount: (coursesJ.data || []).length,
          facultyCount: (facultyJ.data || []).length,
          admissionsNew: statusCounts.new,
          admissionsTotal: admissions.length,
          unreadMessages: messages.filter((m) => m.status === "unread").length,
          eventsCount: (eventsJ.data || []).length,
          admissionChart: [
            { status: "New", count: statusCounts.new },
            { status: "Contacted", count: statusCounts.contacted },
            { status: "In Progress", count: statusCounts.in_progress },
            { status: "Closed", count: statusCounts.closed },
          ],
          recentAdmissions: admissions.slice(0, 5),
          recentLogs: logs.slice(0, 6),
        });
      } catch {
        setMetrics(null);
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  if (loading) {
    return (
      <div className="p-12 flex items-center justify-center gap-2 text-sm text-slate-500">
        <Loader2 className="size-4 animate-spin" />
        Loading dashboard analytics...
      </div>
    );
  }

  const statCards = [
    {
      label: "New Enquiries",
      value: metrics?.admissionsNew ?? 0,
      sub: `${metrics?.admissionsTotal ?? 0} total enquiries`,
      icon: UserCheck,
      href: "/admin/admissions",
    },
    {
      label: "Unread Messages",
      value: metrics?.unreadMessages ?? 0,
      sub: "Contact inbox",
      icon: Mail,
      href: "/admin/messages",
    },
    {
      label: "Notices & Circulars",
      value: metrics?.noticesCount ?? 0,
      sub: "Published & drafts",
      icon: Bell,
      href: "/admin/notices",
    },
    {
      label: "Academic Courses",
      value: metrics?.coursesCount ?? 0,
      sub: `${metrics?.facultyCount ?? 0} faculty profiles`,
      icon: BookOpen,
      href: "/admin/courses",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header & Quick Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-[#12372A]">
            Administrative Dashboard
          </h1>
          <p className="text-sm text-slate-600 mt-0.5">
            Institutional overview, enquiry analytics, and recent content activity.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            asChild
            size="sm"
            className="bg-[#12372A] hover:bg-[#0D2920] text-white"
          >
            <Link href="/admin/notices">
              <Plus className="size-4 mr-1 text-[#C69B5B]" />
              Post Notice
            </Link>
          </Button>
          <Button asChild size="sm" variant="outline" className="bg-white">
            <Link href="/admin/events">
              <Calendar className="size-4 mr-1 text-[#C69B5B]" />
              Add Event
            </Link>
          </Button>
          <Button asChild size="sm" variant="outline" className="bg-white">
            <Link href="/admin/settings">Settings</Link>
          </Button>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className="bg-white rounded-lg border border-[#DFE4DD] p-5 shadow-xs hover:border-[#12372A]/40 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {card.label}
                </span>
                <Icon className="size-4 text-[#C69B5B]" />
              </div>
              <p className="font-heading text-3xl font-bold text-[#12372A] mt-2">
                {card.value}
              </p>
              <p className="text-xs text-slate-500 mt-1">{card.sub}</p>
            </Link>
          );
        })}
      </div>

      {/* Chart + Quick Links */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-lg border border-[#DFE4DD] p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-heading text-lg font-bold text-[#12372A]">
                Admission Enquiries by Status
              </h2>
              <p className="text-xs text-slate-500">
                Current intake enquiry pipeline
              </p>
            </div>
            <Link
              href="/admin/admissions"
              className="text-xs font-semibold text-[#12372A] hover:text-[#C69B5B] inline-flex items-center gap-1"
            >
              Manage Enquiries
              <ArrowRight className="size-3.5" />
            </Link>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={metrics?.admissionChart || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="status" tick={{ fontSize: 12, fill: "#202B38" }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: "#202B38" }} />
                <Tooltip />
                <Bar dataKey="count" fill="#12372A" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Module Shortcuts */}
        <div className="lg:col-span-5 bg-white rounded-lg border border-[#DFE4DD] p-6 shadow-xs space-y-4">
          <h2 className="font-heading text-lg font-bold text-[#12372A]">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <Link
              href="/admin/faculty"
              className="rounded-md border border-[#DFE4DD] bg-[#F6F4ED] p-3.5 hover:border-[#12372A]/40 transition-colors flex items-center gap-2.5 font-medium text-[#12372A]"
            >
              <Users className="size-4 text-[#C69B5B]" />
              Faculty Directory
            </Link>
            <Link
              href="/admin/resources"
              className="rounded-md border border-[#DFE4DD] bg-[#F6F4ED] p-3.5 hover:border-[#12372A]/40 transition-colors flex items-center gap-2.5 font-medium text-[#12372A]"
            >
              <FileText className="size-4 text-[#C69B5B]" />
              Student Resources
            </Link>
            <Link
              href="/admin/calendar"
              className="rounded-md border border-[#DFE4DD] bg-[#F6F4ED] p-3.5 hover:border-[#12372A]/40 transition-colors flex items-center gap-2.5 font-medium text-[#12372A]"
            >
              <Calendar className="size-4 text-[#C69B5B]" />
              Academic Calendar
            </Link>
            <Link
              href="/admin/files"
              className="rounded-md border border-[#DFE4DD] bg-[#F6F4ED] p-3.5 hover:border-[#12372A]/40 transition-colors flex items-center gap-2.5 font-medium text-[#12372A]"
            >
              <BookOpen className="size-4 text-[#C69B5B]" />
              File Manager
            </Link>
          </div>

          <div className="pt-3 border-t border-slate-100 space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Recent Enquiries
            </h3>
            {metrics?.recentAdmissions.length === 0 ? (
              <p className="text-xs text-slate-500">No enquiries recorded yet.</p>
            ) : (
              <div className="space-y-2">
                {metrics?.recentAdmissions.map((enq) => (
                  <div
                    key={enq.id}
                    className="flex items-center justify-between text-xs py-1.5 border-b border-slate-100 last:border-0"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-[#12372A] truncate">
                        {enq.student_name}
                      </p>
                      <p className="text-slate-500 truncate">
                        {enq.course_interested}
                      </p>
                    </div>
                    <Badge variant="outline" className="text-[10px] uppercase shrink-0">
                      {enq.status}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Recent Activity Logs */}
      <div className="bg-white rounded-lg border border-[#DFE4DD] p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-lg font-bold text-[#12372A] flex items-center gap-2">
            <Activity className="size-4 text-[#C69B5B]" />
            Recent Admin Activity
          </h2>
          <Link
            href="/admin/logs"
            className="text-xs font-semibold text-[#12372A] hover:text-[#C69B5B]"
          >
            View All Logs
          </Link>
        </div>

        {metrics?.recentLogs.length === 0 ? (
          <p className="text-xs text-slate-500">No activity logs recorded yet.</p>
        ) : (
          <div className="divide-y divide-slate-100">
            {metrics?.recentLogs.map((log) => (
              <div
                key={log.id}
                className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Badge variant="secondary" className="text-[10px] font-mono">
                    {log.action}
                  </Badge>
                  <span className="text-[#202B38] truncate">{log.summary}</span>
                </div>
                <span className="text-slate-400 shrink-0">
                  {log.actor_email || "System"} â€¢{" "}
                  {new Date(log.created_at).toLocaleString("en-IN")}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
