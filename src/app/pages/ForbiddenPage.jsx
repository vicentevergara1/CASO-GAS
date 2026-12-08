import { Link } from "react-router-dom";

export default function ForbiddenPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="empty-state">
          <span className="empty-state-icon" aria-hidden="true">
            403
          </span>
          <h1>No tienes acceso a esta sección</h1>
          <p>Tu cuenta no tiene el rol necesario para ver este contenido.</p>
          <div className="d-flex flex-wrap justify-content-center gap-2">
            <Link className="btn btn-primary" to="/">
              Ir a la tienda
            </Link>
            <Link className="btn btn-outline-secondary" to="/login">
              Iniciar sesión
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
