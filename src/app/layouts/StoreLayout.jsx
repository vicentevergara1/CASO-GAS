import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import StoreNavbar from "../../features/store/components/StoreNavbar.jsx";
import { useAuth } from "../../features/auth/context/AuthContext.jsx";
import Contact from "../../features/store/components/Contact.jsx";
import CartDrawer from "../../features/cart/CartDrawer.jsx";
import SearchModal from "../../features/search/SearchModal.jsx";

export default function StoreLayout({
  products,
  loading,
  error,
  onRetry,
  cartItems,
  cartCount,
  onAddToCart,
  onChangeQuantity,
  onRemoveFromCart,
}) {
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { user, logout } = useAuth();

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
    onAddToCart(product, quantity);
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
            add,
            openCart,
            openSearch,
          }}
        />
      </main>
      <Contact />

      {cartOpen && (
        <CartDrawer
          items={cartItems}
          onClose={() => setCartOpen(false)}
          onIncrease={(id) => onChangeQuantity(id, 1)}
          onDecrease={(id) => onChangeQuantity(id, -1)}
          onRemove={onRemoveFromCart}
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
