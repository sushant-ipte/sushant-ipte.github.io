/** Opening block for inner pages: eyebrow, large heading and a lede. */
export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section aria-labelledby="page-heading" className="rise pt-16 pb-14 md:pt-24 md:pb-20">
      <p className="flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-muted uppercase sm:text-sm">
        <span aria-hidden="true" className="inline-block h-px w-10 bg-accent" />
        {eyebrow}
      </p>
      <h1
        id="page-heading"
        className="mt-6 font-serif text-[clamp(2.75rem,8vw,5.5rem)] leading-[0.98] font-medium tracking-[-0.03em]"
      >
        {title}
      </h1>
      {children && <div className="mt-8 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{children}</div>}
    </section>
  );
}
