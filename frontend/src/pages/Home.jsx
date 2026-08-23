import { useEffect, useState } from "react";
import api from "../api/axios";
import BlogCard from "../components/BlogCard";
import LoadingSpinner from "../components/LoadingSpinner";
import Alert from "../components/Alert";

export default function Home() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    setLoading(true);
    api
      .get("/blogs")
      .then((res) => {
        if (!ignore) setBlogs(res.data.blogs);
      })
      .catch((err) => {
        if (!ignore) {
          setError(err.response?.data?.message || "Could not load blogs. Please try again.");
        }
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
      <div className="mb-10 max-w-xl">
        <p className="eyebrow mb-2">Reading room</p>
        <h1 className="font-display text-4xl font-semibold text-ink leading-tight">
          Field notes &amp; essays, from everyone here.
        </h1>
        <p className="mt-3 text-ink-soft">
          Browse what other writers have published. Log in to write your own.
        </p>
      </div>

      {loading && <LoadingSpinner label="Loading blogs" />}

      {!loading && error && <Alert type="error">{error}</Alert>}

      {!loading && !error && blogs.length === 0 && (
        <div className="card p-10 text-center">
          <p className="font-display text-xl text-ink mb-2">Nothing published yet</p>
          <p className="text-ink-soft text-sm">Be the first to write something here.</p>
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
