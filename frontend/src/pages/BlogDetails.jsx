import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import LoadingSpinner from "../components/LoadingSpinner";
import Alert from "../components/Alert";

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    api
      .get(`/blogs/${id}`)
      .then((res) => {
        if (!ignore) setBlog(res.data.blog);
      })
      .catch((err) => {
        if (!ignore) setError(err.response?.data?.message || "This blog could not be loaded.");
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [id]);

  const isOwner = blog && user && blog.author?._id === user._id;

  const handleDelete = async () => {
    setDeleting(true);
    setError("");
    try {
      // Frontend hides this control for non-owners, but the backend is the
      // one that actually enforces ownership on this request.
      await api.delete(`/blogs/${id}`);
      navigate("/my-blogs");
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete this blog.");
      setDeleting(false);
      setConfirmingDelete(false);
    }
  };

  if (loading) return <LoadingSpinner label="Loading blog" />;

  if (error && !blog) {
    return (
      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-16">
        <Alert type="error">{error}</Alert>
        <Link to="/" className="btn-secondary mt-6 inline-flex">
          Back to blogs
        </Link>
      </div>
    );
  }

  if (!blog) return null;

  return (
    <article className="max-w-3xl mx-auto px-5 sm:px-8 py-14">
      <Link to="/" className="text-xs uppercase tracking-wider text-ink-soft hover:text-moss">
        ← Back to blogs
      </Link>

      <div className="h-1 w-12 bg-ochre mt-6 mb-5 rounded-full" />

      <h1 className="font-display text-4xl font-semibold text-ink leading-tight">
        {blog.title}
      </h1>

      <div className="mt-4 flex items-center justify-between flex-wrap gap-3 text-sm text-ink-soft border-b border-line pb-6">
        <div>
          <span className="font-medium text-ink">{blog.author?.name}</span>
          <span className="mx-2">·</span>
          <time dateTime={blog.createdAt}>Published {formatDate(blog.createdAt)}</time>
          {blog.updatedAt !== blog.createdAt && (
            <span className="ml-2 text-xs text-ink-soft/70">
              (updated {formatDate(blog.updatedAt)})
            </span>
          )}
        </div>

        {isOwner && (
          <div className="flex items-center gap-2">
            <Link to={`/blogs/${blog._id}/edit`} className="btn-secondary !py-1.5 !px-3 text-xs">
              Edit
            </Link>
            {!confirmingDelete ? (
              <button
                onClick={() => setConfirmingDelete(true)}
                className="btn-danger !py-1.5 !px-3 text-xs"
              >
                Delete
              </button>
            ) : (
              <span className="flex items-center gap-2">
                <span className="text-xs text-ink-soft">Delete this blog?</span>
                <button
                  onClick={handleDelete}
                  disabled={deleting}
                  className="btn-danger !py-1.5 !px-3 text-xs"
                >
                  {deleting ? "Deleting…" : "Confirm"}
                </button>
                <button
                  onClick={() => setConfirmingDelete(false)}
                  className="btn-secondary !py-1.5 !px-3 text-xs"
                >
                  Cancel
                </button>
              </span>
            )}
          </div>
        )}
      </div>

      {error && (
        <div className="mt-6">
          <Alert type="error">{error}</Alert>
        </div>
      )}

      <div className="mt-8 text-ink leading-relaxed whitespace-pre-wrap font-body">
        {blog.content}
      </div>
    </article>
  );
}
