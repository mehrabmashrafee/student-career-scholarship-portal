// All opportunities in this system belong to one of three categories only:
// Scholarship, Internship, or Job. Nothing else.
export type OpportunityCategory = "Scholarship" | "Internship" | "Job";

export type OpportunityType = "Full-time" | "Part-time" | "Remote" | "On-site" | "Hybrid";

export interface Opportunity {
  id: string;
  title: string;
  organization: string;
  category: OpportunityCategory;
  type: OpportunityType;
  location: string;
  deadline: string;
  postedDate: string;
  description: string;
  eligibility: string[];
  verified: boolean;
  pending?: boolean;
  rejected?: boolean;
  saved?: boolean;
  logoColor: string;
}

// Sample opportunities. This is a Bangladesh-focused university project,
// so internships and jobs are from Bangladeshi companies. Scholarships include
// both local (Bangladesh government / university) and international options
// that Bangladeshi students commonly apply to.
export const opportunities: Opportunity[] = [
  {
    id: "1",
    title: "Software Engineer Intern",
    organization: "bKash Limited",
    category: "Internship",
    type: "On-site",
    location: "Dhaka, Bangladesh",
    deadline: "2026-08-15",
    postedDate: "2026-06-10",
    description:
      "3-month paid internship at Bangladesh's largest mobile financial service. Work with the engineering team on real product features used by millions of users.",
    eligibility: [
      "3rd or 4th year undergraduate",
      "CSE / SWE / IT student",
      "Good programming fundamentals",
      "CGPA 3.0 or above",
    ],
    verified: true,
    logoColor: "from-pink-500 to-rose-500",
  },
  {
    id: "2",
    title: "Prime Minister's Scholarship for Undergraduates",
    organization: "Government of Bangladesh",
    category: "Scholarship",
    type: "Full-time",
    location: "Bangladesh",
    deadline: "2026-11-02",
    postedDate: "2026-06-05",
    description:
      "Merit-based scholarship for outstanding Bangladeshi undergraduate students studying at public and private universities across the country.",
    eligibility: [
      "Bangladeshi citizen",
      "Enrolled in an undergraduate program",
      "CGPA 3.50 or above",
      "Family income within eligible range",
    ],
    verified: true,
    logoColor: "from-emerald-500 to-green-600",
  },
  {
    id: "3",
    title: "Junior Software Engineer",
    organization: "Grameenphone",
    category: "Job",
    type: "Full-time",
    location: "Dhaka, Bangladesh",
    deadline: "2026-09-20",
    postedDate: "2026-06-12",
    description:
      "Join the digital services team at Bangladesh's leading telecom operator. Build customer-facing web and mobile products used across the country.",
    eligibility: [
      "Bachelor's in CSE / SWE / EEE",
      "0-2 years of experience",
      "Strong in JavaScript / React or Java",
      "Fresh graduates welcome",
    ],
    verified: true,
    logoColor: "from-blue-500 to-cyan-500",
  },
  {
    id: "4",
    title: "Chevening Scholarship — Master's in the UK",
    organization: "UK Government (FCDO)",
    category: "Scholarship",
    type: "Full-time",
    location: "United Kingdom",
    deadline: "2026-10-31",
    postedDate: "2026-06-01",
    description:
      "Fully funded one-year Master's scholarship for Bangladeshi students with strong academics and leadership potential.",
    eligibility: [
      "Bangladeshi citizen",
      "Bachelor's degree completed",
      "2+ years of work experience",
      "Return to Bangladesh for 2 years after study",
    ],
    verified: true,
    logoColor: "from-indigo-500 to-purple-500",
  },
  {
    id: "5",
    title: "Data Analyst Intern",
    organization: "Pathao",
    category: "Internship",
    type: "Hybrid",
    location: "Dhaka, Bangladesh",
    deadline: "2026-07-30",
    postedDate: "2026-06-14",
    description:
      "Analyse ride, food, and courier data at one of Bangladesh's leading tech startups. Build dashboards and support product decisions.",
    eligibility: [
      "Undergraduate (any year)",
      "CSE / Statistics / Math / Business Analytics",
      "SQL and Excel required",
      "Python is a plus",
    ],
    verified: true,
    logoColor: "from-orange-500 to-red-500",
  },
  {
    id: "6",
    title: "Frontend Developer",
    organization: "Chaldal",
    category: "Job",
    type: "On-site",
    location: "Dhaka, Bangladesh",
    deadline: "2026-09-05",
    postedDate: "2026-06-09",
    description:
      "Build the shopping experience for Bangladesh's largest online grocery. Work on the customer web app used daily by thousands of families.",
    eligibility: [
      "Bachelor's in CSE / SWE",
      "1-3 years of frontend experience",
      "Strong React and TypeScript",
      "Comfortable with responsive design",
    ],
    verified: true,
    logoColor: "from-lime-500 to-green-500",
  },
  {
    id: "7",
    title: "University Grants Commission (UGC) Scholarship",
    organization: "University Grants Commission of Bangladesh",
    category: "Scholarship",
    type: "Full-time",
    location: "Bangladesh",
    deadline: "2026-08-01",
    postedDate: "2026-06-18",
    description:
      "Financial support for meritorious and needy students studying at public universities in Bangladesh.",
    eligibility: [
      "Enrolled at a public university in Bangladesh",
      "Strong academic record",
      "Financial need documented",
    ],
    verified: true,
    logoColor: "from-amber-500 to-orange-500",
  },
  {
    id: "8",
    title: "Junior Software Engineer",
    organization: "Brain Station 23",
    category: "Job",
    type: "On-site",
    location: "Dhaka, Bangladesh",
    deadline: "2026-07-25",
    postedDate: "2026-06-20",
    description:
      "Join one of Bangladesh's largest software companies. Work on international client projects across web, mobile, and cloud.",
    eligibility: [
      "Bachelor's in CSE / SWE / IT",
      "0-2 years of experience",
      "Solid OOP and problem solving",
      "Fresh graduates welcome",
    ],
    verified: false,
    pending: true,
    logoColor: "from-violet-500 to-purple-500",
  },
];

export interface Application {
  id: string;
  opportunityId: string;
  appliedDate: string;
  status: "Applied" | "Under Review" | "Shortlisted" | "Accepted" | "Rejected";
  lastUpdated: string;
  remarks: string;
}

export const applications: Application[] = [
  {
    id: "a1",
    opportunityId: "1",
    appliedDate: "2026-06-15",
    status: "Shortlisted",
    lastUpdated: "2026-06-22",
    remarks: "Resume passed initial screening. Technical interview scheduled for next week.",
  },
  {
    id: "a2",
    opportunityId: "3",
    appliedDate: "2026-06-12",
    status: "Under Review",
    lastUpdated: "2026-06-20",
    remarks: "Submission received. Judging in progress.",
  },
  {
    id: "a3",
    opportunityId: "5",
    appliedDate: "2026-06-18",
    status: "Applied",
    lastUpdated: "2026-06-18",
    remarks: "Application successfully submitted.",
  },
  {
    id: "a4",
    opportunityId: "2",
    appliedDate: "2026-05-28",
    status: "Accepted",
    lastUpdated: "2026-06-25",
    remarks: "Congratulations! Onboarding details sent to your email.",
  },
  {
    id: "a5",
    opportunityId: "6",
    appliedDate: "2026-05-10",
    status: "Rejected",
    lastUpdated: "2026-06-01",
    remarks: "Strong application but the cohort was very competitive this year.",
  },
];

export interface Notification {
  id: string;
  type: "approved" | "deadline" | "new" | "status";
  title: string;
  message: string;
  time: string;
  unread: boolean;
}

export const notifications: Notification[] = [
  {
    id: "n1",
    type: "approved",
    title: "Application Shortlisted",
    message: "Your application for Google STEP Internship 2026 has been shortlisted.",
    time: "2 hours ago",
    unread: true,
  },
  {
    id: "n2",
    type: "deadline",
    title: "Deadline Reminder",
    message: "Chevening Scholarship application closes in 5 days.",
    time: "Yesterday",
    unread: true,
  },
  {
    id: "n3",
    type: "new",
    title: "New Scholarship Match",
    message: "DAAD Study Scholarship matches your profile. Apply now.",
    time: "2 days ago",
    unread: true,
  },
  {
    id: "n4",
    type: "status",
    title: "Status Changed",
    message: "Your Microsoft Imagine Cup submission is now under review.",
    time: "5 days ago",
    unread: false,
  },
  {
    id: "n5",
    type: "approved",
    title: "Application Accepted",
    message: "You have been accepted to the Chevening Scholarship program!",
    time: "1 week ago",
    unread: false,
  },
];

export interface User {
  id: string;
  name: string;
  email: string;
  role: "Student" | "Recruiter" | "Admin";
  status: "Active" | "Suspended";
  joinDate: string;
  university?: string;
  organization?: string;
}

export const users: User[] = [
  { id: "u1", name: "Aisha Khan", email: "aisha@univ.edu", role: "Student", status: "Active", joinDate: "2026-01-12", university: "MIT" },
  { id: "u2", name: "Omar Hassan", email: "omar@univ.edu", role: "Student", status: "Active", joinDate: "2026-02-03", university: "Stanford" },
  { id: "u3", name: "Priya Sharma", email: "priya@univ.edu", role: "Student", status: "Suspended", joinDate: "2026-01-28", university: "IIT Delhi" },
  { id: "u4", name: "Recruiter — Google", email: "campus@google.com", role: "Recruiter", status: "Active", joinDate: "2026-01-05", organization: "Google" },
  { id: "u5", name: "Recruiter — Meta", email: "uni@meta.com", role: "Recruiter", status: "Active", joinDate: "2026-02-15", organization: "Meta" },
  { id: "u6", name: "Liam O'Connor", email: "liam@univ.edu", role: "Student", status: "Active", joinDate: "2026-03-01", university: "Trinity College" },
  { id: "u7", name: "Recruiter — Stripe", email: "talent@stripe.com", role: "Recruiter", status: "Active", joinDate: "2026-03-12", organization: "Stripe" },
];

export const stats = {
  student: {
    available: 1248,
    saved: 12,
    applications: 5,
    notifications: 3,
  },
  recruiter: {
    posted: 14,
    active: 9,
    pending: 3,
    applicants: 312,
  },
  admin: {
    students: 8432,
    recruiters: 246,
    opportunities: 1248,
    pending: 28,
    verified: 1184,
    applications: 14920,
  },
};

// The whole system exposes only three opportunity categories.
export const categories = [
  { name: "Scholarships", icon: "GraduationCap", count: 412, color: "bg-primary/10 text-primary" },
  { name: "Internships", icon: "Briefcase", count: 318, color: "bg-secondary/15 text-secondary" },
  { name: "Jobs", icon: "Building2", count: 208, color: "bg-accent/20 text-amber-700" },
];


export const testimonials = [
  {
    name: "Sarah Chen",
    role: "Computer Science, MIT",
    quote: "Found my dream internship at Google through this portal. The verification badges gave me confidence every opportunity was legitimate.",
    avatar: "SC",
  },
  {
    name: "James Okafor",
    role: "Engineering, University of Lagos",
    quote: "Got the Chevening Scholarship after applying through here. The deadline reminders saved my application twice.",
    avatar: "JO",
  },
  {
    name: "Ananya Reddy",
    role: "Data Science, IIT Bombay",
    quote: "One centralized place for everything — scholarships, hackathons, jobs. It replaced about 6 different newsletters for me.",
    avatar: "AR",
  },
];

export const faqs = [
  {
    q: "Is the platform free for students?",
    a: "Yes, completely free. All scholarships, internships, and career opportunities are accessible at no cost to students.",
  },
  {
    q: "How are opportunities verified?",
    a: "Every opportunity submitted by recruiters goes through admin review. Verified listings carry a blue badge so you know the source is legitimate.",
  },
  {
    q: "Can I apply directly through the portal?",
    a: "You can apply to most opportunities through our integrated form. Some external listings will redirect you to the organization's official site.",
  },
  {
    q: "How do I get notified about new opportunities?",
    a: "Once you complete your profile, our recommendation engine sends personalized alerts via email and your dashboard notification center.",
  },
  {
    q: "I'm a recruiter — how do I post an opportunity?",
    a: "Register as a recruiter, complete organization verification, then submit opportunities through your dashboard. Listings go live after admin approval.",
  },
];