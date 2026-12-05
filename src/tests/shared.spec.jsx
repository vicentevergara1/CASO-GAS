import { act } from "react";
import { createRoot } from "react-dom/client";
import useDialog from "../shared/hooks/useDialog.js";

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

function DialogHarness({ onClose, active = true, focusable = true }) {
  const dialogRef = useDialog(onClose, { active });
  return (
    <div data-dialog-overlay>
      <div ref={dialogRef} role="dialog" tabIndex={-1} aria-label="Prueba">
        {focusable ? (
          <>
            <button type="button" data-autofocus>
              Primero
            </button>
            <button type="button">Último</button>
          </>
        ) : (
          <p>Sin controles</p>
        )}
      </div>
    </div>
  );
}

describe("Hook useDialog", () => {
  let host;
  let root;

  beforeEach(() => {
    host = document.createElement("div");
    document.body.appendChild(host);
    document.body.style.overflow = "";
  });

  afterEach(() => {
    if (root) act(() => root.unmount());
    host.remove();
    document.body.style.overflow = "";
  });

  function renderTree(active, onClose, { focusable = true } = {}) {
    act(() =>
      root.render(
        <div>
          <button type="button" id="dialog-trigger">
            Abrir
          </button>
          <button type="button" id="dialog-fallback" data-dialog-return-focus>
            Volver
          </button>
          <span id="pre-hidden" aria-hidden="false">
            Fondo
          </span>
          <span id="pre-inert">Fondo inerte</span>
          <DialogHarness
            active={active}
            onClose={onClose}
            focusable={focusable}
          />
        </div>,
      ),
    );
  }

  async function settleFocus() {
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 30));
    });
  }

  it("60. enfoca el primer control, bloquea el scroll y aplica inert al fondo", async () => {
    root = createRoot(host);
    renderTree(true, () => {});
    await settleFocus();

    expect(document.activeElement).toBe(host.querySelector("[data-autofocus]"));
    expect(document.body.style.overflow).toBe("hidden");
    expect(
      host.querySelector("#dialog-trigger").hasAttribute("inert"),
    ).toBeTrue();
    expect(
      host.querySelector("#dialog-trigger").getAttribute("aria-hidden"),
    ).toBe("true");
  });

  it("61. contiene el foco con Tab y Shift+Tab", async () => {
    root = createRoot(host);
    renderTree(true, () => {});
    await settleFocus();

    const first = host.querySelector("[data-autofocus]");
    const last = host.querySelectorAll("[role=dialog] button")[1];
    act(() => last.focus());
    act(() =>
      document.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Tab", bubbles: true }),
      ),
    );
    expect(document.activeElement).toBe(first);

    act(() =>
      document.dispatchEvent(
        new KeyboardEvent("keydown", {
          key: "Tab",
          shiftKey: true,
          bubbles: true,
        }),
      ),
    );
    expect(document.activeElement).toBe(last);
  });

  it("62. cierra con Escape y restaura el foco y los atributos del fondo", async () => {
    root = createRoot(host);
    const onClose = jasmine.createSpy("onClose");
    renderTree(false, onClose);
    const trigger = host.querySelector("#dialog-trigger");
    host.querySelector("#pre-inert").setAttribute("inert", "");
    act(() => trigger.focus());
    renderTree(true, onClose);
    await settleFocus();

    act(() =>
      document.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
      ),
    );
    expect(onClose).toHaveBeenCalled();

    renderTree(false, onClose);
    expect(document.body.style.overflow).toBe("");
    expect(trigger.hasAttribute("inert")).toBeFalse();
    expect(trigger.hasAttribute("aria-hidden")).toBeFalse();
    expect(host.querySelector("#pre-hidden").getAttribute("aria-hidden")).toBe(
      "false",
    );
    expect(host.querySelector("#pre-inert").hasAttribute("inert")).toBeTrue();
    expect(document.activeElement).toBe(trigger);
  });

  it("63. usa el botón de respaldo si el disparador ya no es visible", async () => {
    root = createRoot(host);
    renderTree(false, () => {});
    const trigger = host.querySelector("#dialog-trigger");
    act(() => trigger.focus());
    renderTree(true, () => {});
    await settleFocus();

    trigger.style.display = "none";
    renderTree(false, () => {});

    expect(document.activeElement).toBe(host.querySelector("#dialog-fallback"));
  });

  it("64. enfoca el diálogo cuando no hay controles y no actúa si está inactivo", async () => {
    root = createRoot(host);
    const onClose = jasmine.createSpy("onClose");
    renderTree(false, onClose, { focusable: false });
    act(() =>
      document.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
      ),
    );
    expect(onClose).not.toHaveBeenCalled();
    expect(document.body.style.overflow).toBe("");

    renderTree(true, onClose, { focusable: false });
    await settleFocus();
    const dialog = host.querySelector("[role=dialog]");
    act(() =>
      document.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Tab", bubbles: true }),
      ),
    );
    expect(document.activeElement).toBe(dialog);
  });
});
