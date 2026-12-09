import { useEffect, useState } from "react";
import { listUsers } from "../../../services/users.service.js";
import {
  createAdminUser,
  updateAdminUser,
  changeUserActive,
} from "../../../services/adapters/users.real.js";
import AdminConfirmDialog from "../components/AdminConfirmDialog.jsx";
import AdminUserForm from "../components/AdminUserForm.jsx";
import { ROLE_LABELS } from "../lib/roles.js";

export default function AdminUsersPage() {
  const [users, setUsers] = useState(null);
  const [editing, setEditing] = useState(undefined);
  const [confirm, setConfirm] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    listUsers({ signal: controller.signal })
      .then(setUsers)
      .catch((reason) => {
        if (!controller.signal.aborted) setError(reason.message);
      });
    return () => controller.abort();
  }, [attempt]);

  async function save(fields) {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const saved = editing
        ? await updateAdminUser(editing.id, fields)
        : await createAdminUser(fields);
      setUsers((current) =>
        editing
          ? current.map((user) => (user.id === saved.id ? saved : user))
          : [...current, saved],
      );
      setEditing(undefined);
      setNotice("Usuario guardado.");
    } catch (reason) {
      setError(reason.message);
    } finally {
      setBusy(false);
    }
  }

  async function setActive(user, enabled) {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const saved = await changeUserActive(user.id, enabled);
      setUsers((current) =>
        current.map((item) => (item.id === saved.id ? saved : item)),
      );
      setNotice(enabled ? "Cuenta activada." : "Cuenta desactivada.");
    } catch (reason) {
      setError(reason.message);
    } finally {
      setConfirm(null);
      setBusy(false);
    }
  }

  const startEditing = (user) => {
    setError("");
    setNotice("");
    setEditing(user);
  };

  return (
    <section className="container">
      <div className="admin-page-heading">
        <h1>Administración de usuarios</h1>
        <button
          type="button"
          className="btn btn-primary"
          disabled={!users || busy}
          onClick={() => startEditing(null)}
        >
          Nuevo usuario
        </button>
      </div>
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
          {!users && (
            <button
              type="button"
              className="btn btn-sm btn-outline-danger ms-2"
              onClick={() => {
                setError("");
                setAttempt(attempt + 1);
              }}
            >
              Reintentar
            </button>
          )}
        </div>
      )}
      {notice && (
        <p className="alert alert-success" role="status">
          {notice}
        </p>
      )}
      {!error && !users && <p role="status">Cargando usuarios…</p>}
      {editing !== undefined && (
        <AdminUserForm
          key={editing?.id ?? "new"}
          user={editing}
          onSave={save}
          onCancel={() => setEditing(undefined)}
          busy={busy}
        />
      )}
      {users?.length === 0 && <p>Todavía no hay usuarios.</p>}
      {users?.length > 0 && (
        <div className="admin-table-wrap">
          <table className="table admin-table align-middle">
            <caption className="visually-hidden">
              Usuarios registrados y estado de cuenta
            </caption>
            <thead>
              <tr>
                <th scope="col">Nombre</th>
                <th scope="col">Correo</th>
                <th scope="col">Rol</th>
                <th scope="col">Estado</th>
                <th scope="col">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td data-label="Nombre">{user.name}</td>
                  <td data-label="Correo">{user.email}</td>
                  <td data-label="Rol">
                    {ROLE_LABELS[user.role] ?? user.role}
                  </td>
                  <td data-label="Estado">
                    {user.enabled ? "Activa" : "Desactivada"}
                  </td>
                  <td data-label="Acciones">
                    <div className="d-flex flex-wrap gap-2">
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-primary"
                        disabled={busy}
                        onClick={() => startEditing(user)}
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-secondary"
                        disabled={busy}
                        onClick={() =>
                          user.enabled
                            ? setConfirm(user)
                            : setActive(user, true)
                        }
                      >
                        {user.enabled ? "Desactivar" : "Activar"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {confirm && (
        <AdminConfirmDialog
          title="Desactivar cuenta"
          message={"La cuenta " + confirm.email + " perderá el acceso."}
          confirmLabel="Desactivar"
          busy={busy}
          onCancel={() => setConfirm(null)}
          onConfirm={() => setActive(confirm, false)}
        />
      )}
    </section>
  );
}
