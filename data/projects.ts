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
    name: "sushant-ipte.github.io",
    url: "https://github.com/sushant-ipte/sushant-ipte.github.io",
    description:
      "This site. A static Next.js export styled with Tailwind, tested and deployed to GitHub Pages by GitHub Actions.",
    tags: ["Next.js", "Tailwind"],
  },
];
