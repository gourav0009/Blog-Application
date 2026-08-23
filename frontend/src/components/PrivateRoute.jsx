import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import LoadingSpinner from "./LoadingSpinner";

// Wraps any route that requires a logged-in user. If auth state is still
// being resolved (checking localStorage token against the backend), we
// show a spinner instead of flashing a redirect. Once resolved, unauthenticated
// users are sent to /login and asked to come back to where they were headed.
export default function PrivateRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) return <LoadingSpinner label="Checking your session" />;

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}
