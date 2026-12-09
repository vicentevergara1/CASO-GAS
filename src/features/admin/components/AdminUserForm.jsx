import { useState } from "react";
import { isAllowedEmail, passwordError } from "../../auth/lib/validation.js";
import { ROLE_LABELS } from "../lib/roles.js";

const FIELDS = [
  { name: "firstName", label: "Nombre", maxLength: 50, required: true },
  { name: "lastName", label: "Apellidos", maxLength: 100 },
  {
    name: "email",
    label: "Correo",
    type: "email",
    maxLength: 100,
    required: true,
  },
  { name: "password", label: "Contraseña", type: "password", maxLength: 10 },
  {
    name: "run",
    label: "RUN sin puntos ni guion",
    maxLength: 9,
    pattern: "[0-9]{7,9}",
  },
  { name: "birthDate", label: "Fecha de nacimiento", type: "date" },
  { name: "region", label: "Región", maxLength: 100 },
  { name: "commune", label: "Comuna", maxLength: 100 },
  { name: "address", label: "Dirección", maxLength: 300 },
];

export default function AdminUserForm({ user, onSave, onCancel, busy }) {
  const [form, setForm] = useState(() =>
    Object.fromEntries(
      FIELDS.map(({ name }) => [
        name,
        name === "password" ? "" : (user?.[name] ?? ""),
      ]),
    ),
  );
  const [role, setRole] = useState(user?.role ?? "CLIENTE");
  const [error, setError] = useState("");

  function submit(event) {
    event.preventDefault();
    if (!form.firstName.trim()) return setError("Ingresa el nombre.");
    if (!isAllowedEmail(form.email))
      return setError(
        "Usa un correo @duoc.cl, @profesor.duoc.cl o @gmail.com.",
      );
    const issue = !user || form.password ? passwordError(form.password) : "";
    if (issue) return setError(issue);
    setError("");
    onSave({
      ...form,
      password: form.password || null,
      birthDate: form.birthDate || null,
      role,
    });
  }

  return (
    <form className="card admin-card p-3 mb-4" onSubmit={submit}>
      <h2 className="h5">{user ? "Editar usuario" : "Nuevo usuario"}</h2>
      {user && <p>Deja la contraseña en blanco para conservarla.</p>}
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      <fieldset disabled={busy} className="row g-3">
        {FIELDS.map(
          ({ name, label, type = "text", required, ...attributes }) => (
            <div className="col-12 col-sm-6" key={name}>
              <label className="form-label" htmlFor={"user-" + name}>
                {label}
              </label>
              <input
                {...attributes}
                id={"user-" + name}
                className="form-control"
                type={type}
                required={required || (name === "password" && !user)}
                value={form[name]}
                autoComplete={name === "password" ? "new-password" : undefined}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    [name]: event.target.value,
                  }))
                }
              />
            </div>
          ),
        )}
        <div className="col-12 col-sm-6">
          <label className="form-label" htmlFor="user-role">
            Rol
          </label>
          <select
            className="form-select"
            id="user-role"
            value={role}
            onChange={(event) => setRole(event.target.value)}
          >
            {Object.entries(ROLE_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <div className="col-12 d-flex gap-2">
          <button type="submit" className="btn btn-primary">
            Guardar usuario
          </button>
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={onCancel}
          >
            Cancelar
          </button>
        </div>
      </fieldset>
    </form>
  );
}
