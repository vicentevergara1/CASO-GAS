import Login from "../Login.jsx";

export default function AccessGate({ onLogin, onRegister }) {
  return (
    <main className="store-main" style={{ paddingTop: 32 }}>
      <header className="container text-center py-4">
        <img src={`${import.meta.env.BASE_URL}assets/images/logo.png`} alt="" style={{ height: 72 }} />
        <h1 className="h3 fw-bold mt-3 mb-1">Gas El Volcán</h1>
        <p className="text-secondary mb-0">Inicia sesión o crea tu cuenta para ver el catálogo y hacer tu pedido.</p>
      </header>
      <Login user={null} loading={false} onLogin={onLogin} onRegister={onRegister} onLogout={() => {}} />
    </main>
  );
}
