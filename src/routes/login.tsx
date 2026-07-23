import { createFileRoute, Link } from "@tanstack/react-router";
import { Briefcase, GraduationCap, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Login — Student Career & Scholarship Portal" }] }),
  component: Login,
});

type Role = "student" | "recruiter" | "admin";
const roles: { id: Role; label: string; desc: string; icon: typeof GraduationCap; to: string }[] = [
  { id: "student", label: "Student", desc: "Discover & apply", icon: GraduationCap, to: "/student" },
  { id: "recruiter", label: "Recruiter", desc: "Post opportunities", icon: Briefcase, to: "/recruiter" },
  { id: "admin", label: "Admin", desc: "Verify & manage", icon: ShieldCheck, to: "/admin" },
];

function Login() {
  const [role, setRole] = useState<Role>("student");
  const dest = roles.find((r) => r.id === role)!.to;
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
      <div className="w-full max-w-md">
        <Link to="/" className="mb-8 flex items-center justify-center gap-2">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground shadow-soft">
            <GraduationCap className="h-5 w-5" />
          </div>
          <span className="text-lg font-bold">Student Career & Scholarship Portal</span>
        </Link>

        <div className="rounded-3xl border border-border bg-card p-8 shadow-card">
          <h1 className="text-2xl font-bold tracking-tight">Welcome back</h1>
          <p className="mt-1 text-sm text-muted-foreground">Sign in to continue to your dashboard.</p>

          <div className="mt-6 grid grid-cols-3 gap-2 rounded-xl bg-muted p-1">
            {roles.map((r) => {
              const Icon = r.icon;
              const active = role === r.id;
              return (
                <button
                  key={r.id}
                  onClick={() => setRole(r.id)}
                  className={`flex flex-col items-center gap-1 rounded-lg px-2 py-3 text-xs font-semibold transition ${
                    active ? "bg-card text-primary shadow-soft" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {r.label}
                </button>
              );
            })}
          </div>

          <form className="mt-6 space-y-4">
            <div>
              <Label htmlFor="email" className="text-xs font-semibold">Email</Label>
              <Input id="email" type="email" placeholder="you@university.edu" className="mt-1.5 h-11" />
            </div>
            <div>
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-xs font-semibold">Password</Label>
                <a href="#" className="text-xs font-semibold text-primary hover:underline">Forgot password?</a>
              </div>
              <Input id="password" type="password" placeholder="••••••••" className="mt-1.5 h-11" />
            </div>
            <label className="flex items-center gap-2 text-sm">
              <Checkbox id="remember" /> <span className="text-muted-foreground">Remember me for 30 days</span>
            </label>
            <Button asChild size="lg" className="w-full">
              <Link to={dest}>Sign in as {roles.find((r) => r.id === role)!.label}</Link>
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            New to Student Career & Scholarship Portal?{" "}
            <Link to="/register" className="font-semibold text-primary hover:underline">Create account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}