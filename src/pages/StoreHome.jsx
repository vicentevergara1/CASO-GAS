import Login from "../components/Login.jsx";
import HowToOrderVideo from "../components/HowToOrderVideo.jsx";

export default function StoreHome({ products, catalog, user, handleLogout }) {
  return (
      <main id="inicio" className="store-main" style={{ paddingTop: 84 }}>
        <section className="hero-section">
          <div className="hero-orb hero-orb-one" aria-hidden="true" />
          <div className="hero-orb hero-orb-two" aria-hidden="true" />
          <div className="container hero-container">
            <div className="row align-items-center g-3 g-md-5">
              <div className="col-lg-6 hero-copy">
                <h1>Gas a domicilio <span>en Chillán</span></h1>
                <p className="hero-description">Cilindros, reguladores y accesorios. Haz tu pedido por la web y paga al recibirlo.</p>
                <div className="hero-actions">
                  <a className="btn btn-primary btn-lg hero-primary-button" href="#productos">Ver catálogo <span aria-hidden="true">→</span></a>
                  <a className="hero-text-link" href="#servicios">Compra y despacho</a>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="hero-visual" aria-label="Cilindro de gas para el hogar">
                  <div className="hero-visual-ring" aria-hidden="true" />
                  <div className="hero-visual-glow" aria-hidden="true" />
                  <img className="hero-cylinder" src={`${import.meta.env.BASE_URL}assets/images/15kg.png`} alt="Cilindro de gas de 15 kilogramos" />
                </div>
              </div>
            </div>
            {products.length > 0 && <p className="hero-bottom-line">{products.length} productos en catálogo</p>}
          </div>
        </section>
        {catalog}
        <section id="servicios" className="services-section">
          <div className="container">
            <div className="section-heading text-center mx-auto">
              <h2>Compra y despacho</h2>
            </div>
            <div className="row g-4 mt-2">
              {[
                ["Datos de entrega", "Revisa las cantidades del carrito y completa tu dirección, comuna y teléfono."],
                ["Seguimiento", "En Mis pedidos puedes ver el estado de la entrega y la última ubicación compartida por el repartidor."],
                ["Pago contra entrega", "Paga en efectivo cuando recibas el pedido."],
              ].map(([title, text]) => (
                <div className="col-12 col-md-4" key={title}>
                  <article className="service-card h-100">
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>
        <HowToOrderVideo />
        <section id="nosotros" className="about-section">
          <div className="container">
            <div className="row align-items-center g-3 g-md-5">
              <div className="col-lg-6">
                <div className="about-image-wrap">
                  <img src={`${import.meta.env.BASE_URL}assets/images/chillan.jpg`} alt="Paisaje cordillerano de la Región de Ñuble" />
                </div>
              </div>
              <div className="col-lg-6 about-copy">
                <h2>Sobre Gas El Volcán</h2>
                <p>Somos una distribuidora de gas en Chillán. Vendemos cilindros de distintos tamaños, reguladores y accesorios para casas y negocios.</p>
                <a className="about-link" href="#productos">Conocer el catálogo <span aria-hidden="true">→</span></a>
              </div>
            </div>
          </div>
        </section>
        <section id="faq" className="faq-section">
          <div className="container">
            <div className="section-heading text-center mx-auto">
              <h2>Preguntas frecuentes</h2>
            </div>
            <div className="faq-list mx-auto mt-4">
              <details className="faq-item" open>
                <summary>¿Qué productos puedo encontrar?</summary>
                <p>Cilindros de distintos formatos, mangueras, reguladores y accesorios para instalaciones de gas.</p>
              </details>
              <details className="faq-item">
                <summary>¿Cómo puedo realizar un pedido?</summary>
                <p>Agrega los productos al carrito y completa los datos de entrega para registrar el pedido.</p>
              </details>
              <details className="faq-item">
                <summary>¿Necesito una cuenta para comprar?</summary>
                <p>Sí. Con una cuenta puedes comprar y revisar tus pedidos desde la misma tienda.</p>
              </details>
            </div>
          </div>
        </section>
        <Login user={user} onLogout={handleLogout} />
        <footer id="contacto" className="store-footer">
          <div className="container">
            <div className="footer-main">
              <div className="footer-brand">
                <img src={`${import.meta.env.BASE_URL}assets/images/logo.png`} alt="" />
                <div><strong>GAS EL VOLCÁN</strong><span>Chillán, Región de Ñuble</span></div>
              </div>
              <a className="btn btn-light footer-button" href="#productos">Ver productos <span aria-hidden="true">→</span></a>
            </div>
            <div className="footer-bottom"><span>© {new Date().getFullYear()} Gas El Volcán</span><a href="#inicio">Volver arriba ↑</a></div>
          </div>
        </footer>
      </main>
  );
}
