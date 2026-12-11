type SectionProps = {
  id: string;
  index: string;
  title: string;
  children: React.ReactNode;
};

/** A numbered page section: label column on the left, content on the right. */
export function Section({ id, index, title, children }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="scroll-mt-8 border-t border-rule py-14 md:grid md:grid-cols-12 md:gap-x-10 md:py-20"
    >
      <div className="mb-8 md:col-span-4 md:mb-0 lg:col-span-3">
        <p className="font-mono text-xs tracking-[0.18em] text-accent" aria-hidden="true">
          {index}
        </p>
        <h2
          id={headingId}
          className="mt-2 font-serif text-3xl leading-tight font-medium tracking-tight md:sticky md:top-8"
        >
          {title}
        </h2>
      </div>
      <div className="md:col-span-8 lg:col-span-9">{children}</div>
    </section>
  );
}
