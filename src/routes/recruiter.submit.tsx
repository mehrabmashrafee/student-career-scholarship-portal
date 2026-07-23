import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { DashboardShell } from "@/components/site/DashboardShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/recruiter/submit")({
  head: () => ({ meta: [{ title: "Submit opportunity — Student Career & Scholarship Portal" }] }),
  component: Submit,
});

function Submit() {
  return (
    <DashboardShell role="recruiter" title="Create opportunity" subtitle="Submitted listings are reviewed by our admin team before going live.">
      <Button asChild variant="ghost" size="sm" className="mb-4 -ml-2">
        <Link to="/recruiter"><ArrowLeft className="mr-1 h-4 w-4" />Back to dashboard</Link>
      </Button>

      <form className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="space-y-6">
          <Section title="Basics" description="Title and category help students discover the listing.">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="title" label="Title" placeholder="e.g. Junior Frontend Engineer" full />
              <div>
                <Label htmlFor="category" className="text-xs font-semibold">Category</Label>
                <Select defaultValue="Internship">
                  <SelectTrigger id="category" className="mt-1.5 h-11"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Scholarship">Scholarship</SelectItem>
                    <SelectItem value="Internship">Internship</SelectItem>
                    <SelectItem value="Job">Job</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Field id="organization" label="Organization" placeholder="e.g. Stripe" />
              <Field id="location" label="Location" placeholder="e.g. Berlin, Germany (Hybrid)" />
              <Field id="deadline" label="Deadline" type="date" />
            </div>
          </Section>

          <Section title="Description" description="Explain the role, programme or competition in detail.">
            <Textarea rows={6} placeholder="Describe the opportunity, what students will learn or build, benefits, etc." />
          </Section>

          <Section title="Eligibility" description="One requirement per line.">
            <Textarea rows={5} placeholder={`e.g.\nCurrently enrolled student\nCGPA 3.0+\nProficient in React`} />
          </Section>
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <h3 className="text-sm font-bold">Review process</h3>
            <ol className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex gap-2"><span className="font-bold text-primary">1.</span> You submit the listing</li>
              <li className="flex gap-2"><span className="font-bold text-primary">2.</span> Admin team reviews within 24h</li>
              <li className="flex gap-2"><span className="font-bold text-primary">3.</span> Verified badge & published</li>
            </ol>
          </div>
          <Button size="lg" className="w-full">Submit for verification</Button>
          <Button variant="outline" size="lg" className="w-full">Save as draft</Button>
        </aside>
      </form>
    </DashboardShell>
  );
}

function Section({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
      <h3 className="text-base font-bold">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      <div className="mt-5">{children}</div>
    </div>
  );
}

function Field({ id, label, type = "text", placeholder, full }: { id: string; label: string; type?: string; placeholder?: string; full?: boolean }) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <Label htmlFor={id} className="text-xs font-semibold">{label}</Label>
      <Input id={id} type={type} placeholder={placeholder} className="mt-1.5 h-11" />
    </div>
  );
}