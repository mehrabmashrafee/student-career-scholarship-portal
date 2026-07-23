import { createFileRoute } from "@tanstack/react-router";
import { Filter, Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { DashboardShell } from "@/components/site/DashboardShell";
import { OpportunityCard } from "@/components/site/OpportunityCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { opportunities, type OpportunityCategory } from "@/lib/mock-data";

export const Route = createFileRoute("/student/search")({
  head: () => ({ meta: [{ title: "Search opportunities — Student Career & Scholarship Portal" }] }),
  component: SearchPage,
});

const cats: ("All" | OpportunityCategory)[] = ["All", "Scholarship", "Internship", "Job"];

function SearchPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<"All" | OpportunityCategory>("All");
  const [sort, setSort] = useState("deadline");

  const filtered = useMemo(() => {
    let r = opportunities.filter((o) =>
      (cat === "All" || o.category === cat) &&
      (q === "" || o.title.toLowerCase().includes(q.toLowerCase()) || o.organization.toLowerCase().includes(q.toLowerCase()))
    );
    if (sort === "deadline") r = [...r].sort((a, b) => a.deadline.localeCompare(b.deadline));
    if (sort === "recent") r = [...r].sort((a, b) => b.postedDate.localeCompare(a.postedDate));
    return r;
  }, [q, cat, sort]);

  return (
    <DashboardShell role="student" title="Search opportunities" subtitle={`${filtered.length} results across scholarships, internships and careers`}>
      <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="space-y-4">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
              <h3 className="text-sm font-bold">Filters</h3>
            </div>

            <div className="mt-5 space-y-5">
              <FilterGroup label="Category">
                <div className="flex flex-wrap gap-1.5">
                  {cats.map((c) => (
                    <button
                      key={c}
                      onClick={() => setCat(c)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        cat === c ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </FilterGroup>

              <FilterGroup label="Deadline">
                <Select defaultValue="any">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">Any time</SelectItem>
                    <SelectItem value="week">This week</SelectItem>
                    <SelectItem value="month">This month</SelectItem>
                    <SelectItem value="3months">Next 3 months</SelectItem>
                  </SelectContent>
                </Select>
              </FilterGroup>

              <FilterGroup label="Opportunity type">
                <Select defaultValue="any">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">Any type</SelectItem>
                    <SelectItem value="Remote">Remote</SelectItem>
                    <SelectItem value="Hybrid">Hybrid</SelectItem>
                    <SelectItem value="On-site">On-site</SelectItem>
                  </SelectContent>
                </Select>
              </FilterGroup>

              <FilterGroup label="Organization">
                <Input placeholder="e.g. Google, DAAD…" />
              </FilterGroup>

              <Button variant="outline" className="w-full" onClick={() => { setQ(""); setCat("All"); }}>
                Clear filters
              </Button>
            </div>
          </div>
        </aside>

        <div className="min-w-0 space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search by title, organization, keyword…"
                className="h-11 pl-10"
              />
            </div>
            <Select value={sort} onValueChange={setSort}>
              <SelectTrigger className="w-full sm:w-[180px]"><SelectValue placeholder="Sort by" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="deadline">Closest deadline</SelectItem>
                <SelectItem value="recent">Recently posted</SelectItem>
                <SelectItem value="title">Title (A-Z)</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="lg:hidden"><Filter className="mr-1 h-4 w-4" />Filters</Button>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-card p-12 text-center">
              <p className="font-semibold">No opportunities match your filters.</p>
              <p className="mt-1 text-sm text-muted-foreground">Try broadening your search.</p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((o) => <OpportunityCard key={o.id} opp={o} />)}
            </div>
          )}
        </div>
      </div>
    </DashboardShell>
  );
}

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
      {children}
    </div>
  );
}