import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Briefcase, GraduationCap, ShieldCheck } from "lucide-react";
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
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.18),_transparent_28%),linear-gradient(135deg,_#f8fbff_0%,_#eef6ff_100%)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl flex-col overflow-hidden rounded-[2rem] border border-white/70 bg-white/70 shadow-[0_40px_120px_-40px_rgba(15,23,42,0.35)] backdrop-blur-xl lg:flex-row">
        <div className="flex flex-col justify-between bg-gradient-to-br from-primary via-primary to-secondary p-8 text-primary-foreground sm:p-10 lg:w-[46%] lg:p-12">
          <Link to="/" className="flex items-center gap-2">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-white/20 backdrop-blur">
              <GraduationCap className="h-5 w-5" />
            </div>
            <span className="text-base font-semibold">Student Career & Scholarship Portal</span>
          </Link>
          <div>
            <p className="inline-flex rounded-full border border-white/25 bg-white/10 px-3 py-1 text-sm font-medium backdrop-blur">Secure access for every role</p>
            <h1 className="mt-6 text-3xl font-semibold leading-tight sm:text-4xl">Welcome back to your future-ready dashboard.</h1>
            <p className="mt-4 max-w-md text-sm leading-7 text-primary-foreground/80 sm:text-base">
              Track applications, discover new opportunities, and manage your profile with a premium experience designed for students, recruiters, and admins.
            </p>
            <div className="mt-8 space-y-3">
              {[
                "Verified opportunities updated daily",
                "Personalized recommendations in seconds",
                "Application reminders before every deadline",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 backdrop-blur">
                  <div className="grid h-8 w-8 place-items-center rounded-full bg-white/20">
                    <ArrowRight className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <p className="text-sm text-primary-foreground/70">© 2026 Student Career & Scholarship Portal</p>
        </div>

        <div className="flex flex-1 items-center justify-center bg-white/70 px-4 py-8 sm:px-8 lg:px-10">
          <div className="w-full max-w-md">
            <Link to="/" className="mb-8 flex items-center justify-center gap-2 lg:hidden">
              <div className="grid h-10 w-10 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-soft">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="text-base font-semibold">Student Career & Scholarship Portal</span>
            </Link>

            <div className="rounded-[1.75rem] border border-border/70 bg-white/85 p-6 shadow-[0_24px_80px_-36px_rgba(15,23,42,0.32)] sm:p-8">
              <h2 className="text-2xl font-semibold tracking-tight">Sign in</h2>
              <p className="mt-2 text-sm text-muted-foreground">Choose your role and continue to your dashboard.</p>

              <div className="mt-6 grid grid-cols-3 gap-2 rounded-2xl bg-slate-50 p-1">
                {roles.map((r) => {
                  const Icon = r.icon;
                  const active = role === r.id;
                  return (
                    <button
                      key={r.id}
                      onClick={() => setRole(r.id)}
                      className={`flex flex-col items-center gap-1 rounded-xl px-2 py-3 text-xs font-semibold transition ${
                        active ? "bg-white text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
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
                  <Label htmlFor="email" className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Email</Label>
                  <Input id="email" type="email" placeholder="you@university.edu" className="mt-1.5" />
                </div>
                <div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password" className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Password</Label>
                    <a href="#" className="text-xs font-semibold text-primary hover:underline">Forgot password?</a>
                  </div>
                  <Input id="password" type="password" placeholder="••••••••" className="mt-1.5" />
                </div>
                <label className="flex items-center gap-2 text-sm">
                  <Checkbox id="remember" /> <span className="text-muted-foreground">Remember me for 30 days</span>
                </label>
                <Button asChild size="lg" className="w-full">
                  <Link to={dest}>Sign in as {roles.find((r) => r.id === role)!.label}<ArrowRight className="h-4 w-4" /></Link>
                </Button>
              </form>

              <p className="mt-6 text-center text-sm text-muted-foreground">
                New to Student Career & Scholarship Portal?{" "}
                <Link to="/register" className="font-semibold text-primary hover:underline">Create account</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
