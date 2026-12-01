import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";

export default function Logo({ to = "/", className = "" }) {
  return (
    <Link
      to={to}
      aria-label="OmniBuddy AI home"
      className={`inline-flex items-center gap-2.5 ${className}`}
    >
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-linear-to-br from-indigo-500 via-purple-500 to-fuchsia-500 shadow-lg shadow-indigo-500/30">
        <Sparkles className="h-5 w-5 text-white" />
      </span>
      <span className="text-lg font-bold tracking-tight text-ink">
        Omni<span className="gradient-text">Buddy</span>
      </span>
    </Link>
  );
}