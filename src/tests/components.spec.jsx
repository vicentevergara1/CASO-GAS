import React, { act } from "react";
import { createRoot } from "react-dom/client";
import App from "../App.jsx";
import Navbar from "../components/Navbar.jsx";
import ProductCard from "../components/ProductCard.jsx";
import ProductCatalog from "../components/ProductCatalog.jsx";
import Cart from "../components/Cart.jsx";
import StoreContent from "../components/StoreContent.jsx";
import StoreOverlays from "../components/StoreOverlays.jsx";
import SearchModal from "../components/SearchModal.jsx";
import Checkout from "../components/Checkout.jsx";
import {
  PRODUCTS, PRODUCTS_STORAGE_KEY,
  createProduct, deleteProduct, getProductById, readProducts,
  saveProducts, updateProduct,
} from "./fixtures/legacyProducts.js";
import { CART_STORAGE_KEY, readCart, saveCart } from "../data/cartStorage.js";
import Admin from "../components/Admin.jsx";
import { validateAccountForm } from "../validation/accountValidation.js";
import { validateProductForm } from "../validation/productValidation.js";
import {isUploadedImage, prepareProductImage, productImageSource} from "../data/productImages.js";

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

describe("Gas El Volcan - pruebas unitarias", () => {
  let host, root;

  beforeEach(() => {
    host = document.createElement("div");
    document.body.appendChild(host);
  });

  afterEach(() => {
    if (root) act(() => root.unmount());
    host.remove();
  });

  const render = (C, props) => {
    root = createRoot(host);
    act(() => root.render(<C {...props} />));
  };

  it("1. Navbar renderiza El Volcan", () => {
    render(Navbar, { cartCount: 0, onCartOpen: () => {}, onSearch: () => {} });
    expect(host.textContent).toContain("El Volcán");
  });

  it("2. Navbar recibe cartCount por props", () => {
    render(Navbar, { cartCount: 3, onCartOpen: () => {}, onSearch: () => {} });
    expect(host.textContent).toContain("3");
  });

  it("3. ProductCard muestra datos recibidos por props", () => {
    render(ProductCard, { product: PRODUCTS[0], onAdd: () => {} });
    expect(host.textContent).toContain(PRODUCTS[0].name);
    expect(host.textContent).toContain("$6.500");
  });

  it("4. ProductCard ejecuta onAdd", () => {
    let called = false;
    render(ProductCard, { product: PRODUCTS[0], onAdd: () => (called = true) });
    act(() => host.querySelector("button").click());
    expect(called).toBeTrue();
  });

  it("5. ProductCatalog renderiza el catalogo", () => {
    render(ProductCatalog, { products: PRODUCTS, onAdd: () => {} });
    expect(host.querySelectorAll(".product-card").length).toBe(PRODUCTS.length);
  });

  it("6. ProductCatalog cambia su estado al seleccionar categoria", () => {
    render(ProductCatalog, { products: PRODUCTS, onAdd: () => {} });
    const button = [...host.querySelectorAll("button")].find((x) => x.textContent === "Cilindros");
    act(() => button.click());
    expect(host.querySelectorAll(".product-card").length).toBe(
        PRODUCTS.filter((p) => p.category === "Cilindros").length
    );
  });

  it("7. Cart calcula el total", () => {
    render(Cart, {
      items: [{ ...PRODUCTS[0], qty: 2 }],
      onClose: () => {},
      onIncrease: () => {},
      onDecrease: () => {},
      onRemove: () => {},
      onCheckout: () => {},
    });
    expect(host.textContent).toContain("$13.000");
    expect(host.textContent).toContain("Registrar pedido");
  });

  it("8. Checkout muestra los datos de entrega y el resumen", () => {
    render(Checkout, {
      items: [{ ...PRODUCTS[0], qty: 2 }],
      onClose: () => {},
      onFinish: () => {},
    });
    expect(host.textContent).toContain("Datos de entrega");
    expect(host.textContent).toContain("$13.000");
    expect(host.textContent).toContain("Registrar pedido");
    expect(host.querySelector("#checkout-card")).toBeNull();
    expect(host.querySelector("#checkout-expiry")).toBeNull();
    expect(host.querySelector("#checkout-cvv")).toBeNull();
  });

  it("9. SearchModal muestra coincidencias", () => {
    render(SearchModal, {
      products: PRODUCTS,
      query: "regulador",
      setQuery: () => {},
      onClose: () => {},
    });
    expect(host.textContent.toLowerCase()).toContain("regulador");
  });

  it("10. SearchModal informa cuando no hay resultados", () => {
    render(SearchModal, {
      products: PRODUCTS,
      query: "xyz-no-existe",
      setQuery: () => {},
      onClose: () => {},
    });
    expect(host.textContent).toContain("Sin resultados.");
  });

  it("11. SearchModal muestra imagen, precio y controles del carrito", () => {
    render(SearchModal, {
      products: PRODUCTS,
      query: "cilindro 5",
      setQuery: () => {},
      onAdd: () => {},
      onClose: () => {},
    });
    expect(host.querySelectorAll(".search-product-card").length).toBe(1);
    expect(host.querySelector(".search-product-card img").getAttribute("src")).toContain("5kg.png");
    expect(host.textContent).toContain("$6.500");
    expect(host.querySelector(".search-add-button")).not.toBeNull();
  });

  it("12. SearchModal agrega al carrito la cantidad elegida", () => {
    let selectedProduct = null;
    let selectedQuantity = 0;
    render(SearchModal, {
      products: PRODUCTS,
      query: "cilindro 5",
      setQuery: () => {},
      onAdd: (product, quantity) => {
        selectedProduct = product;
        selectedQuantity = quantity;
      },
      onClose: () => {},
    });
    const increase = host.querySelector('[aria-label="Añadir una unidad de Cilindro Gas 5 Kg"]');
    act(() => increase.click());
    act(() => increase.click());
    act(() => host.querySelector(".search-add-button").click());
    expect(selectedProduct.id).toBe(PRODUCTS[0].id);
    expect(selectedQuantity).toBe(3);
  });

  it("13. SearchModal filtra por categoría y permite volver a ver todo", () => {
    render(SearchModal, {
      products: PRODUCTS,
      query: "",
      setQuery: () => {},
      onAdd: () => {},
      onClose: () => {},
    });
    const categoryButton = [...host.querySelectorAll(".search-categories button")]
        .find((button) => button.textContent === "Reguladores");
    act(() => categoryButton.click());
    expect(host.querySelectorAll(".search-product-card").length).toBe(
        PRODUCTS.filter((product) => product.category === "Reguladores").length
    );
  });


  const storage = () => {
    const data = new Map();
    return {
      getItem: (key) => data.has(key) ? data.get(key) : null,
      setItem: (key, value) => data.set(key, value),
    };
  };

  it("14. La lectura del catálogo usa los productos iniciales sin datos guardados", () => {
    const products = readProducts(storage());
    expect(products.length).toBe(PRODUCTS.length);
    expect(products).not.toBe(PRODUCTS);
  });

  it("15. CRUD crea un producto con identificador único", () => {
    const next = createProduct(PRODUCTS, {
      name: "Accesorio de prueba", category: "Accesorios", price: 5500,
      image: "detector.jpg", description: "Producto para una prueba", featured: false,
    });
    expect(next.length).toBe(PRODUCTS.length + 1);
    expect(next[next.length - 1].name).toBe("Accesorio de prueba");
    expect(getProductById(next, next[next.length - 1].id)).not.toBeNull();
    expect(PRODUCTS.length).toBe(14);
  });

  it("16. CRUD actualiza el precio sin modificar el producto original", () => {
    const next = updateProduct(PRODUCTS, PRODUCTS[0].id, { ...PRODUCTS[0], price: 7800 });
    expect(next[0].price).toBe(7800);
    expect(PRODUCTS[0].price).toBe(6500);
  });

  it("17. CRUD elimina un producto por ID", () => {
    const next = deleteProduct(PRODUCTS, PRODUCTS[0].id);
    expect(next.length).toBe(PRODUCTS.length - 1);
    expect(getProductById(next, PRODUCTS[0].id)).toBeNull();
  });

  it("18. CRUD rechaza productos con precios inválidos", () => {
    expect(() => createProduct(PRODUCTS, { ...PRODUCTS[0], price: -1 })).toThrow();
  });

  it("19. Persistencia guarda y recupera el catálogo modificado", () => {
    const store = storage();
    const next = updateProduct(PRODUCTS, PRODUCTS[0].id, { ...PRODUCTS[0], price: 9000 });
    expect(saveProducts(next, store)).toBeTrue();
    expect(store.getItem(PRODUCTS_STORAGE_KEY)).toContain("9000");
    expect(readProducts(store)[0].price).toBe(9000);
  });

  it("20. Persistencia conserva la cantidad del carrito", () => {
    const store = storage();
    expect(saveCart([{ id: PRODUCTS[0].id, qty: 3 }], store)).toBeTrue();
    expect(store.getItem(CART_STORAGE_KEY)).toContain("qty");
    expect(readCart(PRODUCTS, store)).toEqual([{ id: PRODUCTS[0].id, qty: 3 }]);
  });

  it("21. El carrito ignora productos eliminados del catálogo", () => {
    const store = storage();
    saveCart([{ id: PRODUCTS[0].id, qty: 1 }, { id: "no-existe", qty: 5 }], store);
    expect(readCart(PRODUCTS, store)).toEqual([{ id: PRODUCTS[0].id, qty: 1 }]);
  });

  it("22. El panel de administración permite seleccionar un producto para editar", () => {
    render(Admin, { products: PRODUCTS, onSave: () => {}, onDelete: () => {}, onClose: () => {} });
    expect(host.textContent).toContain("Administración del catálogo");
    expect(host.textContent).toContain(PRODUCTS[0].name);
    act(() => host.querySelector(".admin-list-item button").click());
    expect(host.querySelector("#admin-name").value).toBe(PRODUCTS[0].name);
    expect(host.querySelector("#admin-price").value).toBe(String(PRODUCTS[0].price));
  });

  it("23. Checkout valida los datos antes de enviar el pedido al backend", async () => {
    let called = false;
    render(Checkout, {
      items: [{ ...PRODUCTS[0], qty: 1 }],
      onClose: () => {},
      onFinish: () => { called = true; },
    });
    await act(async () => {
      host.querySelector("form").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    });
    expect(host.textContent).toContain("Completa todos los datos de entrega.");
    expect(called).toBeFalse();
  });

  it("24. La ruta de una imagen existente sigue funcionando", () => {
    expect(productImageSource("5kg.png")).toContain("assets/images/5kg.png");
    expect(isUploadedImage("5kg.png")).toBeFalse();
  });

  it("25. Las fotografías subidas se muestran directamente en el catálogo", () => {
    const uploaded = "data:image/webp;base64,YWJj";
    expect(productImageSource(uploaded)).toBe(uploaded);
    render(ProductCard, { product: { ...PRODUCTS[0], image: uploaded }, onAdd: () => {} });
    expect(host.querySelector(".product-image").getAttribute("src")).toBe(uploaded);
  });

  it("26. La carga de fotografías rechaza archivos que no son imágenes", async () => {
    const file = new File(["contenido"], "archivo.txt", { type: "text/plain" });
    await expectAsync(prepareProductImage(file)).toBeRejectedWithError(/JPG, PNG o WEBP/);
  });

  it("27. Una fotografía subida permanece en los datos guardados", () => {
    const uploaded = "data:image/webp;base64,YWJj";
    const next = updateProduct(PRODUCTS, PRODUCTS[0].id, { ...PRODUCTS[0], image: uploaded });
    const store = storage();
    expect(saveProducts(next, store)).toBeTrue();
    expect(readProducts(store)[0].image).toBe(uploaded);
  });

  it("28. Administración permite elegir archivo y muestra la foto subida al editar", () => {
    const uploaded = "data:image/webp;base64,YWJj";
    const item = { ...PRODUCTS[0], image: uploaded };
    render(Admin, { products: [item], onSave: () => {}, onDelete: () => {}, onClose: () => {} });
    expect(host.querySelector("#admin-upload").getAttribute("accept")).toContain("image/png");
    act(() => host.querySelector(".admin-list-item button").click());
    expect(host.querySelector("#admin-image").value).toBe("uploaded");
    expect(host.querySelector(".admin-image-preview").getAttribute("src")).toBe(uploaded);
  });

  it("29. El menú de vendedor solo ofrece productos y pedidos", () => {
    render(Navbar, {
      user: { name: "Vendedor de prueba", role: "VENDEDOR" },
      onViewChange: () => {},
      onLogout: () => {},
    });
    expect(host.textContent).toContain("Productos");
    expect(host.textContent).toContain("Pedidos");
    expect(host.textContent).toContain("Cerrar sesión");
    expect(host.textContent).not.toContain("Carrito");
    expect(host.textContent).not.toContain("Administración");
    expect(host.textContent).not.toContain("Buscar");
  });

  it("30. ProductCard en modo solo lectura no muestra agregar al carrito", () => {
    render(ProductCard, { product: PRODUCTS[0], readOnly: true });
    expect(host.textContent).toContain("Ver detalle");
    expect(host.textContent).not.toContain("Agregar");
  });

  it("31. Registro requiere correo válido y contraseña segura", () => {
    const data = { mode: "register", name: "Ana Pérez", email: "ana@gmail.com", password: "12345678" };
    expect(validateAccountForm(data)).toBe("");
    expect(validateAccountForm({ ...data, email: "no-valido" })).toContain("correo");
    expect(validateAccountForm({ ...data, password: "123" })).toContain("8");
  });

  it("32. Administración impide guardar datos inválidos", () => {
    const data = { name: "Cilindro", category: "Cilindros", price: "5000", stock: "5", image: "5kg.png", description: "Producto" };
    expect(validateProductForm(data, ["Cilindros"])).toBe("");
    expect(validateProductForm({ ...data, price: "0" }, ["Cilindros"])).toContain("precio");
    expect(validateProductForm({ ...data, stock: "-1" }, ["Cilindros"])).toContain("stock");
  });

  it("33. Inicio de sesión no bloquea cuentas preexistentes", () => {
    expect(validateAccountForm({ mode: "login", email: "admin@empresa.cl", password: "clave" })).toBe("");
  });

  it("34. Vendedor ve el catálogo sin herramientas administrativas", () => {
    render(StoreContent, {
      role: "VENDEDOR", view: "products",
      catalog: <div data-testid="catalogo-solo-lectura">Catálogo disponible</div>,
      products: PRODUCTS, categories: [],
    });
    expect(host.textContent).toContain("Vista de vendedor");
    expect(host.textContent).toContain("Catálogo disponible");
    expect(host.textContent).not.toContain("Administrar usuarios");
  });

  it("35. Los modales se ocultan para perfiles sin permiso de compra", () => {
    render(StoreOverlays, {
      cartOpen: true, checkoutOpen: false, searchOpen: false, canShop: false,
      cart: [{ ...PRODUCTS[0], qty: 1 }], products: PRODUCTS,
    });
    expect(host.querySelector(".cart-overlay")).toBeNull();
    expect(host.textContent).not.toContain("Registrar pedido");
  });

  it("36. Checkout se cierra para perfiles que no pueden comprar", () => {
    render(StoreOverlays, {
      cartOpen: false, checkoutOpen: true, searchOpen: false, canShop: false,
      cart: [{ ...PRODUCTS[0], qty: 1 }], products: PRODUCTS,
      user: { role: "REPARTIDOR" },
    });
    expect(host.textContent).not.toContain("Registrar pedido");
    expect(host.querySelector(".checkout-overlay")).toBeNull();
  });

  it("Solo monta el acceso público cuando la renovación responde 401", async () => {
    const fetch = spyOn(globalThis, "fetch").and.resolveTo(Response.json(
      { error: "Sesión no disponible" }, { status: 401 }
    ));
    await act(async () => render(App));
    expect(host.querySelector("#account-email")).not.toBeNull();
    expect(host.querySelector(".store-navbar")).toBeNull();
    expect(host.querySelector("#productos")).toBeNull();
    expect(fetch.calls.count()).toBe(1);
    expect(fetch.calls.first().args[0]).toMatch(/\/auth\/refresh$/);
  });
});
