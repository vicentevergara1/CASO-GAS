import { useEffect, useRef } from "react";

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

/**
 * Centraliza el comportamiento esperado de un diálogo modal:
 * cierre con Escape, bloqueo del scroll de fondo, foco inicial,
 * contención del foco con Tab y restauración del foco al cerrar.
 */
export default function useDialog(onClose, { active = true } = {}) {
  const dialogRef = useRef(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!active) return undefined;
    const dialog = dialogRef.current;
    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const overlay =
      dialog?.closest("[data-dialog-overlay]") ?? dialog?.parentElement;
    const inertSiblings = overlay?.parentElement
      ? [...overlay.parentElement.children].filter(
          (element) => element !== overlay,
        )
      : [];
    const previousInert = inertSiblings.map((element) => ({
      element,
      inert: element.hasAttribute("inert"),
      ariaHidden: element.getAttribute("aria-hidden"),
    }));
    for (const element of inertSiblings) {
      element.setAttribute("inert", "");
      element.setAttribute("aria-hidden", "true");
    }

    const focusTimer = window.setTimeout(() => {
      const preferred = dialog?.querySelector("[data-autofocus]");
      const first = dialog?.querySelector(FOCUSABLE_SELECTOR);
      (preferred || first || dialog)?.focus?.({ preventScroll: true });
    }, 20);

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current?.();
        return;
      }
      if (event.key !== "Tab" || !dialog) return;

      const focusable = [...dialog.querySelectorAll(FOCUSABLE_SELECTOR)].filter(
        (element) =>
          element.offsetParent !== null || element === document.activeElement,
      );
      if (focusable.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown, true);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown, true);
      document.body.style.overflow = previousOverflow;
      for (const item of previousInert) {
        if (!item.inert) item.element.removeAttribute("inert");
        if (item.ariaHidden === null) {
          item.element.removeAttribute("aria-hidden");
        } else {
          item.element.setAttribute("aria-hidden", item.ariaHidden);
        }
      }
      const fallback = document.querySelector("[data-dialog-return-focus]");
      const isVisible = (element) =>
        element instanceof HTMLElement &&
        element.isConnected &&
        element.getClientRects().length > 0;
      const target = isVisible(previouslyFocused)
        ? previouslyFocused
        : isVisible(fallback)
          ? fallback
          : null;
      target?.focus({ preventScroll: true });
    };
  }, [active]);

  return dialogRef;
}
