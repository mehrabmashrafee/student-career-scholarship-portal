import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PublicPage, GlassPanel, PageSectionHeader } from "@/components/site/PublicPage";

export const Route = createFileRoute("/competitions")({
  head: () => ({ meta: [{ title: "Competitions — Student Career & Scholarship Portal" }] }),
  component: CompetitionsPage,
});

function CompetitionsPage() {
  const items = [
    { title: "Global Innovation Hackathon", organization: "TechBridge", location: "Remote", deadline: "2026-08-10" },
    { title: "Case Study Challenge", organization: "McKinsey Forward", location: "Hybrid", deadline: "2026-09-01" },
    { title: "Young Entrepreneurs Pitch", organization: "Startup Bangladesh", location: "On-site", deadline: "2026-10-12" },
  ];

  return (
    <PublicPage
      eyebrow="Competitions"
      title="Showcase your ideas in high-impact competitions."
      description="Participate in innovation, entrepreneurship, and problem-solving challenges that build your profile and network."
      actions={
        <Button asChild>
          <Link to="/opportunities">Discover competitions <ArrowRight className="ml-2 h-4 w-4" /></Link>
        </Button>
      }
    >
      <GlassPanel className="mb-8 flex items-center gap-3">
        <div className="rounded-2xl bg-primary/10 p-3 text-primary">
          <Trophy className="h-5 w-5" />
        </div>
        <div>
          <p className="font-semibold text-foreground">Challenge yourself with national and international programs</p>
          <p className="text-sm text-muted-foreground">Create momentum for your portfolio and leadership profile.</p>
        </div>
      </GlassPanel>
      <PageSectionHeader eyebrow="Featured competitions" title="Upcoming and open" />
      <div className="grid gap-5 lg:grid-cols-3">
        {items.map((item) => (
          <div key={item.title} className="rounded-3xl border border-border/60 bg-white/70 p-6 shadow-[0_18px_80px_-45px_rgba(15,23,42,0.35)]">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Competition</p>
            <h3 className="mt-3 text-xl font-semibold text-foreground">{item.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{item.organization}</p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs text-muted-foreground">
              <span className="rounded-full bg-muted px-2.5 py-1">{item.location}</span>
              <span className="rounded-full bg-muted px-2.5 py-1">Deadline {item.deadline}</span>
            </div>
          </div>
        ))}
      </div>
    </PublicPage>
  );
}
