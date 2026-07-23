import { createFileRoute, Link } from "@tanstack/react-router";
import { BookmarkX, Search } from "lucide-react";
import { DashboardShell } from "@/components/site/DashboardShell";
import { OpportunityCard } from "@/components/site/OpportunityCard";
import { Button } from "@/components/ui/button";
import { opportunities } from "@/lib/mock-data";

export const Route = createFileRoute("/student/saved")({
  head: () => ({ meta: [{ title: "Saved opportunities — Student Career & Scholarship Portal" }] }),
  component: Saved,
});

function Saved() {
  const saved = opportunities.slice(0, 4);
  return (
    <DashboardShell
      role="student"
      title="Saved opportunities"
      subtitle={`${saved.length} opportunities bookmarked for later`}
      actions={<Button asChild variant="outline"><Link to="/student/search"><Search className="mr-1 h-4 w-4" />Find more</Link></Button>}
    >
      {saved.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-card p-12 text-center">
          <BookmarkX className="mx-auto h-8 w-8 text-muted-foreground" />
          <p className="mt-4 font-semibold">Nothing saved yet</p>
          <p className="mt-1 text-sm text-muted-foreground">Bookmark opportunities to revisit them here.</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {saved.map((o) => <OpportunityCard key={o.id} opp={o} />)}
        </div>
      )}
    </DashboardShell>
  );
}
