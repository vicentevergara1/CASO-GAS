import { useRef, useState } from "react";
import FieldError from "../../shared/components/FieldError.jsx";
import Icon from "../../shared/components/Icon.jsx";
import {
  isAllowedEmail,
  PASSWORD_MAX,
  PASSWORD_MIN,
  passwordError,
} from "./lib/validation.js";

const PHONE_PATTERN = /^[+()\d\s-]{8,}$/;

const LOGIN_FIELD_IDS = {
  email: "login-email",
  password: "login-password",
};

const REGISTER_FIELD_IDS = {
  name: "register-name",
  email: "register-email",
  phone: "register-phone",
  password: "register-password",
  confirm: "register-confirm",
  terms: "register-terms",
};

function focusFirstError(errors, ids) {
  const first = Object.keys(errors).find((field) => errors[field]);
  if (first) document.getElementById(ids[first])?.focus();
}

const EMPTY_LOGIN = { email: "", password: "" };
const EMPTY_REGISTER = {
  name: "",
  email: "",
  phone: "",
  password: "",
  confirm: "",
  terms: false,
};

const INTRO = {
  login: {
    title: "Ingresa a tu cuenta",
    text: "Ingresa con tu correo y contraseña para revisar tus pedidos y continuar tus compras.",
    points: [
      ["shield", "Compra rápida y segura"],
      ["user", "Accede a tus pedidos"],
    ],
  },
  register: {
    title: "Crea tu cuenta",
    text: "Regístrate para comprar más rápido, guardar tus datos de entrega y revisar el historial de tus pedidos.",
    points: [
      ["shield", "Tus datos protegidos"],
      ["package", "Historial de pedidos"],
      ["truck", "Despacho coordinado"],
    ],
  },
};

export default function LoginSection({
  initialMode = "login",
  onLogin,
  onRegister,
}) {
  const [mode, setMode] = useState(
    initialMode === "register" ? "register" : "login",
  );
  const [login, setLogin] = useState(EMPTY_LOGIN);
  const [register, setRegister] = useState(EMPTY_REGISTER);
  const [ok, setOk] = useState("");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const tabRefs = useRef({ login: null, register: null });

  const intro = INTRO[mode];

  function changeMode(next) {
    setMode(next);
    setOk("");
    setError("");
    setFieldErrors({});
  }

  function changeLogin(field, value) {
    setLogin((current) => ({ ...current, [field]: value }));
    setError("");
    setFieldErrors((current) => ({ ...current, [field]: "" }));
  }

  function changeRegister(field, value) {
    setRegister((current) => ({ ...current, [field]: value }));
    setError("");
    setFieldErrors((current) => ({ ...current, [field]: "" }));
  }

  function handleTabKey(event) {
    const nextMode =
      event.key === "ArrowRight" || event.key === "ArrowLeft"
        ? mode === "login"
          ? "register"
          : "login"
        : event.key === "Home"
          ? "login"
          : event.key === "End"
            ? "register"
            : null;

    if (!nextMode) return;
    event.preventDefault();
    changeMode(nextMode);
    tabRefs.current[nextMode]?.focus();
  }

  async function submitLogin(event) {
    event.preventDefault();
    const email = login.email.trim().toLowerCase();
    const errors = {};

    if (!isAllowedEmail(email)) {
      errors.email =
        "Ingresa un correo @duoc.cl, @profesor.duoc.cl o @gmail.com.";
    }
    const invalidPassword = passwordError(login.password);
    if (invalidPassword) errors.password = invalidPassword;

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setError("");
      setOk("");
      focusFirstError(errors, LOGIN_FIELD_IDS);
      return;
    }
    if (!onLogin) {
      setError("El inicio de sesión no está disponible en este modo.");
      return;
    }

    setFieldErrors({});
    setError("");
    setOk("");
    setSubmitting(true);
    try {
      await onLogin({ email, password: login.password });
      setOk("Sesión iniciada correctamente. Bienvenido de vuelta.");
    } catch (reason) {
      setError(reason?.message || "No se pudo iniciar sesión.");
    } finally {
      setSubmitting(false);
    }
  }

  async function submitRegister(event) {
    event.preventDefault();
    const name = register.name.trim();
    const email = register.email.trim().toLowerCase();
    const phone = register.phone.trim();
    const errors = {};

    if (name.length < 3 || name.length > 100) {
      errors.name = "Ingresa tu nombre completo (máximo 100 caracteres).";
    }
    if (!isAllowedEmail(email)) {
      errors.email =
        "Ingresa un correo @duoc.cl, @profesor.duoc.cl o @gmail.com.";
    }
    if (phone && !PHONE_PATTERN.test(phone)) {
      errors.phone = "Ingresa un teléfono válido.";
    }
    const invalidPassword = passwordError(register.password);
    if (invalidPassword) errors.password = invalidPassword;
    if (register.password !== register.confirm) {
      errors.confirm = "Las contraseñas no coinciden.";
    }
    if (!register.terms) {
      errors.terms = "Debes aceptar los términos y la política de privacidad.";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setError("");
      setOk("");
      focusFirstError(errors, REGISTER_FIELD_IDS);
      return;
    }
    if (!onRegister) {
      setError("El registro no está disponible en este modo.");
      return;
    }

    setFieldErrors({});
    setError("");
    setOk("");
    setSubmitting(true);
    try {
      const [firstName, ...rest] = name.split(/\s+/);
      await onRegister({
        firstName,
        lastName: rest.join(" "),
        email,
        password: register.password,
      });
      setOk("¡Cuenta creada correctamente! Ya puedes iniciar sesión.");
      setLogin({ email, password: "" });
      setRegister(EMPTY_REGISTER);
    } catch (reason) {
      setError(reason?.message || "No se pudo crear la cuenta.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="cuenta" className="section account-section">
      <div className="container">
        <div className="account-card">
          <div className="row g-0">
            <div className="col-12 col-lg-5 account-intro">
              <span className="section-eyebrow section-eyebrow-light">
                Mi cuenta
              </span>
              <h2>{intro.title}</h2>
              <p>{intro.text}</p>
              <ul>
                {intro.points.map(([icon, label]) => (
                  <li key={label}>
                    <Icon name={icon} />
                    {label}
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-12 col-lg-7 account-form-column">
              <div className="card-body">
                <div
                  className="account-tabs"
                  role="tablist"
                  aria-label="Acceso a la cuenta"
                  aria-orientation="horizontal"
                >
                  <button
                    type="button"
                    role="tab"
                    id="account-tab-login"
                    ref={(element) => {
                      tabRefs.current.login = element;
                    }}
                    aria-selected={mode === "login"}
                    aria-controls="account-panel"
                    tabIndex={mode === "login" ? 0 : -1}
                    className="account-tab"
                    onClick={() => changeMode("login")}
                    onKeyDown={handleTabKey}
                  >
                    Iniciar sesión
                  </button>
                  <button
                    type="button"
                    role="tab"
                    id="account-tab-register"
                    ref={(element) => {
                      tabRefs.current.register = element;
                    }}
                    aria-selected={mode === "register"}
                    aria-controls="account-panel"
                    tabIndex={mode === "register" ? 0 : -1}
                    className="account-tab"
                    onClick={() => changeMode("register")}
                    onKeyDown={handleTabKey}
                  >
                    Crear cuenta
                  </button>
                </div>

                <div
                  id="account-panel"
                  role="tabpanel"
                  aria-labelledby={`account-tab-${mode}`}
                >
                  <h3 className="h5">
                    {mode === "login" ? "Datos de acceso" : "Datos de registro"}
                  </h3>

                  {ok ? (
                    <>
                      <div className="alert alert-success" role="status">
                        {ok}
                      </div>
                      {mode === "register" && (
                        <button
                          type="button"
                          className="btn btn-primary w-100"
                          onClick={() => changeMode("login")}
                        >
                          <Icon name="user" />
                          Iniciar sesión
                        </button>
                      )}
                    </>
                  ) : mode === "login" ? (
                    <form id="login-form" onSubmit={submitLogin} noValidate>
                      <div className="mb-3">
                        <label className="form-label" htmlFor="login-email">
                          Correo electrónico
                        </label>
                        <input
                          id="login-email"
                          type="email"
                          required
                          maxLength={100}
                          autoComplete="email"
                          inputMode="email"
                          autoCapitalize="none"
                          spellCheck={false}
                          className={`form-control ${fieldErrors.email ? "is-invalid" : ""}`}
                          placeholder="cliente@gmail.com"
                          value={login.email}
                          aria-invalid={Boolean(fieldErrors.email)}
                          aria-describedby={
                            fieldErrors.email
                              ? "login-email-help login-email-error"
                              : "login-email-help"
                          }
                          onChange={(event) =>
                            changeLogin("email", event.target.value)
                          }
                        />
                        <div id="login-email-help" className="form-text">
                          Usa un correo @duoc.cl, @profesor.duoc.cl o
                          @gmail.com.
                        </div>
                        <FieldError
                          id="login-email-error"
                          message={fieldErrors.email}
                        />
                      </div>
                      <div className="mb-3">
                        <label className="form-label" htmlFor="login-password">
                          Contraseña
                        </label>
                        <input
                          id="login-password"
                          type="password"
                          required
                          minLength={PASSWORD_MIN}
                          maxLength={PASSWORD_MAX}
                          autoComplete="current-password"
                          className={`form-control ${fieldErrors.password ? "is-invalid" : ""}`}
                          placeholder={`Entre ${PASSWORD_MIN} y ${PASSWORD_MAX} caracteres`}
                          value={login.password}
                          aria-invalid={Boolean(fieldErrors.password)}
                          aria-describedby={
                            fieldErrors.password
                              ? "login-password-help login-password-error"
                              : "login-password-help"
                          }
                          onChange={(event) =>
                            changeLogin("password", event.target.value)
                          }
                        />
                        <div id="login-password-help" className="form-text">
                          Entre {PASSWORD_MIN} y {PASSWORD_MAX} caracteres.
                        </div>
                        <FieldError
                          id="login-password-error"
                          message={fieldErrors.password}
                        />
                      </div>
                      {error && (
                        <div className="alert alert-danger" role="alert">
                          {error}
                        </div>
                      )}
                      <button
                        type="submit"
                        className="btn btn-primary w-100"
                        disabled={submitting}
                      >
                        <Icon name="user" />
                        {submitting ? "Ingresando..." : "Ingresar"}
                      </button>
                      <p className="account-switch">
                        ¿No tienes cuenta?{" "}
                        <button
                          type="button"
                          className="btn btn-link"
                          onClick={() => changeMode("register")}
                        >
                          Crear una cuenta
                        </button>
                      </p>
                    </form>
                  ) : (
                    <form
                      id="register-form"
                      onSubmit={submitRegister}
                      noValidate
                    >
                      <div className="mb-3">
                        <label className="form-label" htmlFor="register-name">
                          Nombre completo
                        </label>
                        <input
                          id="register-name"
                          type="text"
                          required
                          maxLength={100}
                          autoComplete="name"
                          className={`form-control ${fieldErrors.name ? "is-invalid" : ""}`}
                          placeholder="Ej: Juan Pérez"
                          value={register.name}
                          aria-invalid={Boolean(fieldErrors.name)}
                          aria-describedby={
                            fieldErrors.name ? "register-name-error" : undefined
                          }
                          onChange={(event) =>
                            changeRegister("name", event.target.value)
                          }
                        />
                        <FieldError
                          id="register-name-error"
                          message={fieldErrors.name}
                        />
                      </div>
                      <div className="mb-3">
                        <label className="form-label" htmlFor="register-email">
                          Correo electrónico
                        </label>
                        <input
                          id="register-email"
                          type="email"
                          required
                          maxLength={100}
                          autoComplete="email"
                          inputMode="email"
                          autoCapitalize="none"
                          spellCheck={false}
                          className={`form-control ${fieldErrors.email ? "is-invalid" : ""}`}
                          placeholder="cliente@gmail.com"
                          value={register.email}
                          aria-invalid={Boolean(fieldErrors.email)}
                          aria-describedby={
                            fieldErrors.email
                              ? "register-email-help register-email-error"
                              : "register-email-help"
                          }
                          onChange={(event) =>
                            changeRegister("email", event.target.value)
                          }
                        />
                        <div id="register-email-help" className="form-text">
                          Usa un correo @duoc.cl, @profesor.duoc.cl o
                          @gmail.com.
                        </div>
                        <FieldError
                          id="register-email-error"
                          message={fieldErrors.email}
                        />
                      </div>
                      <div className="mb-3">
                        <label className="form-label" htmlFor="register-phone">
                          Teléfono
                        </label>
                        <input
                          id="register-phone"
                          type="tel"
                          autoComplete="tel"
                          inputMode="tel"
                          maxLength={20}
                          className={`form-control ${fieldErrors.phone ? "is-invalid" : ""}`}
                          placeholder="+56 9 1234 5678 (opcional)"
                          value={register.phone}
                          aria-invalid={Boolean(fieldErrors.phone)}
                          aria-describedby={
                            fieldErrors.phone
                              ? "register-phone-error"
                              : undefined
                          }
                          onChange={(event) =>
                            changeRegister("phone", event.target.value)
                          }
                        />
                        <FieldError
                          id="register-phone-error"
                          message={fieldErrors.phone}
                        />
                      </div>
                      <div className="mb-3">
                        <label
                          className="form-label"
                          htmlFor="register-password"
                        >
                          Contraseña
                        </label>
                        <input
                          id="register-password"
                          type="password"
                          required
                          minLength={PASSWORD_MIN}
                          maxLength={PASSWORD_MAX}
                          autoComplete="new-password"
                          className={`form-control ${fieldErrors.password ? "is-invalid" : ""}`}
                          placeholder={`Entre ${PASSWORD_MIN} y ${PASSWORD_MAX} caracteres`}
                          value={register.password}
                          aria-invalid={Boolean(fieldErrors.password)}
                          aria-describedby={
                            fieldErrors.password
                              ? "register-password-help register-password-error"
                              : "register-password-help"
                          }
                          onChange={(event) =>
                            changeRegister("password", event.target.value)
                          }
                        />
                        <div id="register-password-help" className="form-text">
                          Entre {PASSWORD_MIN} y {PASSWORD_MAX} caracteres.
                        </div>
                        <FieldError
                          id="register-password-error"
                          message={fieldErrors.password}
                        />
                      </div>
                      <div className="mb-3">
                        <label
                          className="form-label"
                          htmlFor="register-confirm"
                        >
                          Confirmar contraseña
                        </label>
                        <input
                          id="register-confirm"
                          type="password"
                          required
                          minLength={PASSWORD_MIN}
                          maxLength={PASSWORD_MAX}
                          autoComplete="new-password"
                          className={`form-control ${fieldErrors.confirm ? "is-invalid" : ""}`}
                          placeholder="Repite tu contraseña"
                          value={register.confirm}
                          aria-invalid={Boolean(fieldErrors.confirm)}
                          aria-describedby={
                            fieldErrors.confirm
                              ? "register-confirm-error"
                              : undefined
                          }
                          onChange={(event) =>
                            changeRegister("confirm", event.target.value)
                          }
                        />
                        <FieldError
                          id="register-confirm-error"
                          message={fieldErrors.confirm}
                        />
                      </div>
                      <div className="form-check mb-3">
                        <input
                          id="register-terms"
                          type="checkbox"
                          className={`form-check-input ${fieldErrors.terms ? "is-invalid" : ""}`}
                          checked={register.terms}
                          aria-invalid={Boolean(fieldErrors.terms)}
                          aria-describedby={
                            fieldErrors.terms
                              ? "register-terms-error"
                              : undefined
                          }
                          onChange={(event) =>
                            changeRegister("terms", event.target.checked)
                          }
                        />
                        <label
                          className="form-check-label account-terms"
                          htmlFor="register-terms"
                        >
                          Acepto los términos y la política de privacidad.
                        </label>
                        <FieldError
                          id="register-terms-error"
                          message={fieldErrors.terms}
                        />
                      </div>
                      {error && (
                        <div className="alert alert-danger" role="alert">
                          {error}
                        </div>
                      )}
                      <button
                        type="submit"
                        className="btn btn-primary w-100"
                        disabled={submitting}
                      >
                        <Icon name="user" />
                        {submitting ? "Creando cuenta..." : "Crear cuenta"}
                      </button>
                      <p className="account-switch">
                        ¿Ya tienes cuenta?{" "}
                        <button
                          type="button"
                          className="btn btn-link"
                          onClick={() => changeMode("login")}
                        >
                          Inicia sesión
                        </button>
                      </p>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
