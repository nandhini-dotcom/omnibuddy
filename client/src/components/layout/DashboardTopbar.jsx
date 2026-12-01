import { useLocation } from "react-router-dom";
import { Menu } from "lucide-react";
import ThemeToggle from "../common/ThemeToggle.jsx";
import { flatNavItems } from "../../utils/navigation.js";

export default function DashboardTopbar({ onMenuClick }) {
  const { pathname } = useLocation();
  const current = flatNavItems.find((item) => item.to === pathname);
  const title = current ? current.label : "Dashboard";

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-line bg-page/80 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open sidebar menu"
          className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-surface text-ink-soft transition hover:bg-surface-2 hover:text-ink lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
        <h1 className="text-lg font-semibold text-ink">{title}</h1>
      </div>

      <div className="flex items-center gap-2">
        <span className="badge hidden sm:inline-flex">Preview mode</span>
        <ThemeToggle />
      </div>
    </header>
  );
}