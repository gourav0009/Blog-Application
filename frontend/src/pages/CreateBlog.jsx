import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import Alert from "../components/Alert";

export default function CreateBlog() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", content: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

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
      const res = await api.post("/blogs", form);
      navigate(`/blogs/${res.data.blog._id}`);
    } catch (err) {
      setServerError(err.response?.data?.message || "Could not publish this blog.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-5 sm:px-8 py-14">
      <p className="eyebrow mb-2">New entry</p>
      <h1 className="font-display text-3xl font-semibold text-ink mb-8">Write a blog</h1>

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
            placeholder="Give your entry a title"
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
            placeholder="Write your entry here…"
            value={form.content}
            onChange={handleChange}
          />
          {errors.content && <p className="mt-1 text-xs text-brick">{errors.content}</p>}
        </div>

        <div className="flex items-center gap-3">
          <button type="submit" className="btn-primary" disabled={submitting}>
            {submitting ? "Publishing…" : "Publish blog"}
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
