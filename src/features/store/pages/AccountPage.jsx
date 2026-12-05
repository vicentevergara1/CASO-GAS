import { Navigate, useLocation, useNavigate } from "react-router-dom";
import LoginSection from "../../auth/LoginSection.jsx";
import { useAuth } from "../../auth/context/AuthContext.jsx";
import { resolveRedirect } from "../../../app/ProtectedRoute.jsx";

export default function AccountPage({ mode = "login" }) {
  const { status, user, login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  if (status === "checking") {
    return (
      <div className="container py-5 text-center" role="status">
        <span className="spinner-border text-primary" aria-hidden="true" />
        <p className="mt-3 mb-0">Comprobando sesión...</p>
      </div>
    );
  }

  if (status === "authenticated" && user) {
    return <Navigate to={resolveRedirect(location.state, user.role)} replace />;
  }

  const goAfterAuth = (session) => {
    navigate(resolveRedirect(location.state, session.user.role), {
      replace: true,
    });
  };

  const handleLogin = async (credentials) => {
    const session = await login(credentials);
    goAfterAuth(session);
    return session;
  };

  const handleRegister = async (payload) => {
    const session = await register(payload);
    goAfterAuth(session);
    return session;
  };

  return (
    <LoginSection
      key={mode}
      initialMode={mode}
      onLogin={handleLogin}
      onRegister={handleRegister}
    />
  );
}
