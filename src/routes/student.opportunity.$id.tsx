import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, BadgeCheck, Bookmark, Building2, CalendarDays, CheckCircle2, Clock, MapPin, Share2 } from "lucide-react";
import { DashboardShell } from "@/components/site/DashboardShell";
import { Button } from "@/components/ui/button";
import { opportunities } from "@/lib/mock-data";

export const Route = createFileRoute("/student/opportunity/$id")({
  head: () => ({ meta: [{ title: "Opportunity details — Student Career & Scholarship Portal" }] }),
  component: Details,
  notFoundComponent: () => <p className="p-10">Opportunity not found.</p>,
});

function Details() {
  const { id } = useParams({ from: "/student/opportunity/$id" });
  const opp = opportunities.find((o) => o.id === id) ?? opportunities[0];

  return (
    <DashboardShell role="student" title={opp.title} subtitle={opp.organization}
      actions={
        <>
          <Button variant="outline"><Share2 className="mr-1 h-4 w-4" />Share</Button>
          <Button variant="outline"><Bookmark className="mr-1 h-4 w-4" />Save</Button>
          <Button>Apply now</Button>
        </>
      }
    >
      <Button asChild variant="ghost" size="sm" className="mb-4 -ml-2">
        <Link to="/student/search"><ArrowLeft className="mr-1 h-4 w-4" />Back to search</Link>
      </Button>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-6">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
            <div className="flex items-start gap-4">
              <div className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${opp.logoColor} text-white shadow-soft`}>
                <Building2 className="h-6 w-6" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">{opp.category}</span>
                  {opp.verified && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-success/15 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                      <BadgeCheck className="h-3 w-3" />Verified
                    </span>
                  )}
                </div>
                <h2 className="mt-2 text-xl font-bold">{opp.title}</h2>
                <p className="text-sm text-muted-foreground">{opp.organization}</p>
              </div>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <Meta icon={MapPin} label="Location" value={opp.location} />
              <Meta icon={CalendarDays} label="Deadline" value={opp.deadline} />
              <Meta icon={Clock} label="Posted" value={opp.postedDate} />
            </div>
          </div>

          <Section title="About this opportunity">
            <p className="leading-relaxed text-muted-foreground">{opp.description}</p>
          </Section>

          <Section title="Eligibility">
            <ul className="space-y-2">
              {opp.eligibility.map((e) => (
                <li key={e} className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                  <span>{e}</span>
                </li>
              ))}
            </ul>
          </Section>
        </div>

        <aside className="space-y-6">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Applications close in</p>
            <p className="mt-2 text-3xl font-bold">
              {Math.max(0, Math.ceil((new Date(opp.deadline).getTime() - Date.now()) / 86400000))}
              <span className="ml-1 text-base font-medium text-muted-foreground">days</span>
            </p>
            <Button size="lg" className="mt-5 w-full">Apply now</Button>
            <Button variant="outline" size="lg" className="mt-2 w-full"><Bookmark className="mr-1 h-4 w-4" />Save</Button>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
            <h3 className="text-sm font-bold">Verification status</h3>
            <p className="mt-3 inline-flex items-center gap-2 rounded-lg bg-success/10 px-3 py-2 text-sm font-semibold text-emerald-700">
              <BadgeCheck className="h-4 w-4" /> Verified by Student Career & Scholarship Portal admins
            </p>
            <p className="mt-3 text-xs text-muted-foreground">
              We confirmed this listing directly with {opp.organization}. Always apply through official channels.
            </p>
          </div>
        </aside>
      </div>
    </DashboardShell>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
      <h3 className="text-base font-bold">{title}</h3>
      <div className="mt-3 text-sm">{children}</div>
    </div>
  );
}

function Meta({ icon: Icon, label, value }: { icon: typeof MapPin; label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-background p-3">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        <Icon className="h-3.5 w-3.5" />{label}
      </div>
      <p className="mt-1 text-sm font-semibold">{value}</p>
    </div>
  );
}
