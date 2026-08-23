import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import BlogCard from "../components/BlogCard";
import LoadingSpinner from "../components/LoadingSpinner";
import Alert from "../components/Alert";

export default function MyBlogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    api
      .get("/blogs/mine")
      .then((res) => {
        if (!ignore) setBlogs(res.data.blogs);
      })
      .catch((err) => {
        if (!ignore) setError(err.response?.data?.message || "Could not load your blogs.");
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 py-14">
      <div className="flex items-end justify-between gap-4 mb-10 flex-wrap">
        <div>
          <p className="eyebrow mb-2">Your archive</p>
          <h1 className="font-display text-4xl font-semibold text-ink">My blogs</h1>
        </div>
        <Link to="/create" className="btn-primary">
          Write a new blog
        </Link>
      </div>

      {loading && <LoadingSpinner label="Loading your blogs" />}
      {!loading && error && <Alert type="error">{error}</Alert>}

      {!loading && !error && blogs.length === 0 && (
        <div className="card p-10 text-center">
          <p className="font-display text-xl text-ink mb-2">You haven't written anything yet</p>
          <p className="text-ink-soft text-sm mb-6">Your published entries will appear here.</p>
          <Link to="/create" className="btn-primary inline-flex">
            Write your first blog
          </Link>
        </div>
      )}

      {!loading && !error && blogs.length > 0 && (
        <div className="grid sm:grid-cols-2 gap-5">
          {blogs.map((blog) => (
            <BlogCard key={blog._id} blog={blog} />
          ))}
        </div>
      )}
    </div>
  );
}
