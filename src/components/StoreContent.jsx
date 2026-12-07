import Admin from "./Admin.jsx";
import AdminUsers from "./AdminUsers.jsx";
import DispatchDashboard from "./DispatchDashboard.jsx";
import DriverDashboard from "./DriverDashboard.jsx";
import MyOrders from "./MyOrders.jsx";
import OrdersPanel from "./OrdersPanel.jsx";
import StoreHome from "../pages/StoreHome.jsx";

function SellerCatalog({ catalog }) {
  return (
    <main id="inicio" className="store-main" style={{ paddingTop: 84 }}>
      <section className="py-4 bg-light border-bottom">
        <div className="container">
          <span className="badge text-bg-info mb-2">Vista de vendedor</span>
          <h1 className="h2 fw-bold mb-1">Productos</h1>
          <p className="text-secondary mb-0">Consulta el catálogo y el detalle de cada producto.</p>
        </div>
      </section>
      {catalog}
    </main>
  );
}

export default function StoreContent({
  role, view, catalog, products, categories, user, authLoading,
  navigate, saveProduct, removeProduct, handleLogin, handleRegister,
  handleLogout, accountPrompt,
}) {
  const isAdmin = role === "ADMIN";
  const isClient = role === "CLIENTE";

  if (role === "OPERADORA") return <DispatchDashboard onBack={() => navigate("dispatch")} />;
  if (role === "REPARTIDOR") return <DriverDashboard onBack={() => navigate("driver")} />;

  if (role === "VENDEDOR") {
    return view === "orders"
      ? <OrdersPanel onBack={() => navigate("products")} />
      : <SellerCatalog catalog={catalog} />;
  }
  if (isAdmin && view === "users") return <AdminUsers onBack={() => navigate("store")} />;
  if (isAdmin && view === "dispatch") return <DispatchDashboard onBack={() => navigate("store")} />;
  if (isAdmin && view === "orders") return <OrdersPanel onBack={() => navigate("store")} />;
  if (isAdmin && view === "admin") {
    return (
      <main style={{ paddingTop: 84 }}>
        <Admin products={products} categories={categories}
          onSave={saveProduct} onDelete={removeProduct}
          onClose={() => navigate("store")} />
      </main>
    );
  }
  if (isClient && view === "my-orders") return <MyOrders onBack={() => navigate("store")} />;

  return <StoreHome products={products} catalog={catalog} user={user}
    authLoading={authLoading} handleLogin={handleLogin}
    handleRegister={handleRegister} handleLogout={handleLogout}
    accountPrompt={accountPrompt} />;
}
