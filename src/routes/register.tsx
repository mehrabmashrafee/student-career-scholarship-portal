import { createFileRoute, Link } from "@tanstack/react-router";
import { GraduationCap, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/register")({
  head: () => ({ meta: [{ title: "Create your Student Career & Scholarship Portal account" }] }),
  component: Register,
});

function Register() {
  return (
    <div className="min-h-screen bg-background">
      <div className="grid min-h-screen lg:grid-cols-2">
        <div className="hidden flex-col justify-between bg-gradient-to-br from-primary via-primary to-secondary p-12 text-primary-foreground lg:flex">
          <Link to="/" className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-white/20 backdrop-blur">
              <GraduationCap className="h-5 w-5" />
            </div>
            <span className="font-bold">Student Career & Scholarship Portal</span>
          </Link>
          <div>
            <h2 className="text-4xl font-bold leading-tight">
              Unlock 1,200+ verified scholarships and careers.
            </h2>
            <p className="mt-4 max-w-md text-primary-foreground/80">
              Build your profile once. We'll match you with opportunities and remind you before
              every deadline.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-4">
              {[
                { v: "8.4k", l: "Students" },
                { v: "1.2k", l: "Opportunities" },
                { v: "94%", l: "Match rate" },
              ].map((s) => (
                <div key={s.l} className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                  <p className="text-2xl font-bold">{s.v}</p>
                  <p className="text-xs text-primary-foreground/70">{s.l}</p>
                </div>
              ))}
            </div>
          </div>
          <p className="text-xs text-primary-foreground/60">© 2026 Student Career & Scholarship Portal</p>
        </div>

        <div className="flex flex-col px-6 py-10 sm:px-10 lg:px-16">
          <div className="mx-auto w-full max-w-md">
            <Link to="/" className="mb-8 flex items-center gap-2 lg:hidden">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="font-bold">Student Career & Scholarship Portal</span>
            </Link>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Create student account</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Already have one?{" "}
              <Link to="/login" className="font-semibold text-primary hover:underline">Login instead</Link>
            </p>

            <form className="mt-8 space-y-4">
              <div className="flex items-center gap-4">
                <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-muted text-muted-foreground">
                  <Upload className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Profile photo</p>
                  <p className="text-xs text-muted-foreground">PNG or JPG, up to 2MB.</p>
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

              <Button asChild size="lg" className="w-full">
                <Link to="/student">Create account</Link>
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                By signing up you agree to our Terms & Privacy Policy.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ id, label, type = "text", placeholder }: { id: string; label: string; type?: string; placeholder?: string }) {
  return (
    <div>
      <Label htmlFor={id} className="text-xs font-semibold">{label}</Label>
      <Input id={id} type={type} placeholder={placeholder} className="mt-1.5 h-11" />
    </div>
  );
}