import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Bell,
  Bookmark,
  CalendarDays,
  FileCheck2,
  GraduationCap,
  Plus,
  Search,
  UserCog,
  type LucideIcon,
} from "lucide-react";
import { DashboardShell } from "@/components/site/DashboardShell";
import { OpportunityCard } from "@/components/site/OpportunityCard";
import { StatusBadge } from "@/components/site/StatusBadge";
import { Button } from "@/components/ui/button";
import { applications, notifications, opportunities, stats } from "@/lib/mock-data";

export const Route = createFileRoute("/student/")({
  head: () => ({ meta: [{ title: "Student Dashboard — Student Career & Scholarship Portal" }] }),
  component: StudentDashboard,
});

function StudentDashboard() {
  const cards: { label: string; value: number; icon: LucideIcon; tone: string }[] = [
    { label: "Available scholarships", value: stats.student.available, icon: GraduationCap, tone: "bg-primary/10 text-primary" },
    { label: "Saved opportunities", value: stats.student.saved, icon: Bookmark, tone: "bg-secondary/15 text-secondary" },
    { label: "Applications", value: stats.student.applications, icon: FileCheck2, tone: "bg-accent/20 text-amber-700" },
    { label: "Unread notifications", value: stats.student.notifications, icon: Bell, tone: "bg-destructive/10 text-destructive" },
  ];
  const actions: { to: string; label: string; icon: LucideIcon }[] = [
    { to: "/student/search", label: "Search", icon: Search },
    { to: "/student/saved", label: "Saved list", icon: Bookmark },
    { to: "/student/applications", label: "Track status", icon: FileCheck2 },
    { to: "/student", label: "Update profile", icon: UserCog },
  ];
  const upcoming = [...opportunities].sort((a, b) => a.deadline.localeCompare(b.deadline)).slice(0, 4);

  return (
    <DashboardShell
      role="student"
      title="Welcome back, Aisha"
      subtitle="Here's what's happening with your applications today."
      actions={<Button asChild><Link to="/student/search"><Plus className="mr-1 h-4 w-4" />Find opportunities</Link></Button>}
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="rounded-[1.5rem] border border-border/70 bg-white/85 p-5 shadow-[0_24px_80px_-36px_rgba(15,23,42,0.28)]">
            <div className="flex items-start justify-between">
              <div className={`grid h-10 w-10 place-items-center rounded-xl ${c.tone}`}>
                <c.icon className="h-5 w-5" />
              </div>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="mt-4 text-3xl font-bold tracking-tight">{c.value.toLocaleString()}</p>
            <p className="mt-1 text-xs font-medium text-muted-foreground">{c.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-[1.5rem] border border-border/70 bg-white/85 p-5 shadow-[0_24px_80px_-36px_rgba(15,23,42,0.28)]">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Quick actions</h2>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {actions.map((a) => (
                <Link key={a.label} to={a.to} className="group rounded-2xl border border-border/70 bg-slate-50/70 p-4 transition hover:border-primary/40 hover:bg-primary/5">
                  <a.icon className="h-5 w-5 text-primary" />
                  <p className="mt-3 text-sm font-semibold">{a.label}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-border/70 bg-white/85 p-5 shadow-[0_24px_80px_-36px_rgba(15,23,42,0.28)]">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold">Recommended for you</h2>
              <Button asChild variant="ghost" size="sm"><Link to="/student/search">View all</Link></Button>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {opportunities.slice(0, 4).map((o) => (
                <OpportunityCard key={o.id} opp={o} />
              ))}
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-border/70 bg-white/85 p-5 shadow-[0_24px_80px_-36px_rgba(15,23,42,0.28)]">
            <h2 className="text-base font-bold">Application timeline</h2>
            <ol className="mt-5 space-y-5">
              {applications.slice(0, 3).map((a) => {
                const opp = opportunities.find((o) => o.id === a.opportunityId);
                return (
                  <li key={a.id} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                    <div className="flex flex-col items-center">
                      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                        <FileCheck2 className="h-4 w-4" />
                      </div>
                      <div className="mt-2 h-full w-px bg-border" />
                    </div>
                    <div className="min-w-0 pb-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="truncate font-semibold">{opp?.title}</p>
                        <StatusBadge status={a.status} />
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">Updated {a.lastUpdated} · {a.remarks}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[1.5rem] border border-border/70 bg-white/85 p-5 shadow-[0_24px_80px_-36px_rgba(15,23,42,0.28)]">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold">Notifications</h2>
              <Button asChild variant="ghost" size="sm"><Link to="/student/notifications">See all</Link></Button>
            </div>
            <div className="mt-4 space-y-3">
              {notifications.slice(0, 4).map((n) => (
                <div key={n.id} className={`rounded-2xl border p-3 ${n.unread ? "border-primary/30 bg-primary/5" : "border-border/70 bg-slate-50/70"}`}>
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold">{n.title}</p>
                    {n.unread && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />}
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{n.message}</p>
                  <p className="mt-2 text-[11px] text-muted-foreground">{n.time}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-border/70 bg-white/85 p-5 shadow-[0_24px_80px_-36px_rgba(15,23,42,0.28)]">
            <h2 className="text-base font-bold">Upcoming deadlines</h2>
            <ul className="mt-4 space-y-3">
              {upcoming.map((o) => (
                <li key={o.id} className="flex items-center gap-3">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/20 text-amber-700">
                    <CalendarDays className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{o.title}</p>
                    <p className="text-xs text-muted-foreground">{o.deadline}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
