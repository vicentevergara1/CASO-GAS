import { useEffect, useMemo, useState } from "react";
import AccessGate from "../components/AccessGate.jsx";
import Navbar from "../components/Navbar.jsx";
import StoreContent from "../components/StoreContent.jsx";
import StoreOverlays from "../components/StoreOverlays.jsx";
import ProductCatalog from "../components/ProductCatalog.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../hooks/useCart.js";
import { useCatalog } from "../hooks/useCatalog.js";
import { saveProduct as sendProduct, deleteProduct as sendDeleteProduct } from "../services/productService.js";
import { createOrder } from "../services/orderService.js";
import { permittedQuantity } from "../utils/stock.js";
import { canNavigateTo, initialViewForRole } from "../utils/storeNavigation.js";

export default function StoreApp() {
  const { user, loading: authLoading, login, register, logout } = useAuth();
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [view, setView] = useState("store");
  const [query, setQuery] = useState("");
  const [accountPrompt, setAccountPrompt] = useState("");
  const { cart, restoreCart, addToCart: addCartItem, changeQuantity, removeFromCart, clearCart } = useCart();
  const { products, categories, productsLoading, productsError, refreshProducts } = useCatalog(restoreCart, Boolean(user));
  const currentCart = useMemo(() => cart.flatMap((item) => {
    const product = products.find((candidate) => candidate.id === item.id);
    if (!product) return [];
    const qty = permittedQuantity(item.qty, product);
    return qty > 0 ? [{ ...product, qty }] : [];
  }), [cart, products]);
  const count = useMemo(() => currentCart.reduce((sum, item) => sum + item.qty, 0), [currentCart]);

  const role = user?.role;
  const isSeller = role === "VENDEDOR";
  const isAdmin = role === "ADMIN";
  const isOperator = role === "OPERADORA";
  const isDriver = role === "REPARTIDOR";
  const canPlaceOrders = user?.role === "CLIENTE" || isAdmin;

  useEffect(() => {
    setView(initialViewForRole(role));
    if (isSeller || isOperator || isDriver) {
      setCartOpen(false);
      setSearchOpen(false);
      setCheckoutOpen(false);
    }
  }, [role, isSeller, isOperator, isDriver]);

  function navigate(nextView) {
    if (!canNavigateTo(role, nextView)) return;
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
    return <main className="container py-5" style={{ paddingTop: 84 }}><p role="status">Comprobando sesión…</p></main>;
  }
  if (!user) return <AccessGate onLogin={handleLogin} onRegister={handleRegister} />;

  const catalog = productsError
    ? <div className="container"><div className="alert alert-danger" role="alert">{productsError}<div><button type="button" className="btn btn-sm btn-outline-danger mt-2" onClick={refreshProducts}>Reintentar conexión</button></div></div></div>
    : productsLoading
      ? <div className="container py-5"><p role="status">Cargando catálogo desde el backend…</p></div>
      : <ProductCatalog products={products} categories={categories} onAdd={addToCart} readOnly={isSeller} />;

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
      <StoreContent role={role} view={view} catalog={catalog} products={products}
        categories={categories} user={user} authLoading={authLoading}
        navigate={navigate} saveProduct={saveProduct} removeProduct={removeProduct}
        handleLogin={handleLogin} handleRegister={handleRegister}
        handleLogout={handleLogout} accountPrompt={accountPrompt} />
      <StoreOverlays cartOpen={cartOpen} checkoutOpen={checkoutOpen}
        searchOpen={searchOpen} canShop={!isSeller && !isOperator && !isDriver}
        cart={currentCart} products={products} user={user}
        query={query} setQuery={setQuery}
        onCartClose={() => setCartOpen(false)}
        onCheckoutClose={() => setCheckoutOpen(false)}
        onSearchClose={() => { setSearchOpen(false); setQuery(""); }}
        onQuantityChange={changeQuantity} onRemove={removeFromCart}
        onCheckout={beginCheckout} onFinish={placeOrder} onAdd={addToCart} />
    </>
  );
}
