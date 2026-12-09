/* eslint-disable react-refresh/only-export-components */
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../features/auth/context/AuthContext.jsx";

function CheckingSession() {
  return (
    <div className="container py-5 text-center" role="status">
      <span className="spinner-border text-primary" aria-hidden="true" />
      <p className="mt-3 mb-0">Comprobando sesión...</p>
    </div>
  );
}

function safeInternalPath(value, fallback) {
  return typeof value === "string" &&
    value.startsWith("/") &&
    !value.startsWith("//")
    ? value
    : fallback;
}

export function homeForRole(role) {
  if (role === "ADMIN") return "/admin";
  if (role === "VENDEDOR") return "/admin/pedidos";
  if (role === "OPERADORA") return "/admin/despachos";
  if (role === "REPARTIDOR") return "/admin/repartos";
  return "/";
}

export function resolveRedirect(state, role) {
  return safeInternalPath(state?.from?.pathname, homeForRole(role));
}

export default function ProtectedRoute({ roles, children }) {
  const { status, user } = useAuth();
  const location = useLocation();

  if (status === "checking") return <CheckingSession />;

  if (status !== "authenticated" || !user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/403" replace />;
  }

  return children;
}

export function AnonymousRoute({ children }) {
  const { status, user } = useAuth();
  const location = useLocation();

  if (status === "checking") return <CheckingSession />;
  if (status === "authenticated" && user) {
    return <Navigate to={resolveRedirect(location.state, user.role)} replace />;
  }

  return children;
}
