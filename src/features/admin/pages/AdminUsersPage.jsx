export default function AdminUsersPage() {
  return (
    <div className="container">
      <div className="admin-page-heading">
        <div>
          <span className="section-eyebrow">Usuarios</span>
          <h1>Administración de usuarios</h1>
          <p>
            El CRUD de usuarios se conectará al contrato v2 en una fase
            posterior.
          </p>
        </div>
      </div>
      <div className="alert alert-info" role="note">
        Pendiente: listar, crear, editar y eliminar usuarios con roles
        Administrador, Vendedor y Cliente.
      </div>
    </div>
  );
}
