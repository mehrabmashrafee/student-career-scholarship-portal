import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, BriefcaseBusiness, GraduationCap, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PublicPage, GlassPanel } from "@/components/site/PublicPage";
import { stats } from "@/lib/mock-data";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About — Student Career & Scholarship Portal" }] }),
  component: AboutPage,
});

function AboutPage() {
  const pillars = [
    { title: "Verified opportunities", description: "Every listing is reviewed before it goes live so students can trust what they see.", icon: ShieldCheck },
    { title: "Career guidance", description: "We help students discover scholarships, internships, and jobs aligned to their stage and goals.", icon: GraduationCap },
    { title: "Recruiter-ready", description: "Recruiters can publish and manage opportunities with clear workflows and analytics.", icon: BriefcaseBusiness },
  ];

  return (
    <PublicPage
      eyebrow="About Student Career & Scholarship Portal"
      title="Built to help students move from curiosity to career confidence."
      description="Student Career & Scholarship Portal is a modern student opportunity platform designed to make discovery, application, and tracking simple for learners, recruiters, and administrators."
      actions={
        <>
          <Button asChild>
            <Link to="/opportunities">Explore opportunities <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/contact">Contact us</Link>
          </Button>
        </>
      }
    >
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <GlassPanel className="space-y-5">
          <div className="flex items-center gap-3 text-primary">
            <Sparkles className="h-5 w-5" />
            <p className="text-sm font-semibold uppercase tracking-[0.2em]">Why it exists</p>
          </div>
          <p className="text-lg leading-8 text-muted-foreground">
            Students should not have to search across dozens of websites, spreadsheets, and newsletters to find the right opportunity. Student Career & Scholarship Portal brings scholarships, internships, jobs, research openings, competitions, and career events into one polished workspace.
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { label: "Verified opportunities", value: `${stats.admin.verified.toLocaleString()}+` },
              { label: "Student users", value: `${stats.admin.students.toLocaleString()}` },
              { label: "Active recruiters", value: `${stats.admin.recruiters.toLocaleString()}` },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-border/60 bg-background/70 p-4">
                <p className="text-2xl font-semibold text-foreground">{item.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{item.label}</p>
              </div>
            ))}
          </div>
        </GlassPanel>
        <GlassPanel className="space-y-5">
          <h2 className="text-xl font-semibold">What makes the platform different</h2>
          <div className="space-y-4">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="flex gap-3 rounded-2xl border border-border/60 bg-background/60 p-4">
                  <div className="mt-0.5 rounded-xl bg-primary/10 p-2 text-primary">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{pillar.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{pillar.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </GlassPanel>
      </div>
    </PublicPage>
  );
}
