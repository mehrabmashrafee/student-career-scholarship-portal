import { Link } from "@tanstack/react-router";
import { GraduationCap, Mail, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/70 bg-slate-950 text-slate-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-5 lg:px-8">
        <div className="lg:col-span-2">
          <Link to="/" className="flex items-center gap-2">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-primary-foreground shadow-[0_16px_40px_-18px_rgba(37,99,235,0.45)]">
              <GraduationCap className="h-5 w-5" />
            </div>
            <span className="text-base font-semibold">Student Career & Scholarship Portal</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">
            A premium platform for students to discover verified scholarships, internships, jobs, research opportunities, competitions, and career events from one centralized experience.
          </p>
          <a href="mailto:hello@studentcareerandscholarshipportal.edu" className="mt-4 inline-flex items-center gap-2 text-sm text-slate-300 transition hover:text-white">
            <Mail className="h-4 w-4" /> hello@studentcareerandscholarshipportal.edu
          </a>
          <div className="mt-4 flex gap-2">
            {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
              <a key={i} href="#" aria-label="Social link" className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 text-slate-300 transition hover:border-primary/40 hover:text-white">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-white">Explore</h4>
          <ul className="mt-4 space-y-2 text-sm text-slate-400">
            <li><Link to="/opportunities" className="transition hover:text-white">Opportunities</Link></li>
            <li><Link to="/scholarships" className="transition hover:text-white">Scholarships</Link></li>
            <li><Link to="/internships" className="transition hover:text-white">Internships</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-white">Platform</h4>
          <ul className="mt-4 space-y-2 text-sm text-slate-400">
            <li><Link to="/about" className="transition hover:text-white">About</Link></li>
            <li><Link to="/faq" className="transition hover:text-white">FAQ</Link></li>
            <li><Link to="/contact" className="transition hover:text-white">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-white">Legal</h4>
          <ul className="mt-4 space-y-2 text-sm text-slate-400">
            <li><Link to="/privacy-policy" className="transition hover:text-white">Privacy Policy</Link></li>
            <li><Link to="/terms" className="transition hover:text-white">Terms & Conditions</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>© 2026 Student Career & Scholarship Portal. All rights reserved.</p>
          <p>Built for students, recruiters, and universities.</p>
        </div>
      </div>
    </footer>
  );
}
