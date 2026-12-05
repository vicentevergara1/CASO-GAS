import useDialog from "../../../shared/hooks/useDialog.js";

export default function AdminConfirmDialog({
  title,
  message,
  confirmLabel = "Eliminar",
  busy = false,
  onCancel,
  onConfirm,
}) {
  const dialogRef = useDialog(() => {
    if (!busy) onCancel();
  });

  return (
    <div className="admin-confirm-overlay" data-dialog-overlay>
      <div
        className="admin-confirm"
        role="dialog"
        aria-modal="true"
        aria-labelledby="admin-confirm-title"
        aria-describedby="admin-confirm-message"
        ref={dialogRef}
      >
        <h2 className="h5" id="admin-confirm-title">
          {title}
        </h2>
        <p className="text-secondary" id="admin-confirm-message">
          {message}
        </p>
        <div className="admin-confirm-actions">
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={onCancel}
            disabled={busy}
            data-autofocus
          >
            Cancelar
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={onConfirm}
            disabled={busy}
          >
            {busy ? "Eliminando..." : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
