import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Microscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PublicPage, GlassPanel, PageSectionHeader } from "@/components/site/PublicPage";

export const Route = createFileRoute("/research")({
  head: () => ({ meta: [{ title: "Research — Student Career & Scholarship Portal" }] }),
  component: ResearchPage,
});

function ResearchPage() {
  const items = [
    { title: "AI for Education Lab", organization: "MIT Media Lab", location: "Remote", deadline: "2026-09-15" },
    { title: "Climate Data Fellow", organization: "Global Research Initiative", location: "Hybrid", deadline: "2026-08-20" },
    { title: "Public Health Research Assistant", organization: "WHO Collaborating Center", location: "On-site", deadline: "2026-10-05" },
  ];

  return (
    <PublicPage
      eyebrow="Research opportunities"
      title="Advance your academic interests with world-class research experiences."
      description="Discover fellowships, lab assistant roles, and collaborative research programs that support your next academic milestone."
      actions={
        <Button asChild>
          <Link to="/opportunities">Browse research roles <ArrowRight className="ml-2 h-4 w-4" /></Link>
        </Button>
      }
    >
      <GlassPanel className="mb-8 flex items-center gap-3">
        <div className="rounded-2xl bg-primary/10 p-3 text-primary">
          <Microscope className="h-5 w-5" />
        </div>
        <div>
          <p className="font-semibold text-foreground">Support for students pursuing applied research</p>
          <p className="text-sm text-muted-foreground">Explore positions that build analytical, scientific, and problem-solving capability.</p>
        </div>
      </GlassPanel>
      <PageSectionHeader eyebrow="Featured research" title="Open now" />
      <div className="grid gap-5 lg:grid-cols-3">
        {items.map((item) => (
          <div key={item.title} className="rounded-3xl border border-border/60 bg-white/70 p-6 shadow-[0_18px_80px_-45px_rgba(15,23,42,0.35)]">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Research</p>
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
