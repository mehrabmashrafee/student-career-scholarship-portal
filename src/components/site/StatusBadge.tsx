import { Badge } from "@/components/ui/badge";

const styles: Record<string, string> = {
  Applied: "bg-muted text-foreground",
  "Under Review": "bg-primary/10 text-primary",
  Shortlisted: "bg-accent/25 text-amber-700",
  Accepted: "bg-success/15 text-emerald-700",
  Rejected: "bg-destructive/10 text-destructive",
  Active: "bg-success/15 text-emerald-700",
  Suspended: "bg-destructive/10 text-destructive",
  Pending: "bg-warning/20 text-amber-700",
  Verified: "bg-primary/10 text-primary",
  Rejected_: "bg-destructive/10 text-destructive",
};

export function StatusBadge({ status }: { status: string }) {
  const cls = styles[status] ?? "bg-muted text-foreground";
  return <Badge variant="secondary" className={`${cls} hover:${cls} font-semibold`}>{status}</Badge>;
}