import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown, MessageCircleQuestion } from "lucide-react";
import { useState } from "react";
import { PublicPage, GlassPanel } from "@/components/site/PublicPage";
import { faqs } from "@/lib/mock-data";

export const Route = createFileRoute("/faq")({
  head: () => ({ meta: [{ title: "FAQ — Student Career & Scholarship Portal" }] }),
  component: FaqPage,
});

function FaqPage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <PublicPage
      eyebrow="FAQ"
      title="Answers to the most common questions students and recruiters ask."
      description="Everything you need to know about using the platform, applying to opportunities, and managing your account."
    >
      <GlassPanel className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-primary/10 p-3 text-primary">
            <MessageCircleQuestion className="h-5 w-5" />
          </div>
          <div>
            <p className="font-semibold text-foreground">Frequently asked questions</p>
            <p className="text-sm text-muted-foreground">Concise answers for students, recruiters, and administrators.</p>
          </div>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div key={faq.q} className="rounded-2xl border border-border/60 bg-background/70 p-4">
              <button className="flex w-full items-center justify-between gap-3 text-left" onClick={() => setOpen(open === index ? null : index)}>
                <span className="font-semibold text-foreground">{faq.q}</span>
                <ChevronDown className={`h-4 w-4 shrink-0 text-muted-foreground transition ${open === index ? "rotate-180" : ""}`} />
              </button>
              {open === index ? <p className="mt-3 text-sm leading-7 text-muted-foreground">{faq.a}</p> : null}
            </div>
          ))}
        </div>
      </GlassPanel>
    </PublicPage>
  );
}
