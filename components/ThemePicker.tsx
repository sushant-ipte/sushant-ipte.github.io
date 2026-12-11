"use client";

import { useSyncExternalStore } from "react";
import { themes, type ThemeId } from "@/data/themes";

const root = () => document.documentElement;

function subscribe(onChange: () => void) {
  const mo = new MutationObserver(onChange);
  mo.observe(root(), { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}

const read = (): ThemeId => (root().dataset.theme as ThemeId | undefined) ?? "system";

function apply(id: ThemeId) {
  if (id === "system") delete root().dataset.theme;
  else root().dataset.theme = id;
  try {
    if (id === "system") localStorage.removeItem("theme");
    else localStorage.setItem("theme", id);
  } catch {
    // Storage blocked (private mode): the choice lasts for this page only.
  }
}

/**
 * Style picker. Uses the native popover API, so Esc and click-outside close it
 * without extra code. Each swatch sets data-theme on itself, so it previews the
 * real tokens of that style rather than a hard-coded colour list.
 */
export function ThemePicker() {
  const current = useSyncExternalStore(subscribe, read, () => "system" as ThemeId);
  const label = themes.find((t) => t.id === current)?.label ?? "System";

  return (
    <div className="relative">
      <button
        type="button"
        popoverTarget="theme-menu"
        aria-label={`Change style, current: ${label}`}
        className="chip flex h-9 items-center gap-2 px-3 font-mono text-xs text-muted transition-colors hover:text-ink"
      >
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.6-.9 1.3-1.8-.4-1.1.3-2.2 1.5-2.2H17a4 4 0 0 0 4-4c0-5.5-4-10-9-10Z" />
          <circle cx="7.5" cy="11" r="1.2" fill="currentColor" />
          <circle cx="10.5" cy="7" r="1.2" fill="currentColor" />
          <circle cx="15" cy="7.5" r="1.2" fill="currentColor" />
        </svg>
        <span className="hidden sm:inline">{label}</span>
      </button>

      <div
        id="theme-menu"
        popover="auto"
        className="theme-menu surface p-2 text-ink"
        style={{ background: "var(--paper-raised)" }}
      >
        <p className="px-3 pt-2 pb-3 font-mono text-[0.7rem] tracking-[0.18em] text-muted uppercase">Style</p>
        <ul className="grid grid-cols-2 gap-1.5">
          {themes.map((t) => {
            const active = t.id === current;
            return (
              <li key={t.id}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => apply(t.id)}
                  className={`flex w-full flex-col gap-2 rounded-[var(--radius)] border p-2 text-left transition-colors ${
                    active ? "border-accent" : "border-transparent hover:border-rule"
                  }`}
                >
                  {/* Live preview: this box carries the style's own tokens. */}
                  <span
                    aria-hidden="true"
                    className="flex h-14 w-full overflow-hidden rounded-[calc(var(--radius)*0.6)] border border-rule"
                  >
                    {(t.id === "system" ? (["paper", "ink"] as const) : [t.id]).map((id) => (
                      <span
                        key={id}
                        data-theme={id}
                        className="flex flex-1 items-end justify-between p-2"
                        style={{ background: "var(--paper)", backgroundImage: "var(--bg-image)", backgroundSize: "var(--bg-size, auto)" }}
                      >
                        <span className="font-serif text-lg leading-none text-ink">Aa</span>
                        <span className="flex gap-1">
                          <span className="swatch-dot size-3" style={{ background: "var(--ink)" }} />
                          <span className="swatch-dot size-3" style={{ background: "var(--accent)" }} />
                        </span>
                      </span>
                    ))}
                  </span>
                  <span className="px-1">
                    <span className="block text-sm font-medium">{t.label}</span>
                    <span className="block text-xs leading-snug text-muted">{t.hint}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
