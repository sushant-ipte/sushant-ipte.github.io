import { ProjectCard } from "@/components/ProjectCard";
import { Section } from "@/components/Section";
import { contact, focusAreas, intro, org, selectedWork, site, tech } from "@/data/profile";
import { projects } from "@/data/projects";

const nav = [
  { href: "#open-source", label: "Open source" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
];

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <header className="flex items-center justify-between gap-4 py-6">
          <a href="#top" className="font-mono text-sm font-medium tracking-tight">
            sushant<span className="text-accent">.</span>ipte
          </a>
          <nav aria-label="Primary">
            <ul className="flex gap-4 font-mono text-xs text-muted sm:gap-6 sm:text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="hover:text-ink">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </header>

        <main id="main" tabIndex={-1} className="focus:outline-none">
          {/* Hero */}
          <section id="top" aria-labelledby="hero-heading" className="pt-12 pb-16 md:pt-24 md:pb-28">
            <p className="flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-muted uppercase sm:text-sm">
              <span aria-hidden="true" className="inline-block h-px w-10 bg-accent" />
              {site.role} · Mumbai
            </p>
            <h1
              id="hero-heading"
              className="mt-6 font-serif text-[clamp(3rem,11vw,7.5rem)] leading-[0.95] font-medium tracking-[-0.03em]"
            >
              Sushant <span className="italic">Ipte</span>
            </h1>
            <div className="mt-10 max-w-2xl space-y-5 text-lg leading-relaxed sm:text-xl">
              {intro.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </section>

          <Section id="open-source" index="01" title="Open source">
            <p className="max-w-2xl text-lg leading-relaxed">
              I maintain{" "}
              <a href={org.url} className="link font-medium">
                {org.name}
              </a>
              , {org.blurb}.
            </p>
            <ul className="mt-10 grid gap-6 lg:grid-cols-2">
              {projects.map((project) => (
                <li key={project.url}>
                  <ProjectCard project={project} />
                </li>
              ))}
            </ul>
            <p className="mt-8 text-muted">Issues, ideas and pull requests are welcome.</p>
          </Section>

          <Section id="focus" index="02" title="What I work on">
            <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {focusAreas.map((area) => (
                <div key={area.title} className="border-l-2 border-rule pl-5">
                  <dt className="font-mono text-sm font-medium">{area.title}</dt>
                  <dd className="mt-2 leading-relaxed text-muted">{area.body}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id="work" index="03" title="Selected work">
            <ol className="divide-y divide-rule border-y border-rule">
              {selectedWork.map((item, i) => (
                <li key={item.title} className="grid gap-2 py-7 sm:grid-cols-[3rem_1fr] sm:gap-6">
                  <span aria-hidden="true" className="font-mono text-sm text-accent sm:pt-1.5">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl leading-snug font-medium">{item.title}</h3>
                    <p className="mt-2 max-w-2xl leading-relaxed text-muted">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="tech" index="04" title="Tech">
            <ul className="flex flex-wrap gap-x-3 gap-y-3" aria-label="Technologies">
              {tech.map((name) => (
                <li key={name} className="border border-rule bg-paper-raised px-3 py-1.5 font-mono text-sm">
                  {name}
                </li>
              ))}
            </ul>
          </Section>

          <Section id="contact" index="05" title="Get in touch">
            <p className="max-w-2xl text-lg leading-relaxed">{contact.lead}</p>
            <p className="mt-8">
              <a
                href={`mailto:${contact.email}`}
                className="link font-serif text-[clamp(1.5rem,5.5vw,3rem)] leading-tight break-all sm:break-normal"
              >
                {contact.email}
              </a>
            </p>
            <dl className="mt-10 grid gap-6 font-mono text-sm sm:grid-cols-3">
              <div>
                <dt className="text-xs tracking-[0.18em] text-muted uppercase">LinkedIn</dt>
                <dd className="mt-1">
                  <a href={contact.linkedin.url} className="link" rel="me">
                    {contact.linkedin.label}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs tracking-[0.18em] text-muted uppercase">GitHub</dt>
                <dd className="mt-1">
                  <a href={contact.github.url} className="link" rel="me">
                    {contact.github.label}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs tracking-[0.18em] text-muted uppercase">Email</dt>
                <dd className="mt-1">
                  <a href={`mailto:${contact.email}`} className="link break-all">
                    {contact.email}
                  </a>
                </dd>
              </div>
            </dl>
          </Section>
        </main>

        <footer className="flex flex-col gap-2 border-t border-rule py-8 font-mono text-xs text-muted sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <p>
            <a href="https://github.com/sushant-ipte/sushant-ipte.github.io" className="link">
              Source on GitHub
            </a>{" "}
            · MIT licensed
          </p>
        </footer>
      </div>
    </>
  );
}
