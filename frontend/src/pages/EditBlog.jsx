import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import LoadingSpinner from "../components/LoadingSpinner";
import Alert from "../components/Alert";

export default function EditBlog() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ title: "", content: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [notOwner, setNotOwner] = useState(false);

  useEffect(() => {
    let ignore = false;
    api
      .get(`/blogs/${id}`)
      .then((res) => {
        if (ignore) return;
        const blog = res.data.blog;
        // Frontend-side convenience check only — hides the form for a
        // non-owner. The backend independently re-verifies ownership when
        // the PUT request is actually sent, so this is not a security boundary.
        if (blog.author?._id !== user?._id) {
          setNotOwner(true);
          return;
        }
        setForm({ title: blog.title, content: blog.content });
      })
      .catch((err) => {
        if (!ignore) setServerError(err.response?.data?.message || "Could not load this blog.");
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [id, user]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const next = {};
    if (form.title.trim().length < 3) next.title = "Title must be at least 3 characters.";
    if (form.content.trim().length < 10) next.content = "Content must be at least 10 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    if (!validate()) return;

    setSubmitting(true);
    try {
      await api.put(`/blogs/${id}`, form);
      navigate(`/blogs/${id}`);
    } catch (err) {
      setServerError(err.response?.data?.message || "Could not save your changes.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner label="Loading blog" />;

  if (notOwner) {
    return (
      <div className="max-w-2xl mx-auto px-5 sm:px-8 py-16">
        <Alert type="error">You can only edit blogs that you wrote.</Alert>
        <Link to={`/blogs/${id}`} className="btn-secondary mt-6 inline-flex">
          View this blog instead
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-5 sm:px-8 py-14">
      <p className="eyebrow mb-2">Editing</p>
      <h1 className="font-display text-3xl font-semibold text-ink mb-8">Edit your blog</h1>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <Alert type="error" onDismiss={() => setServerError("")}>
          {serverError}
        </Alert>

        <div>
          <label className="label" htmlFor="title">
            Title
          </label>
          <input
            id="title"
            name="title"
            className="input"
            value={form.title}
            onChange={handleChange}
          />
          {errors.title && <p className="mt-1 text-xs text-brick">{errors.title}</p>}
        </div>

        <div>
          <label className="label" htmlFor="content">
            Content
          </label>
          <textarea
            id="content"
            name="content"
            rows={14}
            className="input resize-y font-body leading-relaxed"
            value={form.content}
            onChange={handleChange}
          />
          {errors.content && <p className="mt-1 text-xs text-brick">{errors.content}</p>}
        </div>

        <div className="flex items-center gap-3">
          <button type="submit" className="btn-primary" disabled={submitting}>
            {submitting ? "Saving…" : "Save changes"}
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => navigate(-1)}
            disabled={submitting}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
