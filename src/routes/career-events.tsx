import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PublicPage, GlassPanel, PageSectionHeader } from "@/components/site/PublicPage";

export const Route = createFileRoute("/career-events")({
  head: () => ({ meta: [{ title: "Career Events — Student Career & Scholarship Portal" }] }),
  component: CareerEventsPage,
});

function CareerEventsPage() {
  const items = [
    { title: "Future of Work Summit", organization: "BD Tech Forum", date: "2026-08-18" },
    { title: "Career Strategy Webinar", organization: "CareerLab", date: "2026-08-25" },
    { title: "Campus Recruitment Mixer", organization: "JobHive", date: "2026-09-02" },
  ];

  return (
    <PublicPage
      eyebrow="Career events"
      title="Participate in career-building events that accelerate your next move."
      description="Join networking sessions, webinars, and recruitment events that connect you with mentors, recruiters, and peers."
      actions={
        <Button asChild>
          <Link to="/contact">Reserve your place <ArrowRight className="ml-2 h-4 w-4" /></Link>
        </Button>
      }
    >
      <GlassPanel className="mb-8 flex items-center gap-3">
        <div className="rounded-2xl bg-primary/10 p-3 text-primary">
          <CalendarDays className="h-5 w-5" />
        </div>
        <div>
          <p className="font-semibold text-foreground">Live events to support professional growth</p>
          <p className="text-sm text-muted-foreground">Join live sessions, workshops, and networking events with industry experts.</p>
        </div>
      </GlassPanel>
      <PageSectionHeader eyebrow="Upcoming events" title="This month" />
      <div className="grid gap-5 lg:grid-cols-3">
        {items.map((item) => (
          <div key={item.title} className="rounded-3xl border border-border/60 bg-white/70 p-6 shadow-[0_18px_80px_-45px_rgba(15,23,42,0.35)]">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Event</p>
            <h3 className="mt-3 text-xl font-semibold text-foreground">{item.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{item.organization}</p>
            <div className="mt-4 rounded-full bg-muted px-3 py-2 text-sm text-muted-foreground">{item.date}</div>
          </div>
        ))}
      </div>
    </PublicPage>
  );
}
