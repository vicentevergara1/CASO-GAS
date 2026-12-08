import Login from "../Login.jsx";

export default function AccessGate({ loading, onLogin, onRegister }) {
  return (
    <main className="store-main pt-4">
      <header className="container text-center py-4">
        <img src={`${import.meta.env.BASE_URL}assets/images/logo.png`} alt="" width="72" height="72" />
        <h1 className="h3 fw-bold mt-3 mb-1">Gas El Volcán</h1>
        <p className="text-secondary mb-0">Inicia sesión o crea tu cuenta para ver el catálogo y hacer tu pedido.</p>
      </header>
      <Login loading={loading} onLogin={onLogin} onRegister={onRegister} />
    </main>
  );
}
