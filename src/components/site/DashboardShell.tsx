import { Link, useRouterState } from "@tanstack/react-router";
import {
  Bell,
  Bookmark,
  Briefcase,
  CheckCircle2,
  FileCheck2,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  PlusSquare,
  Search,
  Settings,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Role = "student" | "recruiter" | "admin";

interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
}

const navConfig: Record<Role, { items: NavItem[]; label: string; user: { name: string; email: string; initials: string } }> = {
  student: {
    label: "Student",
    user: { name: "Aisha Khan", email: "aisha@univ.edu", initials: "AK" },
    items: [
      { to: "/student", label: "Dashboard", icon: LayoutDashboard },
      { to: "/student/search", label: "Search", icon: Search },
      { to: "/student/saved", label: "Saved", icon: Bookmark },
      { to: "/student/applications", label: "Applications", icon: FileCheck2 },
      { to: "/student/notifications", label: "Notifications", icon: Bell },
    ],
  },
  recruiter: {
    label: "Recruiter",
    user: { name: "Talent — Google", email: "campus@google.com", initials: "GO" },
    items: [
      { to: "/recruiter", label: "Dashboard", icon: LayoutDashboard },
      { to: "/recruiter/submit", label: "Post opportunity", icon: PlusSquare },
    ],
  },
  admin: {
    label: "Admin",
    user: { name: "Admin User", email: "admin@studentcareerandscholarshipportal.edu", initials: "AD" },
    items: [
      { to: "/admin", label: "Overview", icon: LayoutDashboard },
      { to: "/admin/verification", label: "Verification", icon: ShieldCheck },
      { to: "/admin/users", label: "Users", icon: Users },
    ],
  },
};

const roleIcon: Record<Role, LucideIcon> = {
  student: GraduationCap,
  recruiter: Briefcase,
  admin: CheckCircle2,
};

export function DashboardShell({
  role,
  title,
  subtitle,
  actions,
  children,
}: {
  role: Role;
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  const config = navConfig[role];
  const RoleIcon = roleIcon[role];
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar lg:flex">
        <div className="flex h-16 items-center gap-2 border-b border-sidebar-border px-5">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold">Student Career & Scholarship Portal</p>
            <p className="flex items-center gap-1 text-[11px] text-muted-foreground">
              <RoleIcon className="h-3 w-3" /> {config.label} Portal
            </p>
          </div>
        </div>
        <nav className="flex-1 space-y-1 p-3">
          {config.items.map((item) => {
            const active = pathname === item.to;
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={[
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground",
                ].join(" ")}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-sidebar-border p-3">
          <div className="flex items-center gap-3 rounded-lg px-2 py-2">
            <Avatar className="h-9 w-9">
              <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">
                {config.user.initials}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{config.user.name}</p>
              <p className="truncate text-xs text-muted-foreground">{config.user.email}</p>
            </div>
            <Button asChild variant="ghost" size="icon" className="h-8 w-8">
              <Link to="/login"><LogOut className="h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur-xl">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
            <div className="relative hidden flex-1 max-w-md md:block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search opportunities, organizations…" className="pl-9" />
            </div>
            <div className="flex-1 md:hidden" />
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-4 w-4" />
                <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-destructive" />
              </Button>
              <Button variant="ghost" size="icon">
                <Settings className="h-4 w-4" />
              </Button>
              <Avatar className="h-9 w-9 lg:hidden">
                <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">
                  {config.user.initials}
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-6 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 sm:flex sm:flex-wrap sm:items-end sm:justify-between">
              <div className="min-w-0">
                <h1 className="truncate text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
                {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
              </div>
              {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
            </div>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
