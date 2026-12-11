"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemePicker } from "./ThemePicker";

const nav = [
  { href: "/work", label: "Work" },
  { href: "/open-source", label: "Open source" },
  { href: "/about", label: "About" },
  { href: "/colophon", label: "Colophon" },
];

export function SiteHeader() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-rule/60 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="font-mono text-sm font-medium tracking-tight">
          sushant<span className="text-accent">.</span>ipte
        </Link>
        <div className="flex items-center gap-3 sm:gap-6">
          <nav aria-label="Primary">
            <ul className="flex gap-3 font-mono text-xs sm:gap-6 sm:text-sm">
              {nav.map((item) => {
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <li key={item.href} className={item.href === "/colophon" ? "hidden md:block" : undefined}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative py-1 transition-colors hover:text-ink ${
                        active
                          ? "text-ink after:absolute after:inset-x-0 after:-bottom-px after:h-px after:bg-accent"
                          : "text-muted"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <ThemePicker />
        </div>
      </div>
    </header>
  );
}
