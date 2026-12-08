import { useEffect, useRef, useState } from "react";
import FieldError from "../../../shared/components/FieldError.jsx";
import { sendContact } from "../../../services/contact.service.js";
import {
  CONTACT_FIELD_IDS,
  validateContactForm,
} from "../lib/contactValidation.js";

const EMPTY_FORM = { name: "", email: "", comment: "" };

export default function ContactForm({ onSubmit = sendContact }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(null);
  const mounted = useRef(true);
  const requestRef = useRef(null);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      requestRef.current?.abort();
    };
  }, []);

  const update = (field) => (event) => {
    const value = event.target.value;
    setForm((current) => ({ ...current, [field]: value }));
    setFieldErrors((current) => ({ ...current, [field]: "" }));
    setError("");
  };

  async function submit(event) {
    event.preventDefault();
    if (sending) return;

    const errors = validateContactForm(form);
    setFieldErrors(errors);
    if (errors._form) {
      setError(errors._form);
      const firstField = Object.keys(CONTACT_FIELD_IDS).find(
        (field) => errors[field],
      );
      if (firstField) {
        document.getElementById(CONTACT_FIELD_IDS[firstField])?.focus();
      }
      return;
    }

    setSending(true);
    setError("");
    const controller = new AbortController();
    requestRef.current = controller;

    try {
      const result = await onSubmit(
        {
          name: form.name.trim(),
          email: form.email.trim().toLowerCase(),
          comment: form.comment.trim(),
        },
        { signal: controller.signal },
      );
      if (!mounted.current) return;
      setSent(result);
      setForm(EMPTY_FORM);
      setFieldErrors({});
    } catch (reason) {
      if (!mounted.current || reason?.code === "ABORTED") return;
      setError(reason?.message || "No se pudo enviar la consulta.");
    } finally {
      if (mounted.current) setSending(false);
    }
  }

  if (sent) {
    return (
      <div className="contact-success" role="status">
        <h2 className="h5">Consulta enviada</h2>
        <p className="mb-2">
          Recibimos tu mensaje. Número de consulta: <strong>#{sent.id}</strong>.
        </p>
        <p className="mb-3 text-secondary">
          Queda registrada para que el equipo la revise.
        </p>
        <button
          type="button"
          className="btn btn-outline-primary"
          onClick={() => setSent(null)}
        >
          Enviar otra consulta
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <div className="row g-3">
        <div className="col-12 col-md-6">
          <label className="form-label" htmlFor="contact-name">
            Nombre
          </label>
          <input
            id="contact-name"
            className={`form-control ${fieldErrors.name ? "is-invalid" : ""}`}
            value={form.name}
            onChange={update("name")}
            maxLength={100}
            autoComplete="name"
            placeholder="Ej: Juan Pérez"
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={
              fieldErrors.name ? "contact-name-error" : undefined
            }
          />
          <FieldError id="contact-name-error" message={fieldErrors.name} />
        </div>

        <div className="col-12 col-md-6">
          <label className="form-label" htmlFor="contact-email">
            Correo electrónico
          </label>
          <input
            id="contact-email"
            type="email"
            className={`form-control ${fieldErrors.email ? "is-invalid" : ""}`}
            value={form.email}
            onChange={update("email")}
            maxLength={100}
            autoComplete="email"
            inputMode="email"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="cliente@gmail.com"
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={
              fieldErrors.email
                ? "contact-email-help contact-email-error"
                : "contact-email-help"
            }
          />
          <div id="contact-email-help" className="form-text">
            Usa un correo @duoc.cl, @profesor.duoc.cl o @gmail.com.
          </div>
          <FieldError id="contact-email-error" message={fieldErrors.email} />
        </div>

        <div className="col-12">
          <label className="form-label" htmlFor="contact-comment">
            Consulta
          </label>
          <textarea
            id="contact-comment"
            className={`form-control ${fieldErrors.comment ? "is-invalid" : ""}`}
            value={form.comment}
            onChange={update("comment")}
            maxLength={500}
            rows={5}
            placeholder="Cuéntanos qué necesitas."
            aria-invalid={Boolean(fieldErrors.comment)}
            aria-describedby={
              fieldErrors.comment
                ? "contact-comment-help contact-comment-error"
                : "contact-comment-help"
            }
          />
          <div id="contact-comment-help" className="form-text">
            {form.comment.length}/500 caracteres.
          </div>
          <FieldError
            id="contact-comment-error"
            message={fieldErrors.comment}
          />
        </div>
      </div>

      {error && (
        <div className="alert alert-danger mt-3 mb-0" role="alert">
          {error}
        </div>
      )}

      <button type="submit" className="btn btn-primary mt-3" disabled={sending}>
        {sending ? (
          <>
            <span
              className="spinner-border spinner-border-sm me-2"
              aria-hidden="true"
            />
            Enviando...
          </>
        ) : (
          "Enviar consulta"
        )}
      </button>
    </form>
  );
}
