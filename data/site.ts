export const navItems = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
];

export const experience = [
  {
    company: "Atlas Systems",
    period: "2024 - Present",
    title: "Senior Full-stack Engineer",
    highlights: [
      "Owned architecture for high-traffic product surfaces serving 1.8M MAU.",
      "Reduced API median latency by 41% through query planning and cache tuning.",
      "Introduced reliability review checklist now used by 6 teams."
    ]
  },
  {
    company: "Northline Labs",
    period: "2021 - 2024",
    title: "Full-stack Engineer",
    highlights: [
      "Launched internal DX platform that cut CI bottleneck investigations by 35%.",
      "Implemented event-driven services for asynchronous billing workloads.",
      "Mentored 4 developers on architecture and production debugging workflows."
    ]
  },
  {
    company: "Pixel Foundry",
    period: "2018 - 2021",
    title: "Frontend Engineer",
    highlights: [
      "Shipped design-system foundation with strict accessibility standards.",
      "Improved Core Web Vitals across flagship pages with aggressive bundling strategy.",
      "Built analytics instrumentation adopted by product and growth teams."
    ]
  }
];

export const buildLogPosts = [
  {
    title: "Shipping Scroll-Linked Motion Without Jank",
    date: "Jan 2026",
    excerpt: "How I scope motion budgets and enforce compositing-friendly transforms in production UIs."
  },
  {
    title: "Pragmatic Type Safety in API Layers",
    date: "Dec 2025",
    excerpt: "Patterns for keeping contracts strict while preserving delivery velocity."
  },
  {
    title: "Incident Reviews as Architecture Inputs",
    date: "Nov 2025",
    excerpt: "Turning postmortems into concrete backlog items that reduce future risk."
  },
  {
    title: "Designing for Operability",
    date: "Oct 2025",
    excerpt: "UI details that make debugging and ownership easier for engineers."
  }
];
