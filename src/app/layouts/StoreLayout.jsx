import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import StoreNavbar from "../../features/store/components/StoreNavbar.jsx";
import { useAuth } from "../../features/auth/context/AuthContext.jsx";
import { useCart } from "../../features/cart/context/CartContext.jsx";
import Contact from "../../features/store/components/Contact.jsx";
import CartDrawer from "../../features/cart/CartDrawer.jsx";
import SearchModal from "../../features/search/SearchModal.jsx";
import Icon from "../../shared/components/Icon.jsx";

export default function StoreLayout({
  products,
  loading,
  error,
  onRetry,
  onOrderPlaced,
}) {
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const {
    items: cartItems,
    count: cartCount,
    total: cartTotal,
    add: addToCart,
    changeQuantity,
    remove: removeFromCart,
  } = useCart();

  const openCart = () => {
    setSearchOpen(false);
    setCartOpen(true);
  };

  const openSearch = () => {
    setCartOpen(false);
    setSearchOpen(true);
  };

  const closeSearch = () => {
    setSearchOpen(false);
    setQuery("");
  };

  const add = (product, quantity = 1) => {
    addToCart(product, quantity);
    closeSearch();
    setCartOpen(true);
  };

  const startCheckout = () => {
    setCartOpen(false);
    navigate("/checkout");
  };
  const handleLogout = async () => {
    try {
      await logout();
    } catch {
      // La sesión local ya se limpió en AuthProvider.
    } finally {
      navigate("/");
    }
  };

  return (
    <div className="store-shell">
      <a className="skip-link" href="#contenido-principal">
        Saltar al contenido principal
      </a>
      <StoreNavbar
        cartCount={cartCount}
        onCartOpen={openCart}
        onSearch={openSearch}
        user={user}
        onLogout={handleLogout}
      />

      <main id="contenido-principal" tabIndex={-1}>
        <Outlet
          context={{
            products,
            loading,
            error,
            onRetry,
            cartItems,
            cartTotal,
            add,
            openCart,
            openSearch,
            onOrderPlaced,
          }}
        />
      </main>
      <Contact />

      {!cartOpen && (
        <button
          type="button"
          className="cart-fab"
          onClick={openCart}
          aria-label={`Abrir carrito, ${cartCount} ${cartCount === 1 ? "producto" : "productos"}`}
          aria-haspopup="dialog"
        >
          <Icon name="cart" size={24} />
          {cartCount > 0 && (
            <span className="cart-fab-count" aria-hidden="true">
              {cartCount}
            </span>
          )}
        </button>
      )}

      {cartOpen && (
        <CartDrawer
          items={cartItems}
          total={cartTotal}
          onClose={() => setCartOpen(false)}
          onIncrease={(id) => changeQuantity(id, 1)}
          onDecrease={(id) => changeQuantity(id, -1)}
          onRemove={removeFromCart}
          onCheckout={startCheckout}
        />
      )}

      {searchOpen && (
        <SearchModal
          products={products}
          query={query}
          setQuery={setQuery}
          onAdd={add}
          onClose={closeSearch}
        />
      )}
    </div>
  );
}
