import { Moon, Sun } from "lucide-react";
import useTheme from "../../hooks/useTheme.js";

export default function ThemeToggle({ className = "" }) {
  const { isDark, toggleTheme } = useTheme();
  const label = isDark ? "Switch to light theme" : "Switch to dark theme";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={`grid h-10 w-10 place-items-center rounded-xl border border-line bg-surface text-ink-soft transition hover:bg-surface-2 hover:text-ink ${className}`}
    >
      {isDark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
    </button>
  );
}