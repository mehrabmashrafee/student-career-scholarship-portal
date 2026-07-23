import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, Check, Pencil, Search, Trash2, X } from "lucide-react";
import { useMemo, useState } from "react";
import { DashboardShell } from "@/components/site/DashboardShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { opportunities } from "@/lib/mock-data";

export const Route = createFileRoute("/admin/verification")({
  head: () => ({ meta: [{ title: "Opportunity verification — Student Career & Scholarship Portal" }] }),
  component: Verification,
});

const tabs = ["All", "Pending", "Verified", "Rejected"] as const;
type Tab = (typeof tabs)[number];

type Status = "Verified" | "Pending" | "Rejected";

const statusStyles: Record<Status, string> = {
  Verified: "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200",
  Pending: "bg-orange-50 text-orange-700 ring-1 ring-inset ring-orange-200",
  Rejected: "bg-red-50 text-red-700 ring-1 ring-inset ring-red-200",
};

const statusDot: Record<Status, string> = {
  Verified: "bg-emerald-500",
  Pending: "bg-orange-500",
  Rejected: "bg-red-500",
};

function getStatus(o: (typeof opportunities)[number]): Status {
  if (o.pending) return "Pending";
  if (o.rejected) return "Rejected";
  return o.verified ? "Verified" : "Pending";
}

function Verification() {
  const [tab, setTab] = useState<Tab>("All");
  const [query, setQuery] = useState("");

  const counts = useMemo(
    () => ({
      All: opportunities.length,
      Pending: opportunities.filter((o) => getStatus(o) === "Pending").length,
      Verified: opportunities.filter((o) => getStatus(o) === "Verified").length,
      Rejected: opportunities.filter((o) => getStatus(o) === "Rejected").length,
    }),
    [],
  );

  const filtered = opportunities.filter((o) => {
    const s = getStatus(o);
    if (tab !== "All" && s !== tab) return false;
    if (query && !`${o.title} ${o.organization}`.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  return (
    <DashboardShell
      role="admin"
      title="Opportunity Verification"
      subtitle="Review submitted opportunities before they go live."
    >
      <TooltipProvider delayDuration={100}>
        <div className="rounded-2xl border border-border bg-card shadow-sm">
          {/* Tabs + search */}
          <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {tabs.map((t) => {
                const active = tab === t;
                return (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                      active
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
                    }`}
                  >
                    {t}
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                        active ? "bg-white/20 text-primary-foreground" : "bg-background text-muted-foreground"
                      }`}
                    >
                      {counts[t]}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="relative w-full sm:max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search opportunities…"
                className="pl-9"
              />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/40 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-5 py-3 text-left">Opportunity</th>
                  <th className="px-5 py-3 text-left">Organization</th>
                  <th className="px-5 py-3 text-left">Category</th>
                  <th className="px-5 py-3 text-left">Submitted</th>
                  <th className="px-5 py-3 text-left">Status</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((o) => {
                  const status = getStatus(o);
                  return (
                    <tr key={o.id} className="transition-colors hover:bg-muted/30">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div
                            className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br ${o.logoColor} text-xs font-bold text-white`}
                          >
                            {o.organization.slice(0, 2).toUpperCase()}
                          </div>
                          <div className="min-w-0">
                            <p className="flex items-center gap-1 font-semibold text-foreground">
                              <span className="truncate">{o.title}</span>
                              {status === "Verified" && (
                                <BadgeCheck className="h-4 w-4 shrink-0 text-primary" />
                              )}
                            </p>
                            <p className="truncate text-xs text-muted-foreground">{o.type} · {o.location}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-muted-foreground">{o.organization}</td>
                      <td className="px-5 py-4">
                        <Badge variant="secondary" className="bg-primary/10 font-medium text-primary hover:bg-primary/10">
                          {o.category}
                        </Badge>
                      </td>
                      <td className="px-5 py-4 text-muted-foreground">{o.postedDate}</td>
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[status]}`}
                        >
                          <span className={`h-1.5 w-1.5 rounded-full ${statusDot[status]}`} />
                          {status}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-1">
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                size="icon"
                                variant="outline"
                                className="h-8 w-8 border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 hover:text-emerald-800"
                              >
                                <Check className="h-4 w-4" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Approve</TooltipContent>
                          </Tooltip>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                size="icon"
                                variant="outline"
                                className="h-8 w-8 border-red-200 bg-red-50 text-red-700 hover:bg-red-100 hover:text-red-800"
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Reject</TooltipContent>
                          </Tooltip>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button size="icon" variant="ghost" className="h-8 w-8">
                                <Pencil className="h-4 w-4" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Edit</TooltipContent>
                          </Tooltip>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                size="icon"
                                variant="ghost"
                                className="h-8 w-8 text-destructive hover:bg-destructive/10 hover:text-destructive"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Delete</TooltipContent>
                          </Tooltip>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-5 py-16 text-center text-sm text-muted-foreground">
                      No opportunities match this filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between border-t border-border px-5 py-3 text-xs text-muted-foreground">
            <span>Showing {filtered.length} of {opportunities.length} opportunities</span>
            <span>Updated just now</span>
          </div>
        </div>
      </TooltipProvider>
    </DashboardShell>
  );
}
