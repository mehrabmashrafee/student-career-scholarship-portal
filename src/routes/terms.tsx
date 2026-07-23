import { createFileRoute } from "@tanstack/react-router";
import { PublicPage, GlassPanel } from "@/components/site/PublicPage";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: "Terms & Conditions — Student Career & Scholarship Portal" }] }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <PublicPage
      eyebrow="Terms & conditions"
      title="A clear framework for using the platform responsibly."
      description="These terms define the expectations for students, recruiters, and administrators using Student Career & Scholarship Portal."
    >
      <GlassPanel className="space-y-6 text-sm leading-7 text-muted-foreground">
        <p>By using Student Career & Scholarship Portal, you agree to use the platform lawfully and respectfully while engaging with fellow users and organizations.</p>
        <p>Recruiters are responsible for posting accurate and truthful opportunity details, while students are responsible for the accuracy of their submissions and applications.</p>
        <p>Student Career & Scholarship Portal reserves the right to review, approve, or remove content that violates platform policies or community standards.</p>
      </GlassPanel>
    </PublicPage>
  );
}
