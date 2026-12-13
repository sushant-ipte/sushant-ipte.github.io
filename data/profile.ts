/** Site copy. Keep claims in line with the GitHub profile README. */

export const site = {
  name: "Sushant Ipte",
  role: "Full-stack engineer",
  url: "https://sushant-ipte.github.io",
  description:
    "Sushant Ipte is a full-stack engineer from Mumbai building web platforms, APIs and mobile apps, and maintainer of scormflow, open-source infrastructure for e-learning content.",
};

export const intro = [
  "Full-stack engineer from Mumbai with 9+ years of building web platforms, APIs and mobile apps, from the first schema to production on AWS.",
  "I like the unglamorous parts that make software last: clean architecture, honest tests, and systems that are easy to hand over.",
];

export const org = {
  name: "scormflow",
  url: "https://github.com/scormflow",
  blurb: "open-source infrastructure for e-learning content",
};

export const focusAreas: { title: string; body: string }[] = [
  {
    title: "Web platforms",
    body: "React, Next.js and Angular front ends on TypeScript, built to be accessible (WCAG) and fast",
  },
  {
    title: "Backends",
    body: "Node.js (NestJS, Express), REST and GraphQL APIs, microservices, queues with RabbitMQ",
  },
  {
    title: "Data and search",
    body: "PostgreSQL, MongoDB, MySQL, Redis, Elasticsearch",
  },
  {
    title: "Mobile",
    body: "React Native apps, including Play Store release builds and publishing",
  },
  {
    title: "Accessibility",
    body: "WCAG 2.2 AA by contract: keyboard and screen-reader support, focus management, axe scans and scripted VoiceOver checks",
  },
  {
    title: "Testing",
    body: "Vitest and React Testing Library for units and components, Playwright for end-to-end, touch and iPad WebKit runs, Jest",
  },
  {
    title: "Auth and observability",
    body: "SAML single sign-on, JWT sessions, Datadog RUM and APM, version-stamped releases",
  },
  {
    title: "Infra",
    body: "Docker, Kubernetes, AWS, Linux, CI/CD with GitHub Actions",
  },
  {
    title: "Automation",
    body: "Claude Code agents and skills for team workflows, plus scheduled pipelines that build, release and publish without manual steps",
  },
];

export type WorkItem = {
  title: string;
  body: string;
  /** Headline number pulled from the body, shown large on the Work page. */
  metric: string;
  metricLabel: string;
  stack: string[];
};

export const selectedWork: WorkItem[] = [
  {
    title: "Accessible learning platform",
    body: "A WCAG 2.0-compliant simulation platform in React and TypeScript that runs 1,000+ interactive modules and lifted client retention by 25%.",
    metric: "1,000+",
    metricLabel: "interactive modules",
    stack: ["React", "TypeScript", "WCAG"],
  },
  {
    title: "Banking system migration",
    body: "Took over an undocumented Python, NestJS and Next.js platform and stabilised its core services in 4 weeks, with 70% fewer post-handover defects.",
    metric: "4 wks",
    metricLabel: "to stable core services",
    stack: ["Python", "NestJS", "Next.js"],
  },
  {
    title: "Monolith to microservices",
    body: "Moved a PHP backend to Node.js services, tripling concurrent users and cutting API response times by 60%.",
    metric: "60%",
    metricLabel: "faster API responses",
    stack: ["PHP", "Node.js", "Microservices"],
  },
  {
    title: "Real-time analytics pipeline",
    body: "A high-throughput data ingestion platform on Redis, RabbitMQ and Elasticsearch with 3x faster queries and 65% less downtime.",
    metric: "3×",
    metricLabel: "faster queries",
    stack: ["Redis", "RabbitMQ", "Elasticsearch"],
  },
];

export const stats = [
  { value: "9+", label: "years building web platforms, APIs and mobile apps" },
  { value: "1,000+", label: "interactive modules on an accessible platform" },
  { value: "60%", label: "faster API responses after a microservices move" },
  { value: "3×", label: "faster queries on a real-time analytics pipeline" },
];

export const facts = [
  { term: "Based in", detail: "Mumbai, India (IST)" },
  { term: "Currently", detail: "Leading a classroom math whiteboard; maintaining scormflow" },
  { term: "Experience", detail: "9+ years" },
  { term: "Open to", detail: "Full-stack and product engineering" },
];

export const tech = [
  "TypeScript",
  "JavaScript",
  "React",
  "Next.js",
  "Angular",
  "Node.js",
  "NestJS",
  "PostgreSQL",
  "MongoDB",
  "Elasticsearch",
  "Docker",
  "AWS",
  "Playwright",
  "Vitest",
  "WCAG 2.2",
];

export const contact = {
  lead: "Open to interesting full-stack and product engineering work.",
  email: "sushantipte48@gmail.com",
  linkedin: {
    label: "sushant-ipte",
    url: "https://www.linkedin.com/in/sushant-ipte-291513139",
  },
  github: {
    label: "sushant-ipte",
    url: "https://github.com/sushant-ipte",
  },
};
