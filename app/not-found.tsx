import Link from "next/link";

export default function NotFound() {
  return (
    <section className="rise py-24 md:py-36">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-4 font-serif text-[clamp(2.75rem,8vw,5.5rem)] leading-none font-medium tracking-tight">
        Nothing here.
      </h1>
      <p className="mt-6 max-w-xl text-lg text-muted">The page you were looking for has moved or never existed.</p>
      <p className="mt-10 font-mono text-sm">
        <Link href="/" className="link">
          ← Back home
        </Link>
      </p>
    </section>
  );
}
