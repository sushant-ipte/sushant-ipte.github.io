/**
 * Open-source repositories shown in the "Open source" section.
 *
 * To add a project, append an object to this array. The test in
 * tests/projects.test.ts checks that every entry has a name, a
 * https://github.com/... url and a description.
 */
export type Project = {
  /** Repository name as shown on the card. */
  name: string;
  /** Public GitHub URL, must start with https://github.com/ */
  url: string;
  /** One or two plain sentences on what it does. */
  description: string;
  /** Optional short tags, e.g. language or standards covered. */
  tags?: string[];
};

export const projects: Project[] = [
  {
    name: "scorm-engine",
    url: "https://github.com/scormflow/scorm-engine",
    description:
      "Runs SCORM, xAPI and cmi5 content, with a built-in LRS (the store for learner activity), webhooks and AI analytics. Storage and auth are pluggable, the REST API works with any player, and it's typed end to end.",
    tags: ["TypeScript", "SCORM", "xAPI", "cmi5"],
  },
  {
    name: "scorm-engine-client",
    url: "https://github.com/scormflow/scorm-engine-client",
    description: "The TypeScript client SDK for scorm-engine.",
    tags: ["TypeScript", "SDK"],
  },
  {
    name: "claude-conductor",
    url: "https://github.com/sushant-ipte/claude-conductor",
    description:
      "A local orchestrator for headless Claude Code: a task queue and cron scheduler that resumes sessions, gates each project behind explicit grants and tool policies, and backs off when the machine is busy. HTTP API, web UI, one SQLite file.",
    tags: ["JavaScript", "CLI", "SQLite"],
  },
  {
    name: "gst-kit",
    url: "https://github.com/sushant-ipte/gst-kit",
    description:
      "Dependency-free TypeScript building blocks for Indian GST: GSTIN checksum validation, state codes, place of supply, and the CGST/SGST/IGST + cess split, with every amount in integer paise so no floating-point maths touches money.",
    tags: ["TypeScript", "GST", "Fintech"],
  },
  {
    name: "upi-kit",
    url: "https://github.com/sushant-ipte/upi-kit",
    description:
      "Build, validate and parse UPI payment deep links and render them as SVG QR codes. Every value is percent-encoded, so a name or note can't break the link or inject parameters.",
    tags: ["TypeScript", "UPI", "QR"],
  },
  {
    name: "razorpay-link-cli",
    url: "https://github.com/sushant-ipte/razorpay-link-cli",
    description:
      "A zero-dependency CLI for Razorpay: create payment links, optionally grossed up so you net the full amount after the gateway fee, and total captured payments since a date.",
    tags: ["JavaScript", "CLI", "Payments"],
  },
  {
    name: "sushant-ipte.github.io",
    url: "https://github.com/sushant-ipte/sushant-ipte.github.io",
    description:
      "This site. A static Next.js export styled with Tailwind, tested and deployed to GitHub Pages by GitHub Actions.",
    tags: ["Next.js", "Tailwind"],
  },
];
