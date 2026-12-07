export interface Post {
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  content: string[];
  reference?: { title: string; url: string };
}

export const posts: Post[] = [
  {
    slug: "building-zero-latency-nextjs-apps",
    title: "Building responsive web apps with Next.js",
    date: "2024-05-24",
    category: "Architecture",
    excerpt: "Use Server Components, caching and streaming to reduce time spent waiting for a page.",
    content: [
      "Start with the browser’s network trace. Time spent connecting to the server, waiting for data, and running JavaScript points to different bottlenecks.",
      "In the App Router, Server Components let you keep data fetching and server dependencies off the client. Use Client Components for parts of a page that need browser APIs, event handling, or local state.",
      "Make independent requests in parallel. If one part of the page needs slower data, give that part a loading boundary so the browser can receive and render the rest first.",
      "Cache responses when their lifetime and audience are clear. Keep user-specific data out of shared caches, and measure the result against the original trace before treating any change as an improvement.",
    ],
    reference: { title: "Next.js Server and Client Components", url: "https://nextjs.org/docs/app/getting-started/server-and-client-components" },
  },
  {
    slug: "kinetic-typography-and-framer-motion",
    title: "Kinetic typography and scroll physics with Framer Motion",
    date: "2024-04-18",
    category: "Design Systems",
    excerpt: "Use scroll progress to give text emphasis while preserving readability and responsive layout.",
    content: [
      "Motion can guide attention through a heading or help someone follow the order of a page. Start with a readable composition and decide which part needs emphasis.",
      "Motion’s useScroll hook exposes scroll progress as a value. With useTransform, you can map that progress to a small change in emphasis or position without maintaining your own scroll listener.",
      "Prefer animating transform and opacity when the effect allows it. Changes to layout properties such as height or margin can cause extra layout work, so check the result in a performance trace on a phone.",
      "Make staggered text, marquee loops, and pointer effects optional. Respect reduced motion and check that keyboard users can read and operate everything independently of the animation.",
    ],
    reference: { title: "Motion’s useScroll documentation", url: "https://motion.dev/docs/react-use-scroll" },
  },
  {
    slug: "scaling-indie-saas-to-first-revenue",
    title: "From idea to launch: a full-stack playbook for indie builders",
    date: "2024-03-12",
    category: "Product Strategy",
    excerpt: "Validate one workflow, choose a familiar stack, and instrument the first release.",
    content: [
      "Define one problem a user would pay to solve. Work through that task with prospective users and watch where they hesitate before you add features.",
      "Choose a stack you can maintain. A single application with a database and a hosted payments integration is a reasonable starting point when one developer owns the release.",
      "Build the complete workflow, including a clear landing page, onboarding, and a way to send feedback. In early releases, direct conversations can tell you more about obstacles than aggregate traffic numbers.",
      "Before launch, check the basic operational details: analytics for the core action, transactional email, search metadata, and a path for people to report issues.",
    ],
  },
];

export function formatPostDate(date: string) {
  return new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
}
