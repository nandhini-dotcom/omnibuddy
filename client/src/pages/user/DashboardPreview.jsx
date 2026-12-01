import { Link } from "react-router-dom";
import { ArrowRight, Camera, Globe, Info, MessageCircle, Send } from "lucide-react";
import { flatNavItems } from "../../utils/navigation.js";

const quickPaths = [
  "/dashboard/chat",
  "/dashboard/documents",
  "/dashboard/translate",
  "/dashboard/reminders",
];
const quickActions = flatNavItems.filter((item) => quickPaths.includes(item.to));

const channels = [
  { icon: Globe, name: "Website", status: "You are here", active: true },
  { icon: Send, name: "Telegram", status: "Phase 7" },
  { icon: MessageCircle, name: "WhatsApp", status: "Phase 8" },
  { icon: Camera, name: "Instagram", status: "Phase 9" },
];

export default function DashboardPreview() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          Welcome to <span className="gradient-text">OmniBuddy</span>
        </h2>
        <p className="mt-1 text-ink-soft">Your assistant, your chats, all in one place.</p>
      </div>

      <div className="card flex items-start gap-3 p-4">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
        <p className="text-sm leading-relaxed text-ink-soft">
          <span className="font-semibold text-ink">Design preview.</span> This dashboard is open
          without login only so you can check the layout. Phase 3 adds login and protected
          routes.
        </p>
      </div>

      <section>
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-ink-soft">
          Quick actions
        </h3>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {quickActions.map(({ to, label, description, icon: Icon }) => (
            <Link key={to} to={to} className="card group p-5 transition hover:-translate-y-1">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-linear-to-br from-indigo-500 to-fuchsia-500 text-white">
                <Icon className="h-5 w-5" />
              </span>
              <h4 className="mt-4 font-semibold text-ink">{label}</h4>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">{description}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand">
                Open
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="card p-5 sm:p-6">
        <h3 className="font-semibold text-ink">Channels</h3>
        <p className="mt-1 text-sm text-ink-soft">
          Messaging platforms are connected in later phases. None are connected yet.
        </p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {channels.map(({ icon: Icon, name, status, active }) => (
            <li
              key={name}
              className="flex items-center justify-between gap-3 rounded-xl bg-surface-2 px-4 py-3"
            >
              <span className="flex items-center gap-3 text-sm font-medium text-ink">
                <Icon className="h-4 w-4 text-brand" />
                {name}
              </span>
              <span
                className={`text-xs font-semibold ${
                  active ? "text-emerald-500" : "text-ink-soft"
                }`}
              >
                {status}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}