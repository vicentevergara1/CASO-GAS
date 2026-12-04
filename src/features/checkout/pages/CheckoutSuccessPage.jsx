import { Link } from "react-router-dom";

export default function CheckoutSuccessPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="empty-state">
          <span className="empty-state-icon" aria-hidden="true">
            ✓
          </span>
          <h1>Compra registrada</h1>
          <p>El flujo de pago simulado terminó correctamente.</p>
          <Link className="btn btn-primary" to="/productos">
            Volver al catálogo
          </Link>
        </div>
      </div>
    </section>
  );
}
