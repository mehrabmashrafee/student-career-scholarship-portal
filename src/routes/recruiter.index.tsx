import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Briefcase,
  CheckCircle2,
  Clock,
  Eye,
  FileText,
  Inbox,
  Pencil,
  Plus,
  Search,
  Trash2,
  Users,
} from "lucide-react";
import { DashboardShell } from "@/components/site/DashboardShell";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/recruiter/")({
  head: () => ({
    meta: [{ title: "Recruiter Dashboard — Student Career & Scholarship Portal" }],
  }),
  component: RecruiterDashboard,
});

type OppStatus = "Pending Verification" | "Verified" | "Rejected" | "Expired";
type OppCategory = "Job" | "Internship" | "Scholarship";

interface RecruiterOpp {
  id: string;
  title: string;
  organization: string;
  category: OppCategory;
  deadline: string;
  status: OppStatus;
  applicants: number;
  updated: string;
  postedBy: string;
}

// Currently logged-in recruiter (mocked)
const currentRecruiter = "rec_001";

const allOpportunities: RecruiterOpp[] = [
  { id: "1", title: "Software Engineer Intern", organization: "bKash Limited", category: "Internship", deadline: "15 Aug 2026", status: "Verified", applicants: 125, updated: "2 days ago", postedBy: "rec_001" },
  { id: "2", title: "Junior Software Engineer", organization: "Grameenphone", category: "Job", deadline: "20 Sep 2026", status: "Pending Verification", applicants: 0, updated: "Today", postedBy: "rec_001" },
  { id: "3", title: "UGC Merit Scholarship", organization: "UGC Bangladesh", category: "Scholarship", deadline: "30 Oct 2026", status: "Rejected", applicants: 0, updated: "Yesterday", postedBy: "rec_001" },
  { id: "4", title: "Frontend Developer", organization: "Chaldal", category: "Job", deadline: "05 Aug 2026", status: "Verified", applicants: 87, updated: "3 days ago", postedBy: "rec_001" },
  { id: "5", title: "Data Analyst Intern", organization: "Pathao", category: "Internship", deadline: "12 Nov 2026", status: "Pending Verification", applicants: 4, updated: "5 days ago", postedBy: "rec_001" },
  { id: "6", title: "Chevening Scholarship", organization: "UK Government", category: "Scholarship", deadline: "01 Jun 2026", status: "Expired", applicants: 210, updated: "3 weeks ago", postedBy: "rec_001" },
  { id: "7", title: "Backend Engineer", organization: "Other Co.", category: "Job", deadline: "10 Dec 2026", status: "Verified", applicants: 10, updated: "1 day ago", postedBy: "rec_002" },
];

const myOpportunities = allOpportunities.filter((o) => o.postedBy === currentRecruiter);

const statusStyles: Record<OppStatus, string> = {
  Verified: "bg-success/15 text-emerald-700 ring-1 ring-inset ring-emerald-600/20",
  "Pending Verification": "bg-warning/20 text-amber-700 ring-1 ring-inset ring-amber-600/20",
  Rejected: "bg-destructive/10 text-destructive ring-1 ring-inset ring-destructive/20",
  Expired: "bg-muted text-muted-foreground ring-1 ring-inset ring-border",
};

const totalPosted = myOpportunities.length;
const activeCount = myOpportunities.filter((o) => o.status === "Verified").length;
const pendingCount = myOpportunities.filter((o) => o.status === "Pending Verification").length;
const totalApplicants = myOpportunities.reduce((n, o) => n + o.applicants, 0);

function RecruiterDashboard() {
  return (
    <DashboardShell
      role="recruiter"
      title="Recruiter Dashboard"
      subtitle="Manage the opportunities you have posted for students."
      actions={
        <Button asChild size="lg" className="shadow-soft">
          <Link to="/recruiter/submit">
            <Plus className="mr-1 h-4 w-4" />
            Post New Opportunity
          </Link>
        </Button>
      }
    >
      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Posted Opportunities", value: totalPosted, icon: FileText, tone: "bg-primary/10 text-primary" },
          { label: "Active Opportunities", value: activeCount, icon: CheckCircle2, tone: "bg-success/15 text-emerald-700" },
          { label: "Pending Verification", value: pendingCount, icon: Clock, tone: "bg-warning/20 text-amber-700" },
          { label: "Total Applicants", value: totalApplicants, icon: Inbox, tone: "bg-secondary/15 text-secondary" },
        ].map((s) => (
          <div key={s.label} className="rounded-[1.5rem] border border-border/70 bg-white/85 p-5 shadow-[0_24px_80px_-36px_rgba(15,23,42,0.28)] transition hover:-translate-y-0.5">
            <div className={`grid h-11 w-11 place-items-center rounded-xl ${s.tone}`}>
              <s.icon className="h-5 w-5" />
            </div>
            <p className="mt-4 text-3xl font-bold tracking-tight">{s.value}</p>
            <p className="mt-1 text-xs font-medium text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      {/* My Posted Opportunities */}
      <div className="mt-6 rounded-[1.5rem] border border-border/70 bg-white/85 shadow-[0_24px_80px_-36px_rgba(15,23,42,0.28)]">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border/70 p-5">
          <div>
            <h2 className="text-base font-bold">My Posted Opportunities</h2>
            <p className="text-sm text-muted-foreground">
              Manage the opportunities you have posted. Edit, update, delete, or monitor applicant information.
            </p>
          </div>
          <Button asChild size="sm" variant="outline">
            <Link to="/recruiter/submit"><Plus className="mr-1 h-4 w-4" />New</Link>
          </Button>
        </div>

        {/* Search + filters */}
        <div className="grid gap-3 border-b border-border/70 bg-slate-50/70 p-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search by opportunity title…" className="h-10 pl-9" />
          </div>
          <Select defaultValue="all-cat">
            <SelectTrigger className="h-10"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all-cat">All Categories</SelectItem>
              <SelectItem value="Job">Job</SelectItem>
              <SelectItem value="Internship">Internship</SelectItem>
              <SelectItem value="Scholarship">Scholarship</SelectItem>
              
            </SelectContent>
          </Select>
          <Select defaultValue="all-status">
            <SelectTrigger className="h-10"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all-status">All Statuses</SelectItem>
              <SelectItem value="Pending Verification">Pending Verification</SelectItem>
              <SelectItem value="Verified">Verified</SelectItem>
              <SelectItem value="Rejected">Rejected</SelectItem>
              <SelectItem value="Expired">Expired</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="newest">
            <SelectTrigger className="h-10"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Sort: Newest First</SelectItem>
              <SelectItem value="oldest">Sort: Oldest First</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-5 py-3 text-left">Opportunity Title</th>
                <th className="px-5 py-3 text-left">Organization</th>
                <th className="px-5 py-3 text-left">Category</th>
                <th className="px-5 py-3 text-left">Deadline</th>
                <th className="px-5 py-3 text-left">Status</th>
                <th className="px-5 py-3 text-left">Applicants</th>
                <th className="px-5 py-3 text-left">Last Updated</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {myOpportunities.map((o) => (
                <tr key={o.id} className="hover:bg-muted/30">
                  <td className="px-5 py-4 font-semibold">{o.title}</td>
                  <td className="px-5 py-4 text-muted-foreground">{o.organization}</td>
                  <td className="px-5 py-4 text-muted-foreground">{o.category}</td>
                  <td className="px-5 py-4 text-muted-foreground">{o.deadline}</td>
                  <td className="px-5 py-4">
                    <span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold", statusStyles[o.status])}>
                      {o.status}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-1 font-medium text-foreground">
                      <Users className="h-3.5 w-3.5 text-muted-foreground" />
                      {o.applicants}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-muted-foreground">{o.updated}</td>
                  <td className="px-5 py-4">
                    <TooltipProvider delayDuration={100}>
                      <div className="flex justify-end gap-0.5">
                        <RowIcon label="View Details" icon={Eye} />
                        <RowIcon label="Edit Opportunity" icon={Pencil} />
                        <RowIcon label="View Applicants" icon={Users} />
                        <DeleteAction title={o.title} />
                      </div>
                    </TooltipProvider>
                  </td>
                </tr>
              ))}
              {myOpportunities.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-5 py-16 text-center">
                    <div className="mx-auto flex max-w-sm flex-col items-center gap-3">
                      <div className="grid h-12 w-12 place-items-center rounded-full bg-muted">
                        <Briefcase className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <p className="text-sm font-semibold">You haven't posted any opportunities yet</p>
                      <p className="text-xs text-muted-foreground">
                        Get started by posting your first internship, scholarship, competition or job.
                      </p>
                      <Button asChild size="sm" className="mt-2">
                        <Link to="/recruiter/submit"><Plus className="mr-1 h-4 w-4" />Post Opportunity</Link>
                      </Button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardShell>
  );
}

function RowIcon({ label, icon: Icon }: { label: string; icon: typeof Eye }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <Icon className="h-4 w-4" />
        </Button>
      </TooltipTrigger>
      <TooltipContent side="top">{label}</TooltipContent>
    </Tooltip>
  );
}

function DeleteAction({ title }: { title: string }) {
  return (
    <AlertDialog>
      <Tooltip>
        <TooltipTrigger asChild>
          <AlertDialogTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-destructive hover:bg-destructive/10 hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </AlertDialogTrigger>
        </TooltipTrigger>
        <TooltipContent side="top">Delete Opportunity</TooltipContent>
      </Tooltip>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this opportunity?</AlertDialogTitle>
          <AlertDialogDescription>
            "{title}" will be permanently removed along with its applicant records. This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}