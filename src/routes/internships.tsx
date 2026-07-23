import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BriefcaseBusiness } from "lucide-react";
import { Button } from "@/components/ui/button";
import { OpportunityCard } from "@/components/site/OpportunityCard";
import { PublicPage, GlassPanel, PageSectionHeader } from "@/components/site/PublicPage";
import { opportunities } from "@/lib/mock-data";

export const Route = createFileRoute("/internships")({
  head: () => ({ meta: [{ title: "Internships — Student Career & Scholarship Portal" }] }),
  component: InternshipsPage,
});

function InternshipsPage() {
  const internships = opportunities.filter((opp) => opp.category === "Internship");
  return (
    <PublicPage
      eyebrow="Internship marketplace"
      title="Build experience before you graduate."
      description="Gain practical exposure through paid and remote internship opportunities from leading organizations."
      actions={
        <Button asChild>
          <Link to="/opportunities">See all internships <ArrowRight className="ml-2 h-4 w-4" /></Link>
        </Button>
      }
    >
      <GlassPanel className="mb-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-primary/10 p-3 text-primary">
            <BriefcaseBusiness className="h-5 w-5" />
          </div>
          <div>
            <p className="font-semibold text-foreground">Practical industry experience</p>
            <p className="text-sm text-muted-foreground">Built for students seeking hands-on experience and career readiness.</p>
          </div>
        </div>
      </GlassPanel>
      <PageSectionHeader eyebrow="Open internships" title="Fresh opportunities" />
      <div className="grid gap-5 lg:grid-cols-3">
        {internships.map((opp) => (
          <OpportunityCard key={opp.id} opp={opp} />
        ))}
      </div>
    </PublicPage>
  );
}
