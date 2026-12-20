import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute({ role }) {
  let user = null;
  try {
    user = JSON.parse(atob(localStorage.getItem("token").split(".")[1]));
  } catch {
    user = null;
  }

  if (!user?.role || user.exp < Date.now() / 1000) {
    localStorage.removeItem("token");
    return <Navigate to="/login" replace />;
  }

  if (role && user.role !== role) {
    return <Navigate to={user.role === "admin" ? "/" : "/profile"} replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;