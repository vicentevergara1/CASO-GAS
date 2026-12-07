import Cart from "./Cart.jsx";
import Checkout from "./Checkout.jsx";
import SearchModal from "./SearchModal.jsx";

export default function StoreOverlays({
  cartOpen, checkoutOpen, searchOpen, canShop,
  cart, products, user, query, setQuery,
  onCartClose, onCheckoutClose, onSearchClose,
  onQuantityChange, onRemove, onCheckout, onFinish, onAdd,
}) {
  return (
    <>
      {cartOpen && canShop && (
        <Cart items={cart} onClose={onCartClose}
          onIncrease={(id) => onQuantityChange(id, 1, products.find((product) => product.id === id))}
          onDecrease={(id) => onQuantityChange(id, -1, products.find((product) => product.id === id))}
          onRemove={onRemove} onCheckout={onCheckout} />
      )}
      {checkoutOpen && canShop && (
        <Checkout items={cart} user={user} onClose={onCheckoutClose} onFinish={onFinish} />
      )}
      {searchOpen && canShop && (
        <>
          <div className="modal-backdrop show" onClick={onSearchClose} />
          <SearchModal products={products} query={query} setQuery={setQuery}
            onAdd={onAdd} onClose={onSearchClose} />
        </>
      )}
    </>
  );
}
