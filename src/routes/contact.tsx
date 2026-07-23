import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, PhoneCall } from "lucide-react";
import { PublicPage, GlassPanel } from "@/components/site/PublicPage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact — Student Career & Scholarship Portal" }] }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <PublicPage
      eyebrow="Contact us"
      title="Talk to our team about partnerships, support, or product feedback."
      description="Whether you are a student, recruiter, or university partner, we’re here to help you make the most of the platform."
    >
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <GlassPanel className="space-y-5">
          <div className="rounded-2xl border border-border/60 bg-background/70 p-4">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Support</p>
            <p className="mt-2 text-lg font-semibold text-foreground">hello@studentcareerandscholarshipportal.edu</p>
          </div>
          <div className="space-y-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-3"><Mail className="h-4 w-4 text-primary" /> hello@studentcareerandscholarshipportal.edu</div>
            <div className="flex items-center gap-3"><PhoneCall className="h-4 w-4 text-primary" /> +880 1712 000000</div>
            <div className="flex items-center gap-3"><MapPin className="h-4 w-4 text-primary" /> Dhaka, Bangladesh</div>
          </div>
        </GlassPanel>
        <GlassPanel className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-sm font-medium text-foreground">Name</label>
              <Input className="mt-2" placeholder="Your name" />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">Email</label>
              <Input className="mt-2" placeholder="you@example.com" />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground">Message</label>
            <Textarea className="mt-2 min-h-32" placeholder="Tell us what you need help with." />
          </div>
          <Button className="w-full">Send message</Button>
        </GlassPanel>
      </div>
    </PublicPage>
  );
}
