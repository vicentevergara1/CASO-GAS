export default function HowToOrderVideo() {
  return (
    <section className="py-5 bg-light border-top border-bottom" aria-labelledby="video-title">
      <div className="container">
        <div className="row align-items-center g-4">
          <div className="col-12 col-lg-5">
            <span className="text-primary fw-semibold small">GUÍA DE LA TIENDA</span>
            <h2 id="video-title" className="h3 fw-bold mt-2">Cómo registrar un pedido</h2>
            <p className="text-secondary mb-0">En este video explicamos cómo revisar el catálogo, agregar productos al carrito y registrar una solicitud. El pago real y el seguimiento del reparto todavía no están habilitados.</p>
          </div>
          <div className="col-12 col-lg-7">
            <video className="w-100 rounded-4 shadow-sm" controls preload="metadata" playsInline aria-label="Video informativo: pasos para registrar un pedido">
              <source src={`${import.meta.env.BASE_URL}assets/video/guia-pedido.mp4`} type="video/mp4" />
              Tu navegador no admite reproducción de video.
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}
