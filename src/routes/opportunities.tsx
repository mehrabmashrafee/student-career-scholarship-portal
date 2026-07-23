import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Bookmark, Compass, Filter, Search, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { OpportunityCard } from "@/components/site/OpportunityCard";
import { PublicPage, GlassPanel, PageSectionHeader } from "@/components/site/PublicPage";
import { opportunities } from "@/lib/mock-data";

export const Route = createFileRoute("/opportunities")({
  head: () => ({ meta: [{ title: "Opportunities — Student Career & Scholarship Portal" }] }),
  component: OpportunitiesPage,
});

function OpportunitiesPage() {
  return (
    <PublicPage
      eyebrow="Opportunity hub"
      title="Explore a curated pipeline of scholarships, internships, jobs, and more."
      description="Use the search and filters to find opportunities that best match your profile, deadlines, and interests."
      actions={
        <>
          <Button asChild>
            <Link to="/student/search">Search now <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/scholarships">Browse scholarships</Link>
          </Button>
        </>
      }
    >
      <GlassPanel className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search opportunities by title or organization" className="h-11 rounded-2xl pl-10" />
        </div>
        <div className="flex flex-wrap gap-2">
          {['Scholarships', 'Internships', 'Jobs', 'Research'].map((label) => (
            <Button key={label} variant="outline" className="rounded-full">
              {label}
            </Button>
          ))}
        </div>
      </GlassPanel>
      <PageSectionHeader eyebrow="Featured matches" title="Opportunities designed for ambitious students" description="Every card includes details, eligibility, deadline, and a direct action path." />
      <div className="grid gap-5 lg:grid-cols-3">
        {opportunities.slice(0, 6).map((opp) => (
          <OpportunityCard key={opp.id} opp={opp} />
        ))}
      </div>
    </PublicPage>
  );
}
