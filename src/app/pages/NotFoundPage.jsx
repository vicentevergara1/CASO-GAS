import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="empty-state">
          <span className="empty-state-icon" aria-hidden="true">
            404
          </span>
          <h1>Página no encontrada</h1>
          <p>La dirección que abriste no existe o cambió de lugar.</p>
          <Link className="btn btn-primary" to="/">
            Volver al inicio
          </Link>
        </div>
      </div>
    </section>
  );
}
