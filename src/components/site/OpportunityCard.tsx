import { Link } from "@tanstack/react-router";
import { BadgeCheck, Bookmark, Building2, CalendarDays, Clock, MapPin } from "lucide-react";
import type { Opportunity } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

function daysLeft(deadline: string) {
  const diff = Math.ceil((new Date(deadline).getTime() - Date.now()) / 86400000);
  return diff;
}

const categoryStyles: Record<string, string> = {
  Scholarship: "bg-primary/10 text-primary",
  Internship: "bg-secondary/15 text-secondary",
  Job: "bg-accent/20 text-amber-700",
};

export function OpportunityCard({
  opp,
  onRemove,
  showSave = true,
}: {
  opp: Opportunity;
  onRemove?: () => void;
  showSave?: boolean;
}) {
  const left = daysLeft(opp.deadline);
  return (
    <div className="group flex h-full flex-col rounded-[1.5rem] border border-border/70 bg-white/85 p-5 shadow-[0_24px_80px_-36px_rgba(15,23,42,0.28)] transition-all duration-200 hover:-translate-y-1 hover:border-primary/25 hover:shadow-[0_30px_90px_-32px_rgba(37,99,235,0.3)]">
      <div className="flex items-start justify-between gap-3">
        <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${opp.logoColor} text-white shadow-soft`}>
          <Building2 className="h-5 w-5" />
        </div>
        <div className="flex items-center gap-1.5">
          {opp.verified && (
            <Badge variant="secondary" className="gap-1 bg-primary/10 text-primary hover:bg-primary/10">
              <BadgeCheck className="h-3 w-3" /> Verified
            </Badge>
          )}
          {opp.pending && (
            <Badge variant="secondary" className="gap-1 bg-warning/15 text-amber-700 hover:bg-warning/15">
              <Clock className="h-3 w-3" /> Pending
            </Badge>
          )}
        </div>
      </div>

      <div className="mt-4 min-w-0 flex-1">
        <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ${categoryStyles[opp.category] ?? "bg-muted text-muted-foreground"}`}>
          {opp.category}
        </span>
        <h3 className="mt-2 line-clamp-2 text-base font-semibold leading-snug text-slate-900">{opp.title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{opp.organization}</p>

        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{opp.location}</span>
          <span className="inline-flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5" />{opp.deadline}</span>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-2 border-t border-border/70 pt-4">
        <span className={`text-xs font-semibold ${left < 14 ? "text-destructive" : "text-muted-foreground"}`}>
          {left > 0 ? `${left} days left` : "Closed"}
        </span>
        <div className="flex items-center gap-2">
          {showSave && (
            <Button variant="outline" size="icon" className="h-9 w-9" onClick={onRemove} aria-label="Save">
              <Bookmark className="h-4 w-4" />
            </Button>
          )}
          <Button asChild variant="outline" size="sm">
            <Link to="/student/opportunity/$id" params={{ id: opp.id }}>View</Link>
          </Button>
          <Button asChild size="sm">
            <Link to="/student/opportunity/$id" params={{ id: opp.id }}>Apply</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
