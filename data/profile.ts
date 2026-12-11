/** Site copy. Keep claims in line with the GitHub profile README. */

export const site = {
  name: "Sushant Ipte",
  role: "Full-stack engineer",
  url: "https://sushant-ipte.github.io",
  description:
    "Sushant Ipte is a full-stack engineer from Mumbai building web platforms, APIs and mobile apps, and maintainer of scormflow, open-source infrastructure for e-learning content.",
};

export const intro = [
  "Full-stack engineer from Mumbai with 7+ years of building web platforms, APIs and mobile apps, from the first schema to production on AWS.",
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
    body: "React Native apps and Unity games, shipped to Google Play",
  },
  {
    title: "Infra",
    body: "Docker, Kubernetes, AWS, CI/CD with GitHub Actions",
  },
  {
    title: "Automation",
    body: "AI-assisted dev workflows and self-hosted tooling that runs routine work on a schedule",
  },
];

export const selectedWork: { title: string; body: string }[] = [
  {
    title: "Accessible learning platform",
    body: "A WCAG-compliant simulation platform in React and TypeScript that runs 1,000+ interactive modules.",
  },
  {
    title: "Banking system migration",
    body: "Took over an undocumented Python, NestJS and Next.js platform and stabilised its core services in 4 weeks.",
  },
  {
    title: "Monolith to microservices",
    body: "Moved a PHP backend to Node.js services, tripling concurrent users and cutting API response times by 60%.",
  },
  {
    title: "Real-time analytics pipeline",
    body: "Elasticsearch and RabbitMQ pipeline with 3x faster queries and automated monitoring.",
  },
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
  "Unity",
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
