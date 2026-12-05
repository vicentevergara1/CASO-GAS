import { Link, useLocation } from "react-router-dom";

export default function CheckoutErrorPage() {
  const message = useLocation().state?.message;

  return (
    <section className="section">
      <div className="container">
        <div className="empty-state">
          <span className="empty-state-icon" aria-hidden="true">
            !
          </span>
          <h1>No se pudo completar la compra</h1>
          <p>{message || "Revisa tus datos e inténtalo nuevamente."}</p>
          <div className="d-flex flex-wrap justify-content-center gap-2">
            <Link className="btn btn-primary" to="/checkout">
              Reintentar
            </Link>
            <Link className="btn btn-outline-secondary" to="/productos">
              Volver al catálogo
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
