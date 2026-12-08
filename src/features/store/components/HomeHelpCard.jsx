import { Link } from "react-router-dom";
import Icon from "../../../shared/components/Icon.jsx";

export default function HomeHelpCard() {
  return (
    <section
      className="section home-help-section"
      aria-labelledby="home-help-title"
    >
      <div className="container">
        <div className="home-help-card">
          <div className="home-help-copy">
            <span className="home-help-icon" aria-hidden="true">
              <Icon name="info" size={22} />
            </span>
            <div>
              <span className="section-eyebrow">Ayuda</span>
              <h2 id="home-help-title" className="home-help-title">
                ¿Tienes dudas?
              </h2>
              <p>
                Revisa las preguntas frecuentes o contáctanos si necesitas
                orientación antes de comprar.
              </p>
            </div>
          </div>
          <div className="home-help-actions">
            <Link className="btn btn-outline-primary" to="/faq">
              Preguntas frecuentes
            </Link>
            <Link className="btn btn-primary" to="/contacto">
              Contáctanos
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
