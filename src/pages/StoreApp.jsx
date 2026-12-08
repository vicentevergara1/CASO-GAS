import { useMemo, useState } from "react";
import Login from "../Login.jsx";
import Navbar from "../components/Navbar.jsx";
import StoreContent from "../components/StoreContent.jsx";
import StoreOverlays from "../components/StoreOverlays.jsx";
import ProductCatalog from "../ProductCatalog.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../hooks/useCart.js";
import { useCatalog } from "../hooks/useCatalog.js";
import { saveProduct as sendProduct, deleteProduct as sendDeleteProduct } from "../services/productService.js";
import { createOrder } from "../services/orderService.js";
import { permittedQuantity } from "../utils/stock.js";
import { canNavigateTo, initialViewForRole } from "../utils/storeNavigation.js";

export default function StoreApp() {
  const { user, loading, login, register, logout } = useAuth();

  if (loading || !user) {
    return (
      <main className="container py-4">
        <header className="text-center">
          <img src={`${import.meta.env.BASE_URL}assets/images/logo.png`} alt="" width="72" height="72" />
          <h1>Gas El Volcán</h1>
        </header>
        <Login loading={loading} onLogin={login} onRegister={register} />
      </main>
    );
  }

  return <AuthenticatedStore key={user.id} user={user} logout={logout} />;
}

function AuthenticatedStore({ user, logout }) {
  const role = user.role;
  const isSeller = role === "VENDEDOR";
  const canShop = role === "CLIENTE" || role === "ADMIN";
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [view, setView] = useState(() => initialViewForRole(role));
  const [query, setQuery] = useState("");
  const [logoutError, setLogoutError] = useState("");
  const { cart, restoreCart, addToCart: addCartItem, changeQuantity, removeFromCart, clearCart } = useCart();
  const { products, categories, productsLoading, productsError, refreshProducts } = useCatalog(restoreCart, canShop || isSeller);
  const currentCart = useMemo(() => cart.flatMap((item) => {
    const product = products.find((candidate) => candidate.id === item.id);
    if (!product) return [];
    const qty = permittedQuantity(item.qty, product);
    return qty > 0 ? [{ ...product, qty }] : [];
  }), [cart, products]);
  const count = useMemo(() => currentCart.reduce((sum, item) => sum + item.qty, 0), [currentCart]);

  function navigate(nextView) {
    if (!canNavigateTo(role, nextView)) return;
    setView(nextView);
    setCartOpen(false);
    setSearchOpen(false);
    setCheckoutOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function addToCart(product, quantity = 1) {
    if (!canShop) return;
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
    if (!canShop) return;
    setCartOpen(false);
    setCheckoutOpen(true);
  }

  async function handleLogout() {
    setLogoutError("");
    try {
      await logout();
    } catch (error) {
      setLogoutError(error.message);
    }
  }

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
      {logoutError && <div className="container session-error"><p className="alert alert-danger" role="alert">{logoutError}</p></div>}
      <StoreContent role={role} view={view} catalog={catalog} products={products}
        categories={categories} user={user}
        navigate={navigate} saveProduct={saveProduct} removeProduct={removeProduct}
        handleLogout={handleLogout} />
      <StoreOverlays cartOpen={cartOpen} checkoutOpen={checkoutOpen}
        searchOpen={searchOpen} canShop={canShop}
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
