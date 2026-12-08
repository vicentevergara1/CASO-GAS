export default function HowToOrderVideo() {
  return (
    <section className="py-5 bg-light border-top border-bottom" aria-labelledby="video-title">
      <div className="container">
        <div className="row align-items-center g-4">
          <div className="col-12 col-lg-5">
            <h2 id="video-title" className="h3 fw-bold mt-2">Cómo registrar un pedido</h2>
            <p className="text-secondary mb-0">El video muestra cómo elegir productos y completar tu pedido. Después puedes revisar el despacho en Mis pedidos. El pago es en efectivo al recibirlo.</p>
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
