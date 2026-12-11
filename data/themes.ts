/**
 * Visual styles offered by the style picker. Each id has a matching
 * [data-theme="<id>"] token block in app/globals.css. "system" means no
 * attribute: Paper or Ink, following the OS colour scheme.
 */
export const themes = [
  { id: "system", label: "System", hint: "Paper or Ink, following your OS" },
  { id: "paper", label: "Paper", hint: "Light, editorial" },
  { id: "ink", label: "Ink", hint: "Dark, editorial" },
  { id: "glass", label: "Glass", hint: "Frosted panels over colour" },
  { id: "terminal", label: "Terminal", hint: "Phosphor green, all mono" },
  { id: "blueprint", label: "Blueprint", hint: "Drafting grid, cyan ink" },
  { id: "brutalist", label: "Brutalist", hint: "Hard edges, loud type" },
  { id: "neon", label: "Neon", hint: "Synthwave glow" },
] as const;

export type ThemeId = (typeof themes)[number]["id"];

/** Ids that are written to data-theme (everything except "system"). */
export const themeIds = themes.map((t) => t.id).filter((id) => id !== "system");
