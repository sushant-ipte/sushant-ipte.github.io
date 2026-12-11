/**
 * Full-bleed tilted band of scrolling words. Each row is rendered twice so the
 * loop is seamless; the copy is hidden from screen readers, and the band pauses
 * on hover and stays still for reduced motion.
 */
export function Marquee({ rows }: { rows: string[][] }) {
  return (
    <div className="mx-[calc(50%-55vw)] -rotate-2 overflow-hidden border-y border-rule bg-accent py-1 text-on-accent">
      {rows.map((words, r) => (
        <div key={r} className="marquee overflow-hidden py-3">
          <div className={`marquee-track ${r % 2 ? "reverse" : ""}`}>
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                aria-hidden={copy === 1 ? true : undefined}
                aria-label={copy === 0 ? (r === 0 ? "Technologies" : "Focus areas") : undefined}
                className="flex shrink-0 items-center"
              >
                {words.map((w) => (
                  <li
                    key={w}
                    className={`flex items-center gap-8 pr-8 whitespace-nowrap ${
                      r % 2 ? "font-mono text-sm tracking-[0.18em] uppercase" : "font-serif text-3xl sm:text-4xl"
                    }`}
                  >
                    {w}
                    <span aria-hidden="true" className="text-base opacity-60">
                      ✦
                    </span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
