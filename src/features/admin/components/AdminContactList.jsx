import Icon from "../../../shared/components/Icon.jsx";

function formatDate(value) {
  if (!value) return "Sin fecha";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Sin fecha"
    : date.toLocaleString("es-CL");
}

export default function AdminContactList({
  data,
  loading,
  error,
  onRetry,
  onPageChange,
}) {
  const { content, page, totalPages, totalElements } = data;

  if (loading) {
    return (
      <div className="admin-empty" role="status">
        <span className="spinner-border text-primary" aria-hidden="true" />
        <p className="mb-0 mt-2">Cargando mensajes...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        <p className="mb-2">{error}</p>
        <button
          type="button"
          className="btn btn-sm btn-outline-danger"
          onClick={onRetry}
        >
          Reintentar
        </button>
      </div>
    );
  }

  if (content.length === 0) {
    return (
      <div className="admin-empty">
        <Icon name="mail" size={26} />
        <p className="mb-0">No hay mensajes de contacto.</p>
      </div>
    );
  }

  return (
    <>
      <div className="admin-table-wrap">
        <table className="table admin-table align-middle mb-0">
          <caption className="visually-hidden">
            Mensajes enviados desde el formulario público de contacto
          </caption>
          <thead>
            <tr>
              <th scope="col">Fecha</th>
              <th scope="col">Nombre</th>
              <th scope="col">Correo</th>
              <th scope="col">Mensaje</th>
              <th scope="col">Estado</th>
            </tr>
          </thead>
          <tbody>
            {content.map((message) => (
              <tr key={message.id}>
                <td data-label="Fecha">{formatDate(message.createdAt)}</td>
                <td data-label="Nombre">{message.name}</td>
                <td data-label="Correo">{message.email}</td>
                <td data-label="Mensaje">
                  <p className="admin-contact-comment">{message.comment}</p>
                </td>
                <td data-label="Estado">
                  <span className="badge text-bg-info">{message.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="admin-pagination">
          <p>
            {totalElements} mensaje{totalElements === 1 ? "" : "s"} · página{" "}
            {page + 1} de {totalPages}
          </p>
          <div className="d-flex gap-2">
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              disabled={page === 0}
              onClick={() => onPageChange(page - 1)}
            >
              Anterior
            </button>
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              disabled={page + 1 >= totalPages}
              onClick={() => onPageChange(page + 1)}
            >
              Siguiente
            </button>
          </div>
        </div>
      )}
    </>
  );
}
