import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";
import LoadingSpinner from "../components/LoadingSpinner";

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function Profile() {
  const { user } = useAuth();
  const [blogCount, setBlogCount] = useState(null);

  useEffect(() => {
    let ignore = false;
    api
      .get("/blogs/mine")
      .then((res) => {
        if (!ignore) setBlogCount(res.data.blogs.length);
      })
      .catch(() => {
        if (!ignore) setBlogCount(null);
      });
    return () => {
      ignore = true;
    };
  }, []);

  if (!user) return <LoadingSpinner />;

  return (
    <div className="max-w-2xl mx-auto px-5 sm:px-8 py-14">
      <p className="eyebrow mb-2">Account</p>
      <h1 className="font-display text-3xl font-semibold text-ink mb-8">Your profile</h1>

      <div className="card p-6 divide-y divide-line">
        <div className="pb-4">
          <p className="label !mb-1">Name</p>
          <p className="text-ink text-lg">{user.name}</p>
        </div>
        <div className="py-4">
          <p className="label !mb-1">Email</p>
          <p className="text-ink text-lg">{user.email}</p>
        </div>
        <div className="py-4">
          <p className="label !mb-1">Member since</p>
          <p className="text-ink text-lg">{formatDate(user.createdAt)}</p>
        </div>
        <div className="pt-4">
          <p className="label !mb-1">Blogs published</p>
          <p className="text-ink text-lg">{blogCount === null ? "—" : blogCount}</p>
        </div>
      </div>
    </div>
  );
}
