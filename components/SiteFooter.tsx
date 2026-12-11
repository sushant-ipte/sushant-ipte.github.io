import { contact, site } from "@/data/profile";

/** Contact block shown at the end of every page, then the baseline row. */
export function SiteFooter() {
  return (
    <footer id="contact" aria-labelledby="contact-heading" className="mt-24 border-t border-rule bg-paper-raised/70 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <p className="flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-muted uppercase">
          <span aria-hidden="true" className="inline-block h-px w-10 bg-accent" />
          Get in touch
        </p>
        <h2 id="contact-heading" className="mt-6 max-w-3xl font-serif text-[clamp(2rem,5vw,3.5rem)] leading-[1.05] font-medium tracking-tight">
          {contact.lead}
        </h2>
        <p className="mt-8">
          <a
            href={`mailto:${contact.email}`}
            className="group inline-flex items-baseline gap-3 font-serif text-[clamp(1.35rem,4.5vw,2.5rem)] break-all text-accent sm:break-normal"
          >
            <span className="link">{contact.email}</span>
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
          </a>
        </p>
        <ul className="mt-12 flex flex-wrap gap-x-10 gap-y-4 font-mono text-sm">
          <li>
            <span className="mr-3 text-xs tracking-[0.18em] text-muted uppercase">GitHub</span>
            <a href={contact.github.url} className="link" rel="me">
              {contact.github.label}
            </a>
          </li>
          <li>
            <span className="mr-3 text-xs tracking-[0.18em] text-muted uppercase">LinkedIn</span>
            <a href={contact.linkedin.url} className="link" rel="me">
              {contact.linkedin.label}
            </a>
          </li>
        </ul>
      </div>
      <div className="border-t border-rule">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 font-mono text-xs text-muted sm:flex-row sm:justify-between sm:px-8">
          <p>
            © {new Date().getFullYear()} {site.name} · Mumbai
          </p>
          <p>
            <a href="/colophon" className="link">
              How this site is built
            </a>{" "}
            ·{" "}
            <a href="https://github.com/sushant-ipte/sushant-ipte.github.io" className="link">
              Source
            </a>{" "}
            · MIT
          </p>
        </div>
      </div>
    </footer>
  );
}
