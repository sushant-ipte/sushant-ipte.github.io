import Image from "next/image";
import Link from "next/link";
import { HeroCanvas } from "@/components/HeroCanvas";
import { Marquee } from "@/components/Marquee";
import { ProjectCard } from "@/components/ProjectCard";
import { Section } from "@/components/Section";
import { facts, focusAreas, intro, org, selectedWork, site, stats, tech } from "@/data/profile";
import { projects } from "@/data/projects";
import portrait from "@/public/portrait.webp";

export default function Home() {
  return (
    <>
      {/* Hero: full-bleed, fills the first screen. */}
      <section
        aria-labelledby="hero-heading"
        className="relative mx-[calc(50%-50vw)] flex min-h-[calc(100svh-4rem)] items-center overflow-hidden"
      >
        <HeroCanvas />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:gap-10">
          <div className="rise lg:col-span-7">
            <p className="flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-muted uppercase sm:text-sm">
              <span aria-hidden="true" className="inline-block h-px w-10 bg-accent" />
              {site.role} · Mumbai
            </p>
            <h1
              id="hero-heading"
              className="mt-6 font-serif text-[clamp(3.5rem,11vw,8.5rem)] leading-[0.9] tracking-[-0.04em]"
            >
              Sushant
              <br />
              <span className="text-accent italic">Ipte</span>
            </h1>
            <p className="mt-10 max-w-xl text-xl leading-relaxed sm:text-2xl sm:leading-snug">{intro[0]}</p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 font-mono text-sm">
              <Link
                href="/work"
                className="group inline-flex items-center gap-3 rounded-[var(--radius-pill)] bg-ink px-6 py-3 text-paper shadow-[var(--surface-shadow)] transition-colors hover:bg-accent hover:text-on-accent"
              >
                See selected work
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
              <a href="#contact" className="link">
                Get in touch
              </a>
            </div>
          </div>

          <figure className="rise-late relative mx-auto w-full max-w-[22rem] lg:col-span-5 lg:mr-0">
            <div className="portrait-arch relative aspect-[4/5] overflow-hidden">
              <Image
                src={portrait}
                alt="Sushant Ipte, smiling, in an orange hoodie"
                preload
                sizes="(min-width: 1024px) 352px, 80vw"
                className="absolute inset-x-0 bottom-0 h-[92%] w-full object-cover object-top"
              />
            </div>
            <figcaption className="mt-4 flex items-center justify-between font-mono text-xs text-muted">
              <span>Mumbai, IN · IST</span>
              <span className="flex items-center gap-2">
                <span aria-hidden="true" className="relative flex size-2">
                  <span className="pulse absolute inline-flex h-full w-full rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-accent" />
                </span>
                Open to work
              </span>
            </figcaption>
          </figure>
        </div>

        <a
          href="#numbers"
          aria-label="Scroll to content"
          className="absolute bottom-6 left-1/2 hidden h-10 w-6 -translate-x-1/2 justify-center rounded-full border border-muted pt-2 text-muted hover:border-accent md:flex"
        >
          <span aria-hidden="true" className="scroll-dot block size-1.5 rounded-full bg-current" />
        </a>
      </section>

      {/* Numbers */}
      <section id="numbers" aria-label="In numbers" className="reveal scroll-mt-20">
        <dl className="surface grid grid-cols-2 overflow-hidden lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`p-6 sm:p-8 ${i % 2 ? "border-l border-rule" : ""} ${i > 1 ? "border-t border-rule lg:border-t-0" : ""} ${
                i === 2 ? "lg:border-l" : ""
              }`}
            >
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="block font-serif text-[clamp(2.5rem,6vw,4.25rem)] leading-none tracking-tight">
                  {s.value}
                </span>
                <span className="mt-3 block max-w-[16rem] text-sm leading-snug text-muted">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="my-24 md:my-32">
        <Marquee rows={[tech, focusAreas.map((a) => a.title)]} />
      </div>

      <Section id="open-source" index="01" title="Open source">
        <p className="reveal max-w-2xl text-lg leading-relaxed">
          I maintain{" "}
          <a href={org.url} className="link font-medium">
            {org.name}
          </a>
          , {org.blurb}.
        </p>
        <div className="reveal mt-10">
          <ProjectCard project={projects[0]} featured />
        </div>
        <p className="mt-8 font-mono text-sm">
          <Link href="/open-source" className="link">
            All projects →
          </Link>
        </p>
      </Section>

      <Section id="work" index="02" title="Selected work">
        <ol className="border-t border-rule">
          {selectedWork.map((item) => (
            <li key={item.title} className="reveal border-b border-rule">
              <Link
                href="/work"
                className="group grid grid-cols-[1fr_auto] items-baseline gap-6 py-6 transition-[padding,color] hover:pl-3 hover:text-accent"
              >
                <span className="font-serif text-2xl leading-snug sm:text-3xl">{item.title}</span>
                <span className="text-right font-mono text-sm text-muted group-hover:text-accent">
                  <span className="font-serif text-2xl text-ink group-hover:text-accent">{item.metric}</span>
                  <span className="hidden sm:inline"> {item.metricLabel}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="glance" index="03" title="At a glance">
        <dl className="grid gap-4 sm:grid-cols-2">
          {facts.map((f) => (
            <div key={f.term} className="reveal surface p-6">
              <dt className="font-mono text-xs tracking-[0.18em] text-muted uppercase">{f.term}</dt>
              <dd className="mt-2 font-serif text-2xl leading-snug">{f.detail}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 font-mono text-sm">
          <Link href="/about" className="link">
            More about me →
          </Link>
        </p>
      </Section>
    </>
  );
}
