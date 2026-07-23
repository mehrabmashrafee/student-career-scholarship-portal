import { createFileRoute } from "@tanstack/react-router";
import { Pause, Pencil, Play, Search, Trash2 } from "lucide-react";
import { useState } from "react";
import { DashboardShell } from "@/components/site/DashboardShell";
import { StatusBadge } from "@/components/site/StatusBadge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { users, type User } from "@/lib/mock-data";

export const Route = createFileRoute("/admin/users")({
  head: () => ({ meta: [{ title: "User management — Student Career & Scholarship Portal" }] }),
  component: UserManagement,
});

const tabs: ("All" | User["role"])[] = ["All", "Student", "Recruiter", "Admin"];

function UserManagement() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("All");
  const [q, setQ] = useState("");
  const list = users.filter((u) =>
    (tab === "All" || u.role === tab) &&
    (q === "" || u.name.toLowerCase().includes(q.toLowerCase()) || u.email.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <DashboardShell role="admin" title="User management" subtitle="Manage students, recruiters, and platform access.">
      <div className="rounded-2xl border border-border bg-card shadow-soft">
        <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold ${
                  tab === t ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search users…" className="pl-9" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-5 py-3 text-left">User</th>
                <th className="px-5 py-3 text-left">Role</th>
                <th className="px-5 py-3 text-left">Affiliation</th>
                <th className="px-5 py-3 text-left">Joined</th>
                <th className="px-5 py-3 text-left">Status</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {list.map((u) => (
                <tr key={u.id} className="hover:bg-muted/30">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">
                          {u.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <p className="truncate font-semibold">{u.name}</p>
                        <p className="truncate text-xs text-muted-foreground">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-muted-foreground">{u.role}</td>
                  <td className="px-5 py-4 text-muted-foreground">{u.university ?? u.organization ?? "—"}</td>
                  <td className="px-5 py-4 text-muted-foreground">{u.joinDate}</td>
                  <td className="px-5 py-4"><StatusBadge status={u.status} /></td>
                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-1">
                      <Button size="sm" variant="ghost" className="h-9 w-9 p-0"><Pencil className="h-4 w-4" /></Button>
                      {u.status === "Active" ? (
                        <Button size="sm" variant="ghost" className="h-9 w-9 p-0 text-amber-700 hover:bg-warning/15 hover:text-amber-700"><Pause className="h-4 w-4" /></Button>
                      ) : (
                        <Button size="sm" variant="ghost" className="h-9 w-9 p-0 text-emerald-700 hover:bg-success/15 hover:text-emerald-700"><Play className="h-4 w-4" /></Button>
                      )}
                      <Button size="sm" variant="ghost" className="h-9 w-9 p-0 text-destructive hover:bg-destructive/10 hover:text-destructive"><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardShell>
  );
}