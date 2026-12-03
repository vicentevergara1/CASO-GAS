import { useCallback, useEffect, useState } from "react";
import { addUser, disableUser, editUser, getUsers } from "../services/userService.js";

const roles = ["ADMIN", "OPERADORA", "REPARTIDOR", "CLIENTE", "VENDEDOR"];
const blank = { name: "", email: "", password: "", role: "REPARTIDOR" };
export default function AdminUsers({ onBack }) {
  const [users, setUsers] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(blank);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [busy, setBusy] = useState(false);
  const reload = useCallback(async () => {
    setBusy(true); setError("");
    try { setUsers(await getUsers()); }
    catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }, []);
  useEffect(() => { reload(); }, [reload]);
  function startEdit(user) { setEditing(user.id); setForm({ name: user.name, email: user.email, password: "", role: user.role }); }
  function reset() { setEditing(null); setForm(blank); }
  async function submit(event) {
    event.preventDefault(); setSaving(true); setError("");
    try {
      const payload = { ...form };
      if (editing && !payload.password) delete payload.password;
      if (editing) await editUser(editing, payload);
      else await addUser(payload);
      reset(); await reload();
    } catch (err) { setError(err.message); }
    finally { setSaving(false); }
  }
  async function deactivate(user) {
    if (!window.confirm(`¿Desactivar la cuenta ${user.email}?`)) return;
    try { await disableUser(user.id); await reload(); }
    catch (err) { setError(err.message); }
  }
  return <main className="container py-5" style={{ paddingTop: 110 }}>
    <div className="d-flex justify-content-between align-items-center mb-4"><h1>Administrar usuarios</h1><button className="btn btn-outline-secondary" onClick={onBack}>Volver</button></div>
    {error && <div className="alert alert-danger" role="alert">{error}</div>}
    <div className="row g-4"><section className="col-12 col-lg-4"><div className="card p-3">
      <h2 className="h5">{editing ? "Editar usuario" : "Crear usuario"}</h2>
      <form onSubmit={submit}>
        <label htmlFor="staff-name" className="form-label">Nombre</label>
        <input id="staff-name" required maxLength={120} autoComplete="name" className="form-control mb-2" value={form.name} onChange={e => setForm(v => ({ ...v, name: e.target.value }))}/>
        <label htmlFor="staff-email" className="form-label">Correo</label>
        <input id="staff-email" required type="email" autoComplete="email" className="form-control mb-2" value={form.email} onChange={e => setForm(v => ({ ...v, email: e.target.value }))}/>
        <label htmlFor="staff-password" className="form-label">{editing ? "Nueva contraseña (opcional)" : "Contraseña inicial"}</label>
        <input id="staff-password" required={!editing} minLength={8} type="password" autoComplete="new-password" className="form-control mb-2" value={form.password} onChange={e => setForm(v => ({ ...v, password: e.target.value }))}/>
        <label htmlFor="staff-role" className="form-label">Rol</label>
        <select id="staff-role" className="form-select mb-3" value={form.role} onChange={e => setForm(v => ({ ...v, role: e.target.value }))}>
          {roles.map(role => <option key={role} value={role}>{role}</option>)}
        </select>
        <button type="submit" disabled={saving} className="btn btn-primary">{saving ? "Guardando..." : editing ? "Actualizar" : "Crear"}</button>
        {editing && <button type="button" className="btn btn-outline-secondary ms-2" onClick={reset}>Cancelar</button>}
      </form>
    </div></section>
    <section className="col-12 col-lg-8"><div className="card p-3"><h2 className="h5">Cuentas existentes</h2>
      {busy && <p role="status">Consultando usuarios…</p>}
      <div className="table-responsive"><table className="table table-sm"><thead><tr><th>Nombre</th><th>Correo</th><th>Rol</th><th>Estado</th><th>Acción</th></tr></thead><tbody>
      {users.map(u => <tr key={u.id}><td>{u.name}</td><td>{u.email}</td><td>{u.role}</td><td>{u.enabled ? "Activa" : "Inactiva"}</td><td>
        <button className="btn btn-sm btn-outline-primary me-1" onClick={() => startEdit(u)}>Editar</button>
        {u.enabled && <button className="btn btn-sm btn-outline-danger" onClick={() => deactivate(u)}>Desactivar</button>}
      </td></tr>)}
      </tbody></table></div></div></section></div>
  </main>;
}
