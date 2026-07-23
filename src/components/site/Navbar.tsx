import { Link } from "@tanstack/react-router";
import { GraduationCap, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Opportunities", href: "/opportunities" },
  { label: "Scholarships", href: "/scholarships" },
  { label: "Internships", href: "/internships" },
  { label: "Jobs", href: "/jobs" },
  { label: "Research", href: "/research" },
  { label: "Competitions", href: "/competitions" },
  { label: "Events", href: "/career-events" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header id="top" className="sticky top-0 z-40 border-b border-border/60 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-soft">
            <GraduationCap className="h-5 w-5" />
          </div>
          <span className="text-sm font-semibold tracking-tight text-slate-900 sm:text-base">
            Student Career & Scholarship Portal
          </span>
        </Link>
        <nav className="hidden items-center gap-5 xl:flex">
          {navLinks.map((l) => (
            <Link key={l.label} to={l.href as any} className="text-sm font-medium text-slate-600 transition hover:text-primary">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <Button asChild variant="ghost" size="sm" className="text-slate-700 hover:text-primary">
            <Link to="/login">Login</Link>
          </Button>
          <Button asChild size="sm" className="rounded-full px-4">
            <Link to="/register">Register</Link>
          </Button>
        </div>
        <button onClick={() => setOpen(!open)} className="rounded-full border border-border/60 bg-white/80 p-2 shadow-sm lg:hidden" aria-label="Toggle menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="border-t border-border/60 bg-white/95 lg:hidden">
          <div className="space-y-1 px-4 py-3">
            {navLinks.map((l) => (
              <Link key={l.label} to={l.href as any} className="block py-2 text-sm font-medium text-slate-700" onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            ))}
            <div className="flex gap-2 pt-2">
              <Button asChild variant="outline" size="sm" className="flex-1">
                <Link to="/login">Login</Link>
              </Button>
              <Button asChild size="sm" className="flex-1 rounded-full">
                <Link to="/register">Register</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
