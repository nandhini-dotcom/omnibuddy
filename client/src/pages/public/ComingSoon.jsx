import { Link } from "react-router-dom";
import { ArrowLeft, Hammer } from "lucide-react";

export default function ComingSoon({
  title,
  description,
  phase = "A later phase",
  backTo = "/",
  backLabel = "Back to home",
}) {
  return (
    <section className="container-page grid min-h-[60vh] place-items-center py-16">
      <div className="card w-full max-w-lg p-8 text-center sm:p-10">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand/10 text-brand">
          <Hammer className="h-7 w-7" />
        </span>
        <h2 className="mt-5 text-2xl font-bold text-ink">{title}</h2>
        {description && <p className="mt-2 leading-relaxed text-ink-soft">{description}</p>}
        <div className="mt-5">
          <span className="badge">Planned: {phase}</span>
        </div>
        <div className="mt-6">
          <Link to={backTo} className="btn btn-outline">
            <ArrowLeft className="h-4 w-4" />
            {backLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}