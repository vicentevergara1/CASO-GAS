export default function AdminOrdersPage() {
  return (
    <div className="container">
      <div className="admin-page-heading">
        <div>
          <span className="section-eyebrow">Pedidos</span>
          <h1>Administración de pedidos</h1>
          <p>
            La consulta y actualización de estados llegará con la integración de
            pedidos.
          </p>
        </div>
      </div>
      <div className="alert alert-info" role="note">
        Pendiente: listar pedidos, ver su detalle y cambiar el estado.
      </div>
    </div>
  );
}
