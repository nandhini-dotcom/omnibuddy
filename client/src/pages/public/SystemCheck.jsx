import { useEffect, useState } from "react";
import {
  CheckCircle2,
  XCircle,
  Loader2,
  RefreshCw,
  Monitor,
  Server,
  Sparkles,
} from "lucide-react";
import { getHealth } from "../../services/healthService.js";

function StatusRow({ icon: Icon, label, status, detail }) {
  const styles = {
    loading: "text-amber-300",
    success: "text-emerald-400",
    error: "text-rose-400",
  };

  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-white/10 p-2.5">
          <Icon className="h-5 w-5 text-indigo-200" />
        </div>
        <div>
          <p className="font-medium text-white">{label}</p>
          <p className="text-sm text-slate-400">{detail}</p>
        </div>
      </div>
      <div className={styles[status]}>
        {status === "loading" && <Loader2 className="h-6 w-6 animate-spin" />}
        {status === "success" && <CheckCircle2 className="h-6 w-6" />}
        {status === "error" && <XCircle className="h-6 w-6" />}
      </div>
    </div>
  );
}

export default function SystemCheck() {
  const [state, setState] = useState({ status: "loading", data: null, error: "" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;

    getHealth()
      .then((data) => {
        if (!cancelled) setState({ status: "success", data, error: "" });
      })
      .catch((err) => {
        if (!cancelled) {
          setState({
            status: "error",
            data: null,
            error:
              err.response?.data?.message ||
              "Cannot reach the backend. Is the server running on port 5000?",
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [attempt]);

  const recheck = () => {
    setState({ status: "loading", data: null, error: "" });
    setAttempt((n) => n + 1);
  };

  const { status, data, error } = state;

  const backendDetail =
    status === "loading"
      ? "Checking connection..."
      : status === "success"
      ? `${data.service} • ${data.environment} • uptime ${data.uptimeSeconds}s`
      : error;

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950 px-4 py-10">
      <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur sm:p-8">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-2xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 p-3">
            <Sparkles className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">OmniBuddy AI</h1>
            <p className="text-sm text-slate-400">Phase 1 • System check</p>
          </div>
        </div>

        <div className="space-y-3">
          <StatusRow
            icon={Monitor}
            label="Frontend (React + Vite)"
            status="success"
            detail="Running on port 5173"
          />
          <StatusRow
            icon={Server}
            label="Backend (Express API)"
            status={status}
            detail={backendDetail}
          />
        </div>

        <button
          onClick={recheck}
          disabled={status === "loading"}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-500 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <RefreshCw className={`h-4 w-4 ${status === "loading" ? "animate-spin" : ""}`} />
          Check again
        </button>

        {status === "success" && (
          <p className="mt-4 text-center text-sm text-emerald-400">
            Both servers are connected. Phase 1 is working.
          </p>
        )}
      </div>
    </main>
  );
}