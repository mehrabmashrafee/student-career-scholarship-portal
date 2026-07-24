import { createFileRoute } from "@tanstack/react-router";
import { Activity, Briefcase, CheckCircle2, Clock, FileCheck2, GraduationCap, Users } from "lucide-react";
import { DashboardShell } from "@/components/site/DashboardShell";
import { stats, opportunities, users } from "@/lib/mock-data";

export const Route = createFileRoute("/admin/")({
  head: () => ({ meta: [{ title: "Admin Dashboard — Student Career & Scholarship Portal" }] }),
  component: AdminDashboard,
});

function AdminDashboard() {
  const cards = [
    { label: "Total students", value: stats.admin.students, icon: GraduationCap, tone: "bg-primary/10 text-primary" },
    { label: "Total recruiters", value: stats.admin.recruiters, icon: Briefcase, tone: "bg-secondary/15 text-secondary" },
    { label: "Total opportunities", value: stats.admin.opportunities, icon: Activity, tone: "bg-accent/20 text-amber-700" },
    { label: "Pending verification", value: stats.admin.pending, icon: Clock, tone: "bg-warning/20 text-amber-700" },
    { label: "Verified", value: stats.admin.verified, icon: CheckCircle2, tone: "bg-success/15 text-emerald-700" },
    { label: "Applications", value: stats.admin.applications, icon: FileCheck2, tone: "bg-primary/10 text-primary" },
  ];

  // simple SVG sparkline data
  const chartPoints = [12, 18, 16, 22, 28, 26, 34, 31, 38, 44, 41, 50];

  return (
    <DashboardShell role="admin" title="System overview" subtitle="Snapshot of platform activity and pending tasks.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {cards.map((c) => (
          <div key={c.label} className="rounded-[1.5rem] border border-border/70 bg-white/85 p-5 shadow-[0_24px_80px_-36px_rgba(15,23,42,0.28)]">
            <div className={`grid h-10 w-10 place-items-center rounded-xl ${c.tone}`}><c.icon className="h-5 w-5" /></div>
            <p className="mt-4 text-2xl font-bold">{c.value.toLocaleString()}</p>
            <p className="mt-1 text-xs font-medium text-muted-foreground">{c.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-[1.5rem] border border-border/70 bg-white/85 p-6 shadow-[0_24px_80px_-36px_rgba(15,23,42,0.28)]">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold">Applications submitted</h2>
              <p className="text-sm text-muted-foreground">Last 12 months · +24% YoY</p>
            </div>
            <span className="rounded-md bg-success/15 px-2 py-1 text-xs font-semibold text-emerald-700">+24%</span>
          </div>
          <SparkChart points={chartPoints} />
          <div className="mt-3 grid grid-cols-12 text-[10px] font-medium text-muted-foreground">
            {["J","F","M","A","M","J","J","A","S","O","N","D"].map((m) => (
              <span key={m} className="text-center">{m}</span>
            ))}
          </div>
        </div>

        <div className="rounded-[1.5rem] border border-border/70 bg-white/85 p-6 shadow-[0_24px_80px_-36px_rgba(15,23,42,0.28)]">
          <h2 className="text-base font-bold">Recent activity</h2>
          <ul className="mt-4 space-y-4 text-sm">
            <Activity_ text="Verified Google STEP Internship" time="10 min ago" tone="bg-success/15 text-emerald-700" icon={CheckCircle2} />
            <Activity_ text="Suspended user Priya Sharma" time="1 hour ago" tone="bg-destructive/10 text-destructive" icon={Users} />
            <Activity_ text="New recruiter — Stripe registered" time="3 hours ago" tone="bg-primary/10 text-primary" icon={Briefcase} />
            <Activity_ text="Removed 4 expired opportunities" time="Yesterday" tone="bg-accent/20 text-amber-700" icon={Clock} />
          </ul>
        </div>
      </div>

      <div className="mt-6 rounded-[1.5rem] border border-border/70 bg-white/85 shadow-[0_24px_80px_-36px_rgba(15,23,42,0.28)]">
        <div className="border-b border-border/70 p-5">
          <h2 className="text-base font-bold">Latest submissions</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-5 py-3 text-left">Opportunity</th>
                <th className="px-5 py-3 text-left">Submitted by</th>
                <th className="px-5 py-3 text-left">Category</th>
                <th className="px-5 py-3 text-left">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {opportunities.slice(0, 5).map((o, i) => (
                <tr key={o.id} className="hover:bg-muted/30">
                  <td className="px-5 py-4 font-semibold">{o.title}</td>
                  <td className="px-5 py-4 text-muted-foreground">{users[3 + (i % 3)].name}</td>
                  <td className="px-5 py-4 text-muted-foreground">{o.category}</td>
                  <td className="px-5 py-4 text-muted-foreground">{o.postedDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardShell>
  );
}

function SparkChart({ points }: { points: number[] }) {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const w = 600, h = 160, pad = 8;
  const stepX = (w - pad * 2) / (points.length - 1);
  const norm = (v: number) => h - pad - ((v - min) / (max - min)) * (h - pad * 2);
  const path = points.map((p, i) => `${i === 0 ? "M" : "L"} ${pad + i * stepX} ${norm(p)}`).join(" ");
  const area = `${path} L ${pad + (points.length - 1) * stepX} ${h} L ${pad} ${h} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="mt-6 h-40 w-full">
      <defs>
        <linearGradient id="spark" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="oklch(0.546 0.215 263)" stopOpacity="0.3" />
          <stop offset="100%" stopColor="oklch(0.546 0.215 263)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#spark)" />
      <path d={path} stroke="oklch(0.546 0.215 263)" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {points.map((p, i) => (
        <circle key={i} cx={pad + i * stepX} cy={norm(p)} r="3" fill="white" stroke="oklch(0.546 0.215 263)" strokeWidth="2" />
      ))}
    </svg>
  );
}

function Activity_({ text, time, tone, icon: Icon }: { text: string; time: string; tone: string; icon: typeof CheckCircle2 }) {
  return (
    <li className="flex items-start gap-3">
      <div className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${tone}`}><Icon className="h-4 w-4" /></div>
      <div className="min-w-0">
        <p className="text-sm">{text}</p>
        <p className="text-xs text-muted-foreground">{time}</p>
      </div>
    </li>
  );
}