interface Workflow {
  label: string;
  description: string;
}

interface ProjectStory {
  description: string;
  engineering: string;
  screenshotAlt: string;
  tone: "wine" | "blue" | "plum";
  contribution: string;
  workflows: Workflow[];
  decision: { title: string; rationale: string };
}

export const projectStories: Record<string, ProjectStory> = {
  fintrack: {
    description: "A personal finance workspace for tracking income, spending, budgets and debt.",
    engineering: "Recoil atoms and selectors isolate updates across transaction, budget and analytics views.",
    screenshotAlt: "FinTrack sign-in screen with email and Google sign-in options",
    tone: "wine",
    contribution: "I built the React and TypeScript interface, including the transaction filters and interactive analytics charts, and designed the Express API with MongoDB persistence. Authentication supports email OTP and Google OAuth.",
    workflows: [
      { label: "Organise transactions", description: "Track income and expenses and group transactions by category." },
      { label: "Manage budgets and debts", description: "Review spending by category alongside budget and debt information." },
      { label: "Explore analytics", description: "Use filters and interactive charts to examine transactions across the finance views." },
    ],
    decision: {
      title: "Derive the analytics UI from shared transaction state",
      rationale: "I used Recoil atoms for shared state and selectors for derived values. That keeps the filtering logic consistent across Budget, Debt, Category and Analytics views, while components subscribe to the pieces they need.",
    },
  },
  staffsphere: {
    description: "An HR platform where employees log attendance and request leave, and HR teams review approvals.",
    engineering: "Express middleware checks JWTs and enforces role permissions on protected API routes.",
    screenshotAlt: "StaffSphere employee sign-in screen",
    tone: "blue",
    contribution: "I built the React workspaces for HR and employees and the Express backend that separates their permissions. I implemented JWT authentication, bcrypt password hashing and role checks on protected REST endpoints.",
    workflows: [
      { label: "Submit a leave request", description: "Employees use the self-service portal to submit leave requests and view attendance." },
      { label: "Review the request", description: "HR reviews pending requests and manages approvals from its administrative workspace." },
      { label: "Verify new employees", description: "New employees remain pending until HR verifies the onboarding request." },
    ],
    decision: {
      title: "Enforce role permissions at the API boundary",
      rationale: "The two workspaces show different controls. Express middleware also verifies the JWT and checks the caller's role before protected routes run. This keeps HR-only actions guarded independently of what the interface displays.",
    },
  },
  "college-management-system": {
    description: "A campus portal for schedules, attendance, grades and announcements.",
    engineering: "Mongoose schemas and modular controllers support separate administrator, faculty and student workflows.",
    screenshotAlt: "College Management System sign-in screen",
    tone: "plum",
    contribution: "I structured the Mongoose models and Express controllers and built the React and TypeScript frontend for three roles, using custom hooks to organise frontend state.",
    workflows: [
      { label: "Administrators", description: "Maintain rosters, manage schedules and publish notices." },
      { label: "Faculty", description: "Log attendance, enter marks and consult teaching timetables." },
      { label: "Students", description: "Review attendance, academic performance and class timetables." },
    ],
    decision: {
      title: "Keep campus workflows in separate modules",
      rationale: "I separated REST routes and request-level controllers from the Mongoose data models, then gave each role a dedicated dashboard so it sees the workflows it needs.",
    },
  },
};
