function formatCLP(value) {
  return `$${value.toLocaleString("es-CL")}`;
}

export default function Cart({ items, onClose, onIncrease, onDecrease, onRemove, onCheckout }) {
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <>
      <div className="offcanvas-backdrop show" onClick={onClose} />
      <aside className="offcanvas offcanvas-end show cart-offcanvas" style={{ visibility: "visible" }}>
        <div className="offcanvas-header">
          <div>
            <h2 className="h4 mb-0">Tu carrito</h2>
            <small className="text-secondary">Revisa tus productos antes de registrar el pedido.</small>
          </div>
          <button className="btn-close" onClick={onClose} aria-label="Cerrar carrito" />
        </div>

        <div className="offcanvas-body d-flex flex-column">
          {items.length === 0 ? (
            <div className="text-center mt-5">
              <div className="display-5">🛒</div>
              <p className="text-secondary mt-3">Tu carrito esta vacio.</p>
              <button className="btn btn-outline-primary" onClick={onClose}>Seguir comprando</button>
            </div>
          ) : (
            <>
              {items.map((item) => (
                <div className="border-bottom pb-3 mb-3" key={item.id}>
                  <div className="d-flex justify-content-between gap-2">
                    <strong>{item.name}</strong>
                    <button className="btn btn-sm btn-link text-danger p-0" onClick={() => onRemove(item.id)}>
                      Eliminar
                    </button>
                  </div>
                  <div className="small text-secondary">{formatCLP(item.price)} c/u</div>
                  <div className="d-flex align-items-center gap-2 mt-2">
                    <button
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() => onDecrease(item.id)}
                      aria-label={`Disminuir ${item.name}`}
                    >
                      −
                    </button>
                    <span className="fw-semibold">{item.qty}</span>
                    <button
                      className="btn btn-sm btn-outline-secondary"
                      disabled={item.stock != null && item.qty >= Number(item.stock)}
                      onClick={() => onIncrease(item.id)}
                      aria-label={`Aumentar ${item.name}`}
                    >
                      +
                    </button>
                    <strong className="ms-auto">{formatCLP(item.price * item.qty)}</strong>
                  </div>
                </div>
              ))}

              <div className="mt-auto border-top pt-3">
                <div className="d-flex justify-content-between fs-5">
                  <strong>Total</strong>
                  <strong>{formatCLP(total)}</strong>
                </div>
                <small className="text-secondary d-block mt-1">Despacho se coordina al finalizar la compra.</small>
                <button className="btn btn-primary btn-lg w-100 mt-3" onClick={onCheckout}>Registrar pedido</button>
                <button className="btn btn-outline-secondary w-100 mt-2" onClick={onClose}>Seguir comprando</button>
              </div>
            </>
          )}
        </div>
      </aside>
    </>
  );
}
