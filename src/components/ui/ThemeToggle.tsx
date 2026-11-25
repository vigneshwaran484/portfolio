import { useEffect, useState } from "react";

type Theme = "dark" | "light" | "hacker" | "neon";

const themes: Theme[] = ["dark", "light", "hacker", "neon"];

const current = (): Theme => {
  const t = document.documentElement.getAttribute("data-theme") as Theme;
  return themes.includes(t) ? t : "dark";
};

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(() => (typeof document === "undefined" ? "dark" : current()));

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* storage blocked */
    }
  }, [theme]);

  const currentIndex = themes.indexOf(theme);
  const nextTheme = themes[(currentIndex + 1) % themes.length];

  return (
    <button type="button" className="icon-btn font-mono text-xs uppercase" onClick={() => setTheme(nextTheme)} aria-label={`Switch to ${nextTheme} theme`} title={`Current: ${theme}. Switch to ${nextTheme}`}>
      {theme}
    </button>
  );
}
