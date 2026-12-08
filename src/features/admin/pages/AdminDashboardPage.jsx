import { Link } from "react-router-dom";

const CARDS = [
  [
    "Productos",
    "/admin/productos",
    "Crear, editar y eliminar productos del catálogo.",
  ],
  [
    "Usuarios",
    "/admin/usuarios",
    "Revisar y administrar las cuentas registradas.",
  ],
  [
    "Mensajes",
    "/admin/mensajes",
    "Revisar las consultas enviadas desde el formulario público.",
  ],
  ["Pedidos", "/admin/pedidos", "Consultar pedidos y actualizar su estado."],
];

export default function AdminDashboardPage() {
  return (
    <div className="container">
      <div className="admin-page-heading">
        <div>
          <span className="section-eyebrow">Panel</span>
          <h1>Administración</h1>
          <p>Gestiona el catálogo y revisa la operación de la tienda.</p>
        </div>
      </div>

      <div className="row g-4">
        {CARDS.map(([title, to, description]) => (
          <div className="col-12 col-md-6 col-xl-4" key={to}>
            <div className="card admin-card h-100">
              <div className="card-body d-flex flex-column">
                <h2 className="h5">{title}</h2>
                <p className="text-secondary flex-grow-1">{description}</p>
                <Link className="btn btn-outline-primary" to={to}>
                  Abrir {title.toLowerCase()}
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="alert alert-info mt-4" role="note">
        La autenticación y la protección por roles ya están activas. La gestión
        real de usuarios y pedidos se conectará en fases posteriores.
      </div>
    </div>
  );
}
