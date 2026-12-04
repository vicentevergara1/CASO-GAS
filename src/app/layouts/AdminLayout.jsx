import { Link, NavLink, Outlet } from "react-router-dom";

const LINKS = [
  ["Panel", "/admin", true],
  ["Productos", "/admin/productos", false],
  ["Usuarios", "/admin/usuarios", false],
  ["Pedidos", "/admin/pedidos", false],
];

export default function AdminLayout() {
  return (
    <div className="admin-shell">
      <header className="admin-topbar">
        <div className="container admin-topbar-inner">
          <Link className="admin-brand" to="/admin">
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
            {LINKS.map(([label, to, end]) => (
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

          <Link className="btn btn-outline-secondary" to="/">
            Volver a la tienda
          </Link>
        </div>
      </header>

      <main id="contenido-principal" className="admin-main" tabIndex={-1}>
        <Outlet />
      </main>
    </div>
  );
}
