import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { homeForRole } from "../ProtectedRoute.jsx";
import { useAuth } from "../../features/auth/context/AuthContext.jsx";

const LINKS = [
  { label: "Despachos", to: "/admin/despachos", roles: ["ADMIN", "OPERADORA"] },
  { label: "Mis entregas", to: "/admin/repartos", roles: ["REPARTIDOR"] },
  { label: "Productos", to: "/admin/catalogo", roles: ["VENDEDOR"] },
  { label: "Panel", to: "/admin", end: true, roles: ["ADMIN"] },
  { label: "Productos", to: "/admin/productos", end: false, roles: ["ADMIN"] },
  { label: "Usuarios", to: "/admin/usuarios", end: false, roles: ["ADMIN"] },
  { label: "Mensajes", to: "/admin/mensajes", end: false, roles: ["ADMIN"] },
  {
    label: "Pedidos",
    to: "/admin/pedidos",
    end: false,
    roles: ["ADMIN", "VENDEDOR"],
  },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const adminHome = homeForRole(user?.role);
  const links = LINKS.filter((link) => link.roles.includes(user?.role));

  const handleLogout = async () => {
    try {
      await logout();
    } catch {
      // AuthProvider ya limpió el estado local.
    } finally {
      navigate("/");
    }
  };

  return (
    <div className="admin-shell">
      <a className="skip-link" href="#contenido-principal">
        Saltar al contenido principal
      </a>
      <header className="admin-topbar">
        <div className="container admin-topbar-inner">
          <Link className="admin-brand" to={adminHome}>
            <img
              src={`${import.meta.env.BASE_URL}assets/images/logo.png`}
              alt=""
              width="44"
              height="44"
            />
            <span>
              <strong>Gas El Volcán</strong>
              <small>Administración</small>
            </span>
          </Link>
          <nav className="admin-nav" aria-label="Secciones de administración">
            {links.map(({ label, to, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `btn btn-sm ${isActive ? "btn-primary" : "btn-outline-secondary"}`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="d-flex align-items-center gap-2">
            {user && (
              <span className="admin-user-name">
                {user.firstName ?? user.name}
              </span>
            )}
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              onClick={handleLogout}
            >
              Salir
            </button>
            {user?.role === "ADMIN" && (
              <Link className="btn btn-sm btn-outline-secondary" to="/">
                Volver a la tienda
              </Link>
            )}
          </div>
        </div>
      </header>
      <main id="contenido-principal" className="admin-main" tabIndex={-1}>
        <Outlet />
      </main>
    </div>
  );
}
