import { useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar.jsx";
import ProductCatalog from "../ProductCatalog.jsx";
import Cart from "../components/Cart.jsx";
import SearchModal from "../components/SearchModal.jsx";
import Checkout from "../components/Checkout.jsx";
import Admin from "../components/Admin.jsx";
import OrdersPanel from "../components/OrdersPanel.jsx";
import MyOrders from "../components/MyOrders.jsx";
import Login from "../Login.jsx";
import AdminUsers from "../components/AdminUsers.jsx";
import DispatchDashboard from "../components/DispatchDashboard.jsx";
import DriverDashboard from "../components/DriverDashboard.jsx";
import StoreHome from "./StoreHome.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../hooks/useCart.js";
import { useCatalog } from "../hooks/useCatalog.js";
import { saveProduct as sendProduct, deleteProduct as sendDeleteProduct } from "../services/productService.js";
import { createOrder } from "../services/orderService.js";
import { permittedQuantity } from "../utils/stock.js";

export default function StoreApp() {
  const { user, loading: authLoading, login, register, logout } = useAuth();
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [view, setView] = useState("store");
  const [query, setQuery] = useState("");
  const [accountPrompt, setAccountPrompt] = useState("");
  const { cart, restoreCart, addToCart: addCartItem, changeQuantity, removeFromCart, clearCart } = useCart();
  const protectedStore = import.meta.env.VITE_REQUIRE_LOGIN !== "false";
  const { products, categories, productsLoading, productsError, refreshProducts } = useCatalog(restoreCart, !!user || !protectedStore);
  const currentCart = useMemo(() => cart.flatMap((item) => {
    const product = products.find((candidate) => candidate.id === item.id);
    if (!product) return [];
    const qty = permittedQuantity(item.qty, product);
    return qty > 0 ? [{ ...product, qty }] : [];
  }), [cart, products]);
  const count = useMemo(() => currentCart.reduce((sum, item) => sum + item.qty, 0), [currentCart]);

  const isSeller = user?.role === "VENDEDOR";
  const isAdmin = user?.role === "ADMIN";
  const isClient = user?.role === "CLIENTE";
  const isOperator = user?.role === "OPERADORA";
  const isDriver = user?.role === "REPARTIDOR";
  const canPlaceOrders = user?.role === "CLIENTE" || isAdmin;

  useEffect(() => {
    setView(isOperator ? "dispatch" : isDriver ? "driver" : isSeller ? "products" : "store");
    if (isSeller) {
      setCartOpen(false);
      setSearchOpen(false);
      setCheckoutOpen(false);
    }
  }, [isSeller, isOperator, isDriver]);

  function navigate(nextView) {
    if (isSeller && !["products", "orders"].includes(nextView)) return;
    if (isOperator && nextView !== "dispatch") return;
    if (isDriver && nextView !== "driver") return;
    if (nextView === "dispatch" && !(isAdmin || isOperator)) return;
    if (nextView === "driver" && !isDriver) return;
    if (nextView === "users" && !isAdmin) return;
    if (!isAdmin && nextView === "admin") return;
    if (!isAdmin && nextView === "orders" && !isSeller) return;
    if (nextView === "my-orders" && !isClient) return;
    setView(nextView);
    setCartOpen(false);
    setSearchOpen(false);
    setCheckoutOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function addToCart(product, quantity = 1) {
    if (isSeller) return;
    addCartItem(product, quantity);
    setSearchOpen(false);
    setQuery("");
    setCartOpen(true);
  }

  async function saveProduct(fields, id) {
    const saved = await sendProduct(fields, id);
    await refreshProducts();
    return saved;
  }

  async function removeProduct(id) {
    await sendDeleteProduct(id);
    removeFromCart(id);
    await refreshProducts();
  }

  async function placeOrder(payload) {
    const order = await createOrder(payload);
    clearCart();
    await refreshProducts();
    return order;
  }

  function beginCheckout() {
    setCartOpen(false);
    if (!user) {
      setAccountPrompt("Inicia sesión o crea una cuenta de cliente para registrar el pedido.");
      setView("store");
      window.setTimeout(() => document.getElementById("login")?.scrollIntoView({ behavior: "smooth" }), 0);
      return;
    }
    if (!canPlaceOrders) {
      setAccountPrompt("El rol de vendedor solo puede consultar productos y pedidos.");
      return;
    }
    setAccountPrompt("");
    setCheckoutOpen(true);
  }

  async function handleLogout() {
    try {
      await logout();
    } catch {
    }
    setView("store");
  }

  async function handleLogin(credentials) {
    const signedInUser = await login(credentials);
    setAccountPrompt("");
    return signedInUser;
  }

  async function handleRegister(account) {
    const newUser = await register(account);
    setAccountPrompt("");
    return newUser;
  }

  if (authLoading) {
    return <main className="d-flex min-vh-100 align-items-center justify-content-center" role="status">Verificando sesión…</main>;
  }

  if (protectedStore && !user) {
    return <main className="min-vh-100 bg-light py-5" style={{ paddingTop: 80 }}>
      <div className="container pt-4"><h1 className="h3 text-center">Gas El Volcán</h1>
        <p className="text-center text-secondary">Inicia sesión o crea tu cuenta para acceder al sistema de pedidos.</p>
        <Login onLogin={handleLogin} onRegister={handleRegister} onLogout={handleLogout} loading={authLoading} user={user}/>
      </div>
    </main>;
  }

  const catalog = productsError
    ? <div className="container"><div className="alert alert-danger" role="alert">{productsError}<div><button type="button" className="btn btn-sm btn-outline-danger mt-2" onClick={refreshProducts}>Reintentar conexión</button></div></div></div>
    : productsLoading
      ? <div className="container py-5"><p role="status">Cargando catálogo desde el backend…</p></div>
      : <ProductCatalog products={products} categories={categories} onAdd={addToCart} readOnly={isSeller} />;

  let content;
  if (isOperator) {
    content = <DispatchDashboard onBack={() => navigate("dispatch")} />;
  } else if (isDriver) {
    content = <DriverDashboard onBack={() => navigate("driver")} />;
  } else if (view === "users" && isAdmin) {
    content = <AdminUsers onBack={() => navigate("store")} />;
  } else if (view === "dispatch" && isAdmin) {
    content = <DispatchDashboard onBack={() => navigate("store")} />;
  } else if (isSeller) {
    content = view === "orders"
      ? <OrdersPanel onBack={() => navigate("products")} />
      : <main id="inicio" className="store-main" style={{ paddingTop: 84 }}>
          <section className="py-4 bg-light border-bottom">
            <div className="container"><span className="badge text-bg-info mb-2">Vista de vendedor</span><h1 className="h2 fw-bold mb-1">Productos</h1><p className="text-secondary mb-0">Consulta el catálogo y el detalle de cada producto.</p></div>
          </section>
          {catalog}
        </main>;
  } else if (view === "admin" && isAdmin) {
    content = <main style={{ paddingTop: 84 }}><Admin products={products} categories={categories} onSave={saveProduct} onDelete={removeProduct} onClose={() => navigate("store")} /></main>;
  } else if (view === "my-orders" && isClient) {
    content = <MyOrders onBack={() => navigate("store")} />;
  } else if (view === "orders" && isAdmin) {
    content = <main style={{ paddingTop: 84 }}><OrdersPanel onBack={() => navigate("store")} /></main>;
  } else {
    content = <StoreHome products={products} catalog={catalog} user={user} authLoading={authLoading} handleLogin={handleLogin} handleRegister={handleRegister} handleLogout={handleLogout} accountPrompt={accountPrompt} />;
  }

  return (
    <>
      <Navbar
        cartCount={count}
        user={user}
        view={view}
        onViewChange={navigate}
        onCartOpen={() => { setView("store"); setCartOpen(true); }}
        onSearch={() => { setView("store"); setSearchOpen(true); }}
        onLogout={handleLogout}
      />
      {content}
      {cartOpen && !isSeller && !isOperator && !isDriver && <Cart items={currentCart} onClose={() => setCartOpen(false)} onIncrease={(id) => changeQuantity(id, 1, products.find((product) => product.id === id))} onDecrease={(id) => changeQuantity(id, -1, products.find((product) => product.id === id))} onRemove={removeFromCart} onCheckout={beginCheckout} />}
      {checkoutOpen && <Checkout items={currentCart} user={user} onClose={() => setCheckoutOpen(false)} onFinish={placeOrder} />}
      {searchOpen && !isSeller && !isOperator && !isDriver && <>
        <div className="modal-backdrop show" onClick={() => { setSearchOpen(false); setQuery(""); }} />
        <SearchModal products={products} query={query} setQuery={setQuery} onAdd={addToCart} onClose={() => { setSearchOpen(false); setQuery(""); }} />
      </>}
    </>
  );
}
