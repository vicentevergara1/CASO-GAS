import { useEffect, useState } from "react";
import { listUsers } from "../../../services/users.service.js";

const ROLE_LABELS = {
  ADMIN: "Administrador",
  VENDEDOR: "Vendedor",
  CLIENTE: "Cliente",
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [requestKey, setRequestKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    listUsers({ signal: controller.signal })
      .then((data) => {
        if (active) setUsers(data);
      })
      .catch((reason) => {
        if (!active || reason?.code === "ABORTED") return;
        setError(reason?.message || "No se pudieron cargar los usuarios.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [requestKey]);

  const retry = () => {
    setLoading(true);
    setError("");
    setRequestKey((key) => key + 1);
  };

  return (
    <div className="container">
      <div className="admin-page-heading">
        <div>
          <span className="section-eyebrow">Usuarios</span>
          <h1>Administración de usuarios</h1>
          <p>
            Consulta las cuentas registradas. La creación y edición se
            habilitarán cuando el backend exponga el CRUD completo.
          </p>
        </div>
      </div>

      <div className="card admin-card">
        <div className="card-body">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
            <h2 className="h5 mb-0">Usuarios ({users.length})</h2>
            <span className="badge text-bg-secondary">Solo lectura</span>
          </div>

          {loading ? (
            <div className="admin-empty" role="status">
              <span
                className="spinner-border text-primary"
                aria-hidden="true"
              />
              <p className="mb-0 mt-2">Cargando usuarios...</p>
            </div>
          ) : error ? (
            <div className="alert alert-danger" role="alert">
              <p className="mb-2">{error}</p>
              <button
                type="button"
                className="btn btn-sm btn-outline-danger"
                onClick={retry}
              >
                Reintentar
              </button>
            </div>
          ) : users.length === 0 ? (
            <div className="admin-empty">
              <p className="mb-0">No hay usuarios registrados.</p>
            </div>
          ) : (
            <div className="admin-table-wrap">
              <table className="table admin-table align-middle mb-0">
                <caption className="visually-hidden">
                  Usuarios registrados y su rol
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Nombre</th>
                    <th scope="col">Correo</th>
                    <th scope="col">Rol</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td data-label="Nombre">{user.name}</td>
                      <td data-label="Correo">{user.email}</td>
                      <td data-label="Rol">
                        <span className="badge text-bg-light">
                          {ROLE_LABELS[user.role] ?? user.role}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
