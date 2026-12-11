import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { Section } from "@/components/Section";
import { facts, focusAreas, intro, tech } from "@/data/profile";

export const metadata: Metadata = {
  title: "About",
  description: "About Sushant Ipte, a full-stack engineer from Mumbai: what he works on and the tools he uses.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="About" title={<>Software that lasts</>}>
        <p>{intro[0]}</p>
      </PageIntro>

      <blockquote className="border-l-2 border-accent pl-6 font-serif text-[clamp(1.5rem,3.5vw,2.25rem)] leading-snug italic md:ml-[25%]">
        {intro[1]}
      </blockquote>

      <div className="mt-20">
        <Section id="focus" index="01" title="What I work on">
          <dl className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {focusAreas.map((area, i) => (
              <div key={area.title} className="reveal">
                <dt className="flex items-baseline gap-3">
                  <span aria-hidden="true" className="font-mono text-xs text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-serif text-2xl font-medium">{area.title}</span>
                </dt>
                <dd className="mt-2 pl-7 leading-relaxed text-muted">{area.body}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="tech" index="02" title="Tools">
          <ul className="flex flex-wrap gap-3" aria-label="Technologies">
            {tech.map((name) => (
              <li key={name} className="chip px-4 py-2 font-mono text-sm">
                {name}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="facts" index="03" title="Quick facts">
          <dl className="divide-y divide-rule border-y border-rule">
            {facts.map((f) => (
              <div key={f.term} className="grid gap-1 py-5 sm:grid-cols-[12rem_1fr]">
                <dt className="font-mono text-xs tracking-[0.18em] text-muted uppercase sm:pt-1.5">{f.term}</dt>
                <dd className="font-serif text-xl">{f.detail}</dd>
              </div>
            ))}
          </dl>
        </Section>
      </div>
    </>
  );
}
