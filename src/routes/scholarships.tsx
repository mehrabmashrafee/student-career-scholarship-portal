import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { OpportunityCard } from "@/components/site/OpportunityCard";
import { PublicPage, GlassPanel, PageSectionHeader } from "@/components/site/PublicPage";
import { opportunities } from "@/lib/mock-data";

export const Route = createFileRoute("/scholarships")({
  head: () => ({ meta: [{ title: "Scholarships — Student Career & Scholarship Portal" }] }),
  component: ScholarshipsPage,
});

function ScholarshipsPage() {
  const scholarships = opportunities.filter((opp) => opp.category === "Scholarship");
  return (
    <PublicPage
      eyebrow="Scholarship discovery"
      title="Find fully funded and merit-based scholarships that fit your profile."
      description="From national scholarships to global study awards, discover high-impact financial support opportunities in one place."
      actions={
        <Button asChild>
          <Link to="/opportunities">View all opportunities <ArrowRight className="ml-2 h-4 w-4" /></Link>
        </Button>
      }
    >
      <GlassPanel className="mb-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-primary/10 p-3 text-primary">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <p className="font-semibold text-foreground"> Merit-based and need-based support</p>
            <p className="text-sm text-muted-foreground">Designed for students at every academic level.</p>
          </div>
        </div>
        <div className="rounded-full border border-primary/20 bg-primary/10 px-3 py-2 text-sm font-medium text-primary">
          {scholarships.length} active listings
        </div>
      </GlassPanel>
      <PageSectionHeader eyebrow="Latest scholarships" title="Open now" />
      <div className="grid gap-5 lg:grid-cols-3">
        {scholarships.map((opp) => (
          <OpportunityCard key={opp.id} opp={opp} />
        ))}
      </div>
    </PublicPage>
  );
}
