import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { homeForRole } from "../../../app/ProtectedRoute.jsx";
import Icon from "../../../shared/components/Icon.jsx";

const LINKS = [
  ["Productos", "/productos"],
  ["Servicios", "/#servicios"],
  ["Nosotros", "/nosotros"],
  ["Preguntas frecuentes", "/faq"],
  ["Contacto", "/contacto"],
];

export default function StoreNavbar({
  cartCount = 0,
  onCartOpen,
  onSearch,
  user,
  onLogout,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") closeMenu();
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <nav className="navbar app-navbar" aria-label="Navegación principal">
      <div className="container app-navbar-inner">
        <Link className="navbar-brand app-brand" to="/" onClick={closeMenu}>
          <img
            src={`${import.meta.env.BASE_URL}assets/images/logo.png`}
            alt=""
            width="46"
            height="46"
          />
          <span className="app-brand-text">
            <strong>Gas El Volcán</strong>
            <small>Distribuidora de gas</small>
          </span>
        </Link>

        <button
          type="button"
          className="navbar-toggler app-menu-toggle"
          aria-label={
            menuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"
          }
          aria-expanded={menuOpen}
          aria-controls="store-navigation"
          data-dialog-return-focus
          onClick={() => setMenuOpen((current) => !current)}
        >
          <Icon name={menuOpen ? "close" : "menu"} size={22} />
        </button>

        <div
          id="store-navigation"
          className={`navbar-collapse app-navbar-collapse ${menuOpen ? "show" : ""}`}
        >
          <ul className="navbar-nav app-nav-links">
            {LINKS.map(([label, to]) => (
              <li className="nav-item" key={to}>
                <Link className="nav-link" to={to} onClick={closeMenu}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="app-nav-actions">
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() => {
                closeMenu();
                onSearch?.();
              }}
            >
              <Icon name="search" />
              <span>Buscar</span>
            </button>
            {user ? (
              <>
                {user.role !== "CLIENTE" && (
                  <Link
                    className="btn btn-outline-secondary"
                    to={homeForRole(user.role)}
                    onClick={closeMenu}
                  >
                    <Icon name="settings" />
                    <span>Administración</span>
                  </Link>
                )}
                {["ADMIN", "CLIENTE"].includes(user.role) && (
                  <Link
                    className="btn btn-outline-secondary"
                    to="/orders/mine"
                    onClick={closeMenu}
                  >
                    <Icon name="package" />
                    <span>Mis pedidos</span>
                  </Link>
                )}
                <span className="app-user-name">
                  {user.firstName ?? user.name}
                </span>
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() => {
                    closeMenu();
                    onLogout?.();
                  }}
                >
                  <Icon name="close" />
                  <span>Salir</span>
                </button>
              </>
            ) : (
              <Link
                className="btn btn-outline-secondary"
                to="/login"
                onClick={closeMenu}
              >
                <Icon name="user" />
                <span>Mi cuenta</span>
              </Link>
            )}
            <button
              type="button"
              className="btn btn-primary app-cart-button"
              onClick={() => {
                closeMenu();
                onCartOpen?.();
              }}
              aria-label={`Abrir carrito, ${cartCount} ${cartCount === 1 ? "producto" : "productos"}`}
            >
              <Icon name="cart" />
              <span>Carrito</span>
              {cartCount > 0 && (
                <span className="app-cart-count">{cartCount}</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
