import { createFileRoute } from "@tanstack/react-router";
import { PublicPage, GlassPanel } from "@/components/site/PublicPage";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({ meta: [{ title: "Privacy Policy — Student Career & Scholarship Portal" }] }),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  return (
    <PublicPage
      eyebrow="Privacy policy"
      title="Your data stays protected and your privacy matters."
      description="We are committed to handling your student and recruiter information responsibly and transparently."
    >
      <GlassPanel className="space-y-6 text-sm leading-7 text-muted-foreground">
        <p>Student Career & Scholarship Portal collects only the information necessary to provide access to opportunities, manage accounts, and improve the experience for users.</p>
        <p>We use encryption, role-based access controls, and secure storage practices to protect your personal information and academic records.</p>
        <p>Users can manage their profile details, notification preferences, and saved opportunities through their dashboards at any time.</p>
      </GlassPanel>
    </PublicPage>
  );
}
