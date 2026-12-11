import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { Section } from "@/components/Section";
import { themes } from "@/data/themes";

export const metadata: Metadata = {
  title: "Colophon",
  description: "How this site is built: a static Next.js export with one design-token layer behind eight visual styles.",
  alternates: { canonical: "/colophon" },
};

const decisions = [
  {
    title: "Static, and fast by default",
    body: "Every page is pre-rendered to plain HTML by a Next.js static export and served from GitHub Pages. There is no server to keep alive and nothing to fetch at runtime.",
  },
  {
    title: "One token layer, eight styles",
    body: "Colours, fonts, corner radius, card surfaces and backgrounds are CSS custom properties. Each style is one block of tokens, so switching restyles every page without a single component knowing which style is active.",
  },
  {
    title: "No flash, no mismatch",
    body: "A tiny inline script applies your saved style before first paint. The picker reads the active style with useSyncExternalStore, so server and client markup always agree.",
  },
  {
    title: "JavaScript only where it earns its place",
    body: "The style picker, the hero canvas and the active nav link are the only client components. Scroll reveals use CSS scroll-driven animations, and the picker menu uses the native popover API.",
  },
  {
    title: "Accessible in every style",
    body: "Text contrast is checked against WCAG AA for every style by a unit test that reads the real stylesheet. Motion stops under prefers-reduced-motion, focus rings are always visible, and the hero canvas is hidden from assistive tech.",
  },
  {
    title: "Checked on every push",
    body: "GitHub Actions runs ESLint, TypeScript, the unit tests and a production build before each deploy. A failing check never reaches the live site.",
  },
];

const stack = ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "next/font", "GitHub Actions", "GitHub Pages"];

export default function ColophonPage() {
  return (
    <>
      <PageIntro eyebrow="Colophon" title={<>How this site is built</>}>
        <p>
          A portfolio should show the work, so here is the work behind this one. The{" "}
          <a href="https://github.com/sushant-ipte/sushant-ipte.github.io" className="link text-ink">
            source is on GitHub
          </a>{" "}
          under the MIT licence.
        </p>
      </PageIntro>

      <Section id="decisions" index="01" title="Decisions">
        <ol className="grid gap-4 md:grid-cols-2">
          {decisions.map((d, i) => (
            <li key={d.title} className="reveal surface p-6 sm:p-8">
              <p aria-hidden="true" className="font-mono text-xs text-accent">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 font-serif text-2xl leading-snug">{d.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{d.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="styles" index="02" title="Styles">
        <p className="max-w-2xl text-lg leading-relaxed">
          Try them from the palette button in the header. Your choice is remembered on this device.
        </p>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {themes
            .filter((t) => t.id !== "system")
            .map((t) => (
              <li
                key={t.id}
                data-theme={t.id}
                className="reveal surface flex aspect-[4/3] flex-col justify-between p-4 text-ink"
                style={{ background: "var(--paper)", backgroundImage: "var(--bg-image)", backgroundSize: "var(--bg-size, auto)" }}
              >
                <span className="font-serif text-3xl leading-none">Aa</span>
                <span>
                  <span className="block text-sm font-medium">{t.label}</span>
                  <span className="block text-xs text-muted">{t.hint}</span>
                  <span aria-hidden="true" className="mt-2 block h-1 w-10 bg-accent" />
                </span>
              </li>
            ))}
        </ul>
      </Section>

      <Section id="stack" index="03" title="Stack">
        <ul className="flex flex-wrap gap-3" aria-label="Stack">
          {stack.map((s) => (
            <li key={s} className="chip px-4 py-2 font-mono text-sm">
              {s}
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
