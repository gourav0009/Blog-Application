import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const linkClass = ({ isActive }) =>
    `text-sm transition-colors ${
      isActive ? "text-moss font-semibold" : "text-ink-soft hover:text-ink"
    }`;

  return (
    <header className="border-b border-line bg-paper/95 backdrop-blur sticky top-0 z-40">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-baseline gap-2">
            <span className="font-display text-xl font-semibold text-ink tracking-tight">
              The Marginal
            </span>
            <span className="hidden sm:inline text-[11px] uppercase tracking-[0.14em] text-ink-soft">
              field notes &amp; essays
            </span>
          </Link>

          <nav className="flex items-center gap-6">
            <NavLink to="/" end className={linkClass}>
              Blogs
            </NavLink>
            {isAuthenticated && (
              <NavLink to="/my-blogs" className={linkClass}>
                My blogs
              </NavLink>
            )}
            {isAuthenticated && (
              <NavLink to="/create" className={linkClass}>
                Write
              </NavLink>
            )}

            {isAuthenticated ? (
              <div className="flex items-center gap-4 pl-4 border-l border-line">
                <NavLink to="/profile" className={linkClass}>
                  {user?.name?.split(" ")[0] || "Profile"}
                </NavLink>
                <button onClick={handleLogout} className="btn-secondary !py-1.5 !px-3 text-xs">
                  Log out
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3 pl-4 border-l border-line">
                <Link to="/login" className={linkClass({ isActive: false })}>
                  Log in
                </Link>
                <Link to="/register" className="btn-primary !py-1.5 !px-3 text-xs">
                  Register
                </Link>
              </div>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
