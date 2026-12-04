import { Link } from "react-router-dom";

export default function InfoPage({
  eyebrow = "Información",
  title,
  lead,
  children,
}) {
  return (
    <section className="section">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-8">
            <span className="section-eyebrow">{eyebrow}</span>
            <h1 className="section-title">{title}</h1>
            <p className="section-lead">{lead}</p>
            <div className="card admin-card">
              <div className="card-body">
                {children ?? (
                  <p className="mb-0 text-secondary">
                    Esta sección se completará en una próxima fase del proyecto.
                  </p>
                )}
              </div>
            </div>
            <Link className="btn btn-outline-primary mt-3" to="/">
              Volver al inicio
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
