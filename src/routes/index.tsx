import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Bell,
  BookOpen,
  Briefcase,
  Building2,
  CalendarClock,
  ChevronDown,
  ClipboardList,
  Compass,
  FileText,
  Filter,
  FlaskConical,
  GraduationCap,
  HeartHandshake,
  ListChecks,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Trophy,
  UserPlus,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { OpportunityCard } from "@/components/site/OpportunityCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { opportunities, categories, faqs, notifications } from "@/lib/mock-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Student Career & Scholarship Portal — Find Your Future in One Place" },
      { name: "description", content: "Discover verified scholarships, internships, jobs, and career opportunities from trusted organizations. Search, save, and track opportunities easily." },
      { property: "og:title", content: "Student Career & Scholarship Portal" },
      { property: "og:description", content: "Verified scholarships, internships, jobs and career opportunities — all in one trusted platform for students." },
    ],
  }),
  component: Landing,
});

const iconMap: Record<string, LucideIcon> = {
  GraduationCap, Briefcase, Trophy, BookOpen, Building2, FlaskConical, HeartHandshake,
};

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Stats />
      <Categories />
      <Featured />
      <Latest />
      <HowItWorks />
      <WhyUs />
      <NotificationsPreview />
      <Faq />
      <Cta />
      <Footer />
    </div>
  );
}

function Hero() {
  const badges = ["Verified Opportunities", "Updated Daily", "Free for Students"];
  const floatCards = [
    { icon: GraduationCap, label: "Scholarship", meta: "Fully funded", tone: "bg-primary/10 text-primary", pos: "left-[-8%] top-[12%]" },
    { icon: Briefcase, label: "Internship", meta: "Bangladesh", tone: "bg-secondary/15 text-secondary", pos: "right-[-6%] top-[38%]" },
    { icon: Building2, label: "Job", meta: "Full-time", tone: "bg-accent/20 text-amber-700", pos: "left-[4%] bottom-[10%]" },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background to-card/40">
      <div className="absolute inset-0 -z-10">
        <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute right-0 top-40 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
      </div>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-12">
          {/* LEFT */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              1,200+ verified opportunities
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Find Scholarships,<br />
              Internships &amp;<br />
              Career <span className="text-primary">Opportunities</span>
            </h1>
            <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
              Discover verified scholarships, internships, research programs, competitions, and career opportunities from trusted organizations. Search, save, and track everything in one place.
            </p>

            {/* Search */}
            <div className="mt-7 flex max-w-xl items-center gap-2 rounded-2xl border border-border bg-card p-2 shadow-card">
              <Search className="ml-2 h-5 w-5 shrink-0 text-muted-foreground" />
              <Input
                placeholder="Search scholarships, internships, jobs..."
                className="h-11 flex-1 border-0 bg-transparent text-base shadow-none focus-visible:ring-0"
              />
              <Button asChild size="lg" className="h-11 rounded-xl px-6">
                <Link to="/student/search">Search</Link>
              </Button>
            </div>

            {/* Trust badges */}
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              {badges.map((b) => (
                <span key={b} className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <BadgeCheck className="h-4 w-4 text-secondary" />
                  {b}
                </span>
              ))}
            </div>
          </div>

          {/* RIGHT — illustration */}
          <div className="relative hidden lg:block">
            <div className="relative mx-auto aspect-square w-full max-w-lg">
              {/* Background blobs */}
              <div className="absolute left-6 top-6 h-3/4 w-3/4 rounded-[2.5rem] bg-gradient-to-br from-primary/15 to-primary/5" />
              <div className="absolute bottom-8 right-4 h-2/3 w-2/3 rounded-[2.5rem] bg-gradient-to-tr from-secondary/15 to-primary/5" />

              {/* Main card — student on laptop */}
              <div className="absolute left-1/2 top-1/2 w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-border bg-card p-6 shadow-card">
                <div className="flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-full bg-primary/10 text-primary">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="h-2 w-24 rounded bg-muted" />
                    <div className="mt-1.5 h-2 w-16 rounded bg-muted/60" />
                  </div>
                </div>
                {/* Fake browser / laptop screen */}
                <div className="mt-4 overflow-hidden rounded-xl border border-border bg-muted/30">
                  <div className="flex items-center gap-1 border-b border-border bg-card px-3 py-2">
                    <span className="h-2 w-2 rounded-full bg-red-400/70" />
                    <span className="h-2 w-2 rounded-full bg-amber-400/70" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
                    <div className="ml-3 h-4 flex-1 rounded bg-muted" />
                  </div>
                  <div className="space-y-2 p-4">
                    <div className="flex items-center gap-2 rounded-lg bg-card p-2 shadow-soft">
                      <div className="h-6 w-6 rounded-md bg-primary/15" />
                      <div className="flex-1">
                        <div className="h-2 w-3/4 rounded bg-muted" />
                        <div className="mt-1 h-1.5 w-1/2 rounded bg-muted/60" />
                      </div>
                    </div>
                    <div className="flex items-center gap-2 rounded-lg bg-card p-2 shadow-soft">
                      <div className="h-6 w-6 rounded-md bg-secondary/20" />
                      <div className="flex-1">
                        <div className="h-2 w-2/3 rounded bg-muted" />
                        <div className="mt-1 h-1.5 w-1/3 rounded bg-muted/60" />
                      </div>
                    </div>
                    <div className="flex items-center gap-2 rounded-lg bg-card p-2 shadow-soft">
                      <div className="h-6 w-6 rounded-md bg-accent/25" />
                      <div className="flex-1">
                        <div className="h-2 w-4/5 rounded bg-muted" />
                        <div className="mt-1 h-1.5 w-1/2 rounded bg-muted/60" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating opportunity cards */}
              {floatCards.map((c) => (
                <div
                  key={c.label}
                  className={`absolute ${c.pos} flex items-center gap-2.5 rounded-2xl border border-border bg-card p-3 pr-4 shadow-card`}
                >
                  <div className={`grid h-9 w-9 place-items-center rounded-xl ${c.tone}`}>
                    <c.icon className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold leading-tight">{c.label}</p>
                    <p className="text-[10px] text-muted-foreground">{c.meta}</p>
                  </div>
                </div>
              ))}

              {/* Notification card */}
              <div className="absolute right-[-4%] bottom-[18%] flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 shadow-card">
                <div className="grid h-7 w-7 place-items-center rounded-full bg-secondary/15 text-secondary">
                  <Bell className="h-3.5 w-3.5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold leading-tight">New match!</p>
                  <p className="text-[10px] text-muted-foreground">Chevening 2026</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


function Stats() {
  const items = [
    { value: "1,248+", label: "Verified Opportunities" },
    { value: "8,400+", label: "Registered Students" },
    { value: "246", label: "Partner Organizations" },
    { value: "14,920", label: "Successful Applications" },
  ];
  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
        {items.map((s) => (
          <div key={s.label} className="text-center">
            <p className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{s.value}</p>
            <p className="mt-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Categories() {
  return (
    <section id="categories" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Browse by category</h2>
        <p className="mt-3 text-muted-foreground">Explore opportunities across every stage of your academic and career journey.</p>
      </div>
      <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-5 sm:grid-cols-3">
        {categories.map((c) => {
          const Icon = iconMap[c.icon] ?? GraduationCap;
          return (
            <Link
              key={c.name}
              to="/student/search"
              className="group rounded-2xl border border-border bg-card p-5 text-center shadow-soft transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-card"
            >
              <div className={`mx-auto grid h-12 w-12 place-items-center rounded-xl ${c.color}`}>
                <Icon className="h-6 w-6" />
              </div>
              <p className="mt-3 text-sm font-semibold leading-tight">{c.name}</p>
              <p className="mt-1 text-xs text-muted-foreground">{c.count} open</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

function Featured() {
  return (
    <section id="opportunities" className="bg-card/50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Featured opportunities</h2>
            <p className="mt-3 text-muted-foreground">Hand-picked, recently verified, and closing soon.</p>
          </div>
          <Button asChild variant="ghost" className="hidden sm:inline-flex">
            <Link to="/student/search">
              View all <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div id="scholarships" className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {opportunities.slice(0, 6).map((o) => (
            <OpportunityCard key={o.id} opp={o} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Latest() {
  const latest = [...opportunities]
    .sort((a, b) => new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime())
    .slice(0, 3);
  return (
    <section id="internships" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Latest opportunities</h2>
          <p className="mt-3 text-muted-foreground">Freshly posted this week — apply before the crowd.</p>
        </div>
        <Button asChild variant="ghost" className="hidden sm:inline-flex">
          <Link to="/student/search">
            See all <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </Button>
      </div>
      <div id="jobs" className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {latest.map((o) => (
          <OpportunityCard key={o.id} opp={o} />
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { icon: UserPlus, title: "Create an Account", desc: "Sign up as a student in under a minute." },
    { icon: FileText, title: "Complete Your Profile", desc: "Add your university, department, and interests." },
    { icon: Compass, title: "Search Opportunities", desc: "Discover verified scholarships, internships and jobs." },
    { icon: BookOpen, title: "Save Your Favorites", desc: "Bookmark opportunities you want to come back to." },
    { icon: Send, title: "Apply", desc: "Submit applications through a guided flow." },
    { icon: ListChecks, title: "Track Your Application", desc: "Follow every status update in one dashboard." },
  ];
  return (
    <section className="bg-card/50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">How it works</h2>
          <p className="mt-3 text-muted-foreground">Six simple steps from signup to acceptance.</p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.title} className="relative rounded-2xl border border-border bg-card p-6 shadow-soft">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
                  <s.icon className="h-5 w-5" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Step {i + 1}
                </span>
              </div>
              <h3 className="mt-4 font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              {i < steps.length - 1 && (
                <ArrowRight className="absolute -right-3 top-1/2 hidden h-6 w-6 -translate-y-1/2 text-primary/40 lg:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  const items = [
    { icon: ShieldCheck, title: "Verified Opportunities", desc: "Every listing is reviewed by admins before going live so you only see legitimate opportunities." },
    { icon: Filter, title: "Easy Search & Filters", desc: "Filter by category, country, deadline, and type to zero in on what fits you." },
    { icon: ClipboardList, title: "Application Tracking", desc: "Follow the status of every application — applied, shortlisted, accepted — in one place." },
    { icon: Bell, title: "Real-Time Notifications", desc: "Stay ahead with instant alerts for new matches, deadlines, and status updates." },
  ];
  return (
    <section id="why" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Why choose our portal</h2>
        <p className="mt-3 text-muted-foreground">Built around the workflow students actually need.</p>
      </div>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((i) => (
          <div key={i.title} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
              <i.icon className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-semibold">{i.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{i.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function NotificationsPreview() {
  const iconFor: Record<string, LucideIcon> = {
    approved: BadgeCheck,
    deadline: CalendarClock,
    new: Sparkles,
    status: Bell,
  };
  const toneFor: Record<string, string> = {
    approved: "bg-success/15 text-emerald-700",
    deadline: "bg-accent/20 text-amber-700",
    new: "bg-primary/10 text-primary",
    status: "bg-secondary/15 text-secondary",
  };
  return (
    <section className="bg-card/50 py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Stay in the loop</h2>
          <p className="mt-3 text-muted-foreground">A peek at the real-time updates you'll receive in your dashboard.</p>
        </div>
        <div className="mt-10 rounded-2xl border border-border bg-card shadow-soft">
          <ul className="divide-y divide-border">
            {notifications.slice(0, 4).map((n) => {
              const Icon = iconFor[n.type];
              return (
                <li key={n.id} className="flex items-start gap-4 p-5">
                  <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${toneFor[n.type]}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <p className="font-semibold">{n.title}</p>
                      <span className="text-xs text-muted-foreground">{n.time}</span>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{n.message}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Frequently asked questions</h2>
      </div>
      <div className="mt-10 space-y-3">
        {faqs.map((f, i) => (
          <div key={f.q} className="rounded-2xl border border-border bg-card shadow-soft">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="flex w-full items-center justify-between gap-3 p-5 text-left"
            >
              <span className="font-semibold">{f.q}</span>
              <ChevronDown className={`h-4 w-4 shrink-0 transition ${open === i ? "rotate-180" : ""}`} />
            </button>
            {open === i && <p className="px-5 pb-5 text-sm text-muted-foreground">{f.a}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-secondary p-10 text-center shadow-card sm:p-16">
        <div className="absolute inset-0 -z-0 opacity-10 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:24px_24px]" />
        <div className="relative">
          <BadgeCheck className="mx-auto h-10 w-10 text-primary-foreground" />
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
            Your next opportunity is one click away
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-primary-foreground/80">
            Join thousands of students unlocking scholarships and careers every week.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" variant="secondary">
              <Link to="/register">Create free account</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/30 bg-white/10 text-white hover:bg-white/20">
              <Link to="/student/search">Browse opportunities</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
