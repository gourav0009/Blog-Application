import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 py-28 text-center">
      <p className="eyebrow mb-4">404</p>
      <h1 className="font-display text-4xl font-semibold text-ink mb-3">
        This page has been misfiled.
      </h1>
      <p className="text-ink-soft mb-8 max-w-md mx-auto">
        We couldn't find what you were looking for. It may have been moved, deleted, or never
        existed.
      </p>
      <Link to="/" className="btn-primary">
        Back to the blogs
      </Link>
    </div>
  );
}
