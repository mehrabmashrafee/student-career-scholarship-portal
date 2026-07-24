import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, GraduationCap, ShieldCheck, Sparkles, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/register")({
  head: () => ({ meta: [{ title: "Create your Student Career & Scholarship Portal account" }] }),
  component: Register,
});

function Register() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.16),_transparent_32%),linear-gradient(135deg,_#f8fbff_0%,_#eef6ff_100%)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl flex-col overflow-hidden rounded-[2rem] border border-white/70 bg-white/70 shadow-[0_40px_120px_-40px_rgba(15,23,42,0.35)] backdrop-blur-xl lg:flex-row">
        <div className="flex flex-col justify-between bg-gradient-to-br from-primary via-primary to-secondary p-8 text-primary-foreground sm:p-10 lg:w-[46%] lg:p-12">
          <Link to="/" className="flex items-center gap-2">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/20 backdrop-blur">
              <GraduationCap className="h-5 w-5" />
            </div>
            <span className="text-base font-semibold">Student Career & Scholarship Portal</span>
          </Link>
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-sm font-medium backdrop-blur">
              <Sparkles className="h-4 w-4" /> Premium student matching
            </div>
            <h2 className="mt-6 text-3xl font-semibold leading-tight sm:text-4xl">
              Build your profile once and unlock your next opportunity.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-primary-foreground/80 sm:text-base">
              Create your account to discover verified scholarships, internships, jobs, and research opportunities tailored to your goals.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                { v: "8.4k", l: "Students" },
                { v: "1.2k", l: "Opportunities" },
                { v: "94%", l: "Match rate" },
              ].map((s) => (
                <div key={s.l} className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                  <p className="text-2xl font-semibold">{s.v}</p>
                  <p className="text-xs text-primary-foreground/70">{s.l}</p>
                </div>
              ))}
            </div>
          </div>
          <p className="text-sm text-primary-foreground/70">© 2026 Student Career & Scholarship Portal</p>
        </div>

        <div className="flex flex-1 items-center justify-center bg-white/70 px-4 py-8 sm:px-8 lg:px-10">
          <div className="w-full max-w-xl">
            <Link to="/" className="mb-8 flex items-center gap-2 lg:hidden">
              <div className="grid h-10 w-10 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-soft">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="text-base font-semibold">Student Career & Scholarship Portal</span>
            </Link>
            <div className="rounded-[1.75rem] border border-border/70 bg-white/85 p-6 shadow-[0_24px_80px_-36px_rgba(15,23,42,0.32)] sm:p-8">
              <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Create your account</h1>
              <p className="mt-2 text-sm text-muted-foreground">
                Already have one?{" "}
                <Link to="/login" className="font-semibold text-primary hover:underline">Login instead</Link>
              </p>

              <form className="mt-8 space-y-4">
                <div className="flex items-center gap-4 rounded-2xl border border-border/70 bg-slate-50 p-4">
                  <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                    <Upload className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Profile photo</p>
                    <p className="text-xs leading-6 text-muted-foreground">PNG or JPG, up to 2MB.</p>
                    <Button type="button" variant="outline" size="sm" className="mt-2">Upload</Button>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field id="name" label="Full name" placeholder="Aisha Khan" />
                  <Field id="email" label="Email" type="email" placeholder="aisha@univ.edu" />
                  <Field id="password" label="Password" type="password" placeholder="••••••••" />
                  <Field id="phone" label="Phone" type="tel" placeholder="+1 555 0100" />
                  <Field id="university" label="University" placeholder="MIT" />
                  <Field id="department" label="Department" placeholder="Computer Science" />
                  <Field id="cgpa" label="CGPA" placeholder="3.8 / 4.0" />
                </div>

                <div className="flex items-center gap-2 rounded-2xl bg-primary/5 p-3 text-sm text-slate-600">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  Your information is protected and only used to match you with relevant opportunities.
                </div>

                <Button asChild size="lg" className="w-full">
                  <Link to="/student">Create account <ArrowRight className="h-4 w-4" /></Link>
                </Button>
                <p className="text-center text-xs text-muted-foreground">
                  By signing up you agree to our Terms & Privacy Policy.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ id, label, type = "text", placeholder }: { id: string; label: string; type?: string; placeholder?: string }) {
  return (
    <div>
      <Label htmlFor={id} className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">{label}</Label>
      <Input id={id} type={type} placeholder={placeholder} className="mt-1.5" />
    </div>
  );
}
