import { Link } from "react-router-dom";

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function excerpt(content, length = 160) {
  if (content.length <= length) return content;
  return content.slice(0, length).trim() + "…";
}

// A single blog entry in the listing grid. Purely presentational —
// ownership-based edit/delete controls live on the details page, not here.
export default function BlogCard({ blog }) {
  return (
    <Link
      to={`/blogs/${blog._id}`}
      className="card group flex flex-col p-5 hover:border-moss/50 transition-colors"
    >
      <div className="h-1 w-10 bg-ochre mb-4 rounded-full" />
      <h3 className="font-display text-lg font-semibold text-ink leading-snug group-hover:text-moss transition-colors">
        {blog.title}
      </h3>
      <p className="mt-2 text-sm text-ink-soft leading-relaxed flex-1">
        {excerpt(blog.content)}
      </p>
      <div className="mt-4 pt-3 border-t border-line flex items-center justify-between text-xs text-ink-soft">
        <span className="font-medium text-ink">{blog.author?.name || "Unknown"}</span>
        <time dateTime={blog.createdAt}>{formatDate(blog.createdAt)}</time>
      </div>
    </Link>
  );
}
