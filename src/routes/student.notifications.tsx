import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, Bell, CalendarClock, Sparkles, type LucideIcon } from "lucide-react";
import { DashboardShell } from "@/components/site/DashboardShell";
import { Button } from "@/components/ui/button";
import { notifications } from "@/lib/mock-data";

export const Route = createFileRoute("/student/notifications")({
  head: () => ({ meta: [{ title: "Notifications — Student Career & Scholarship Portal" }] }),
  component: Notifications,
});

const iconFor: Record<string, LucideIcon> = {
  approved: BadgeCheck,
  deadline: CalendarClock,
  new: Sparkles,
  status: Bell,
};

const toneFor: Record<string, string> = {
  approved: "bg-success/15 text-emerald-700",
  deadline: "bg-accent/20 text-amber-700",
  new: "bg-primary/10 text-primary",
  status: "bg-secondary/15 text-secondary",
};

function Notifications() {
  return (
    <DashboardShell
      role="student"
      title="Notifications"
      subtitle={`${notifications.filter((n) => n.unread).length} unread`}
      actions={<Button variant="outline">Mark all as read</Button>}
    >
      <div className="rounded-2xl border border-border bg-card shadow-soft">
        <ul className="divide-y divide-border">
          {notifications.map((n) => {
            const Icon = iconFor[n.type];
            return (
              <li key={n.id} className={`flex items-start gap-4 p-5 ${n.unread ? "bg-primary/5" : ""}`}>
                <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${toneFor[n.type]}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <p className="font-semibold">{n.title}</p>
                    <span className="text-xs text-muted-foreground">{n.time}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{n.message}</p>
                </div>
                {n.unread && <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />}
              </li>
            );
          })}
        </ul>
      </div>
    </DashboardShell>
  );
}