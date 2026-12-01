import { NavLink } from "react-router-dom";
import { ArrowLeft, X } from "lucide-react";
import Logo from "../common/Logo.jsx";
import { navGroups } from "../../utils/navigation.js";

const itemClass = ({ isActive }) =>
  `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
    isActive ? "bg-brand/10 text-brand" : "text-ink-soft hover:bg-surface-2 hover:text-ink"
  }`;

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {/* Dark overlay behind the drawer (mobile and tablet only) */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        aria-label="Dashboard sidebar"
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-line bg-surface transition-transform duration-300 lg:w-64 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-4">
          <Logo to="/dashboard" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar menu"
            className="grid h-9 w-9 place-items-center rounded-lg text-ink-soft transition hover:bg-surface-2 hover:text-ink lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5" aria-label="Dashboard">
          {navGroups.map((group) => (
            <div key={group.title}>
              <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-ink-soft/70">
                {group.title}
              </p>
              <ul className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.to}>
                      <NavLink to={item.to} end={item.end} onClick={onClose} className={itemClass}>
                        <Icon className="h-[18px] w-[18px] shrink-0" />
                        {item.label}
                      </NavLink>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="shrink-0 space-y-3 border-t border-line p-4">
          <div className="rounded-xl bg-surface-2 p-3 text-xs leading-relaxed text-ink-soft">
            <span className="font-semibold text-ink">Preview mode.</span> Login and your profile
            arrive in Phase 3.
          </div>
          <NavLink to="/" className="btn btn-outline w-full">
            <ArrowLeft className="h-4 w-4" />
            Back to website
          </NavLink>
        </div>
      </aside>
    </>
  );
}