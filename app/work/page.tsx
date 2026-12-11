import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { selectedWork } from "@/data/profile";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected client and product work by Sushant Ipte: platforms, migrations and data pipelines.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageIntro eyebrow="Work" title={<>Selected work</>}>
        <p>
          A few projects from the last seven years. Client names stay private; the results are what I can share.
        </p>
      </PageIntro>

      <ol className="border-t border-rule">
        {selectedWork.map((item, i) => (
          <li key={item.title} className="reveal border-b border-rule">
            <article
              aria-labelledby={`work-${i}`}
              className="grid gap-8 py-12 md:grid-cols-12 md:gap-10 md:py-16"
            >
              <div className="md:col-span-4">
                <p className="font-mono text-xs tracking-[0.18em] text-accent" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p className="mt-4 font-serif text-[clamp(3.5rem,9vw,6rem)] leading-none tracking-tight text-accent">
                  {item.metric}
                </p>
                <p className="mt-3 font-mono text-sm text-muted">{item.metricLabel}</p>
              </div>
              <div className="md:col-span-8 md:pt-8">
                <h2 id={`work-${i}`} className="font-serif text-3xl leading-tight font-medium sm:text-4xl">
                  {item.title}
                </h2>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{item.body}</p>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Stack">
                  {item.stack.map((t) => (
                    <li key={t} className="chip px-3 py-1 font-mono text-xs">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </>
  );
}
