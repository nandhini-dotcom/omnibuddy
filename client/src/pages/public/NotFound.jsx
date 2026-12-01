import { Link } from "react-router-dom";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <section className="container-page grid min-h-[60vh] place-items-center py-16">
      <div className="text-center">
        <p className="gradient-text text-7xl font-extrabold sm:text-8xl">404</p>
        <h2 className="mt-4 text-2xl font-bold text-ink">Page not found</h2>
        <p className="mt-2 text-ink-soft">
          The page you are looking for does not exist or has moved.
        </p>
        <Link to="/" className="btn btn-primary mt-6">
          <Home className="h-4 w-4" />
          Go to home
        </Link>
      </div>
    </section>
  );
}