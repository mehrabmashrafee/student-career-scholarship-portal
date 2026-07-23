import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, FileCheck2 } from "lucide-react";
import { DashboardShell } from "@/components/site/DashboardShell";
import { StatusBadge } from "@/components/site/StatusBadge";
import { applications, opportunities } from "@/lib/mock-data";

export const Route = createFileRoute("/student/applications")({
  head: () => ({ meta: [{ title: "Application tracking — Student Career & Scholarship Portal" }] }),
  component: Tracking,
});

function Tracking() {
  return (
    <DashboardShell role="student" title="Application tracking" subtitle="Follow every application from submission to decision.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {[
          { label: "Total", value: applications.length, tone: "bg-primary/10 text-primary" },
          { label: "Under review", value: applications.filter(a => a.status === "Under Review").length, tone: "bg-primary/10 text-primary" },
          { label: "Shortlisted", value: applications.filter(a => a.status === "Shortlisted").length, tone: "bg-accent/20 text-amber-700" },
          { label: "Accepted", value: applications.filter(a => a.status === "Accepted").length, tone: "bg-success/15 text-emerald-700" },
          { label: "Rejected", value: applications.filter(a => a.status === "Rejected").length, tone: "bg-destructive/10 text-destructive" },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{s.label}</p>
            <p className="mt-2 text-3xl font-bold">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-border bg-card p-6 shadow-soft">
        <h2 className="text-base font-bold">Timeline</h2>
        <ol className="mt-6 space-y-6">
          {applications.map((a, idx) => {
            const opp = opportunities.find((o) => o.id === a.opportunityId);
            const last = idx === applications.length - 1;
            return (
              <li key={a.id} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                <div className="flex flex-col items-center">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                    {a.status === "Accepted" ? <CheckCircle2 className="h-5 w-5 text-secondary" /> : <FileCheck2 className="h-4 w-4" />}
                  </div>
                  {!last && <div className="mt-2 h-full w-px bg-border" />}
                </div>
                <div className="min-w-0 pb-2">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate font-semibold">{opp?.title}</p>
                      <p className="text-xs text-muted-foreground">{opp?.organization} · Applied {a.appliedDate}</p>
                    </div>
                    <StatusBadge status={a.status} />
                  </div>
                  <div className="mt-3 rounded-xl bg-muted/60 p-3 text-sm">
                    <p className="text-muted-foreground"><span className="font-semibold text-foreground">Remarks: </span>{a.remarks}</p>
                    <p className="mt-1 text-xs text-muted-foreground">Last updated {a.lastUpdated}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </DashboardShell>
  );
}