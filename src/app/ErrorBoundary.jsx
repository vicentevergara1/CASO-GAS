import { Component } from "react";

export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error("[ErrorBoundary] Error no controlado", error, info);
  }

  render() {
    if (!this.state.error) return this.props.children;

    return (
      <main className="container py-5" role="alert">
        <div className="card admin-card mx-auto" style={{ maxWidth: 620 }}>
          <div className="card-body">
            <span className="section-eyebrow">Error inesperado</span>
            <h1 className="h3 mt-2">No pudimos mostrar esta página</h1>
            <p className="text-secondary">
              Recarga la aplicación o vuelve al inicio. Si el problema continúa,
              revisa la consola del navegador.
            </p>
            <a className="btn btn-primary" href={import.meta.env.BASE_URL}>
              Volver al inicio
            </a>
          </div>
        </div>
      </main>
    );
  }
}
