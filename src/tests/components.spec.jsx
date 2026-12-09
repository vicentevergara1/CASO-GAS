import { act } from "react";
import { createRoot } from "react-dom/client";
import { MemoryRouter, Outlet, Route, Routes } from "react-router-dom";
import Navbar from "../features/store/components/StoreNavbar.jsx";
import LoginSection from "../features/auth/LoginSection.jsx";
import HomePage from "../features/store/pages/HomePage.jsx";
import AboutPage from "../features/store/pages/AboutPage.jsx";
import FaqPage from "../features/store/pages/FaqPage.jsx";
import Contact from "../features/store/components/Contact.jsx";
import { AuthContext } from "../features/auth/context/AuthContext.jsx";
import ProtectedRoute, {
  homeForRole,
  resolveRedirect,
} from "../app/ProtectedRoute.jsx";
import {
  isAllowedEmail,
  passwordError,
} from "../features/auth/lib/validation.js";
import ProductCard from "../features/store/components/ProductCard.jsx";
import ProductCatalog from "../features/store/components/ProductCatalog.jsx";
import Cart from "../features/cart/CartDrawer.jsx";
import SearchModal from "../features/search/SearchModal.jsx";
import CheckoutForm from "../features/checkout/CheckoutForm.jsx";
import CheckoutPage from "../features/checkout/pages/CheckoutPage.jsx";
import CheckoutSuccessPage from "../features/checkout/pages/CheckoutSuccessPage.jsx";
import {
  CartProvider,
  useCart,
} from "../features/cart/context/CartContext.jsx";
import { listMyOrders, placeOrder } from "../services/adapters/orders.mock.js";
import {
  PRODUCTS,
  PRODUCTS_STORAGE_KEY,
  CART_STORAGE_KEY,
  createProduct,
  deleteProduct,
  getProductById,
  readCart,
  readProducts,
  saveCart,
  saveProducts,
  updateProduct,
} from "../data/products.js";
import Admin from "../features/admin/AdminPage.jsx";
import AdminConfirmDialog from "../features/admin/components/AdminConfirmDialog.jsx";
import AdminProductList from "../features/admin/components/AdminProductList.jsx";
import AdminContactList from "../features/admin/components/AdminContactList.jsx";
import ContactForm from "../features/contact/components/ContactForm.jsx";
import { validateProductForm } from "../features/admin/lib/productValidation.js";
import {
  isUploadedImage,
  prepareProductImage,
  productImageSource,
} from "../data/productImages.js";
import { ToastProvider, useToast } from "../shared/feedback/ToastContext.jsx";
import * as mockProducts from "../services/adapters/mock.js";
import { listUsers, usersMode } from "../services/users.service.js";
import "./services.spec.jsx";
import "./shared.spec.jsx";

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

describe("Gas El Volcán - pruebas unitarias", () => {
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
    act(() =>
      root.render(
        <MemoryRouter>
          <C {...props} />
        </MemoryRouter>,
      ),
    );
  };

  const fill = (selector, value) => {
    const input = host.querySelector(selector);
    const setter = Object.getOwnPropertyDescriptor(
      window.HTMLInputElement.prototype,
      "value",
    ).set;
    setter.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  };

  const fillTextarea = (selector, value) => {
    const input = host.querySelector(selector);
    const setter = Object.getOwnPropertyDescriptor(
      window.HTMLTextAreaElement.prototype,
      "value",
    ).set;
    setter.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  };

  it("1. Navbar renderiza Gas El Volcán", () => {
    render(Navbar, { cartCount: 0, onCartOpen: () => {}, onSearch: () => {} });
    expect(host.textContent).toContain("Gas El Volcán");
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
    const button = [...host.querySelectorAll("button")].find(
      (x) => x.textContent === "Cilindros",
    );
    act(() => button.click());
    expect(host.querySelectorAll(".product-card").length).toBe(
      PRODUCTS.filter((p) => p.category === "Cilindros").length,
    );
  });

  it("7. Cart muestra el total recibido del contexto", () => {
    render(Cart, {
      items: [{ ...PRODUCTS[0], qty: 2 }],
      total: 13000,
      onClose: () => {},
      onIncrease: () => {},
      onDecrease: () => {},
      onRemove: () => {},
      onCheckout: () => {},
    });
    expect(host.textContent).toContain("$13.000");
    expect(host.textContent).toContain("Ir a pagar");
  });

  it("8. Checkout muestra los datos de entrega y el resumen sin tarjeta", () => {
    render(CheckoutForm, {
      items: [{ ...PRODUCTS[0], qty: 2 }],
      total: 13000,
      onSubmit: () => {},
    });
    expect(host.textContent).toContain("Datos de entrega");
    expect(host.textContent).toContain("Método de pago");
    expect(host.textContent).toContain("$13.000");
    expect(host.textContent).toContain("Finalizar pedido");
    expect(host.querySelector("#checkout-card")).toBeNull();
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
    expect(
      host.querySelector(".search-product-card img").getAttribute("src"),
    ).toContain("5kg.png");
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
    const increase = host.querySelector(
      '[aria-label="Añadir una unidad de Cilindro Gas 5 Kg"]',
    );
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
    const categoryButton = [
      ...host.querySelectorAll(".search-categories button"),
    ].find((button) => button.textContent === "Reguladores");
    act(() => categoryButton.click());
    expect(host.querySelectorAll(".search-product-card").length).toBe(
      PRODUCTS.filter((product) => product.category === "Reguladores").length,
    );
  });

  const storage = () => {
    const data = new Map();
    return {
      getItem: (key) => (data.has(key) ? data.get(key) : null),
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
      name: "Accesorio de prueba",
      category: "Accesorios",
      price: 5500,
      image: "detector.jpg",
      description: "Producto para una prueba",
      featured: false,
    });
    expect(next.length).toBe(PRODUCTS.length + 1);
    expect(next[next.length - 1].name).toBe("Accesorio de prueba");
    expect(getProductById(next, next[next.length - 1].id)).not.toBeNull();
    expect(PRODUCTS.length).toBe(14);
  });

  it("16. CRUD actualiza el precio sin modificar el producto original", () => {
    const next = updateProduct(PRODUCTS, PRODUCTS[0].id, {
      ...PRODUCTS[0],
      price: 7800,
    });
    expect(next[0].price).toBe(7800);
    expect(PRODUCTS[0].price).toBe(6500);
  });

  it("17. CRUD elimina un producto por ID", () => {
    const next = deleteProduct(PRODUCTS, PRODUCTS[0].id);
    expect(next.length).toBe(PRODUCTS.length - 1);
    expect(getProductById(next, PRODUCTS[0].id)).toBeNull();
  });

  it("18. CRUD rechaza productos con precios inválidos", () => {
    expect(() =>
      createProduct(PRODUCTS, { ...PRODUCTS[0], price: -1 }),
    ).toThrow();
  });

  it("19. Persistencia guarda y recupera el catálogo modificado", () => {
    const store = storage();
    const next = updateProduct(PRODUCTS, PRODUCTS[0].id, {
      ...PRODUCTS[0],
      price: 9000,
    });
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
    saveCart(
      [
        { id: PRODUCTS[0].id, qty: 1 },
        { id: "no-existe", qty: 5 },
      ],
      store,
    );
    expect(readCart(PRODUCTS, store)).toEqual([{ id: PRODUCTS[0].id, qty: 1 }]);
  });

  it("22. El panel de administración permite seleccionar un producto para editar", () => {
    render(Admin, {
      products: PRODUCTS,
      onSave: () => {},
      onDelete: () => {},
      onClose: () => {},
    });
    expect(host.textContent).toContain("Administración del catálogo");
    expect(host.textContent).toContain(PRODUCTS[0].name);
    act(() => host.querySelector(".admin-table tbody tr button").click());
    expect(host.querySelector("#admin-name").value).toBe(PRODUCTS[0].name);
    expect(host.querySelector("#admin-price").value).toBe(
      String(PRODUCTS[0].price),
    );
  });

  it("23. Checkout valida los datos de entrega antes de confirmar", () => {
    render(CheckoutForm, {
      items: [{ ...PRODUCTS[0], qty: 1 }],
      total: 6500,
      onSubmit: () => {},
    });
    act(() => host.querySelector('button[type="submit"]').click());
    expect(host.textContent).toContain("Completa todos los datos de entrega.");
  });

  it("24. La ruta de una imagen existente sigue funcionando", () => {
    expect(productImageSource("5kg.png")).toContain("assets/images/5kg.png");
    expect(isUploadedImage("5kg.png")).toBeFalse();
  });

  it("25. Las fotografías subidas se muestran directamente en el catálogo", () => {
    const uploaded = "data:image/webp;base64,YWJj";
    expect(productImageSource(uploaded)).toBe(uploaded);
    render(ProductCard, {
      product: { ...PRODUCTS[0], image: uploaded },
      onAdd: () => {},
    });
    expect(host.querySelector(".product-image").getAttribute("src")).toBe(
      uploaded,
    );
  });

  it("26. La carga de fotografías rechaza archivos que no son imágenes", async () => {
    const file = new File(["contenido"], "archivo.txt", { type: "text/plain" });
    await expectAsync(prepareProductImage(file)).toBeRejectedWithError(
      /JPG, PNG o WEBP/,
    );
  });

  it("27. Una fotografía subida permanece en los datos guardados", () => {
    const uploaded = "data:image/webp;base64,YWJj";
    const next = updateProduct(PRODUCTS, PRODUCTS[0].id, {
      ...PRODUCTS[0],
      image: uploaded,
    });
    const store = storage();
    expect(saveProducts(next, store)).toBeTrue();
    expect(readProducts(store)[0].image).toBe(uploaded);
  });

  it("28. Administración permite elegir archivo y muestra la foto subida al editar", () => {
    const uploaded = "data:image/webp;base64,YWJj";
    const item = { ...PRODUCTS[0], image: uploaded };
    render(Admin, {
      products: [item],
      onSave: () => {},
      onDelete: () => {},
      onClose: () => {},
    });
    expect(
      host.querySelector("#admin-upload").getAttribute("accept"),
    ).toContain("image/png");
    act(() => host.querySelector(".admin-table tbody tr button").click());
    expect(host.querySelector("#admin-image").value).toBe("uploaded");
    expect(host.querySelector(".admin-image-preview").getAttribute("src")).toBe(
      uploaded,
    );
  });

  it("29. El registro valida que las contraseñas coincidan", () => {
    render(LoginSection, {});
    act(() => host.querySelector("#account-tab-register").click());
    act(() => {
      fill("#register-name", "Ana Pérez");
      fill("#register-email", "ana@gmail.com");
      fill("#register-password", "segura123");
      fill("#register-confirm", "diferente123");
    });
    act(() =>
      host.querySelector('#register-form button[type="submit"]').click(),
    );
    expect(host.textContent).toContain("Las contraseñas no coinciden.");
  });

  it("30. El registro exitoso muestra confirmación", async () => {
    render(LoginSection, {
      onRegister: async () => ({ user: { role: "CLIENTE" } }),
    });
    act(() => host.querySelector("#account-tab-register").click());
    act(() => {
      fill("#register-name", "Ana Pérez");
      fill("#register-email", "ana@gmail.com");
      fill("#register-password", "segura123");
      fill("#register-confirm", "segura123");
    });
    act(() => host.querySelector("#register-terms").click());
    await act(async () => {
      host.querySelector('#register-form button[type="submit"]').click();
      await Promise.resolve();
    });
    expect(host.textContent).toContain("Cuenta creada correctamente");
  });

  it("31. La validación de correo exige un dominio permitido", () => {
    expect(isAllowedEmail("ana@gmail.com")).toBeTrue();
    expect(isAllowedEmail("ana@duoc.cl")).toBeTrue();
    expect(isAllowedEmail("ana@profesor.duoc.cl")).toBeTrue();
    expect(isAllowedEmail("ana@correo.cl")).toBeFalse();
    expect(isAllowedEmail(`${"a".repeat(95)}@gmail.com`)).toBeFalse();
  });

  it("32. La contraseña debe tener entre 4 y 10 caracteres", () => {
    expect(passwordError("abc")).toContain("4");
    expect(passwordError("a".repeat(11))).toContain("10");
    expect(passwordError("abcd")).toBe("");
    expect(passwordError("a".repeat(10))).toBe("");
  });

  it("33. Cada rol tiene una ruta de inicio y solo se aceptan rutas internas", () => {
    expect(homeForRole("ADMIN")).toBe("/admin");
    expect(homeForRole("VENDEDOR")).toBe("/admin/pedidos");
    expect(homeForRole("CLIENTE")).toBe("/");
    expect(
      resolveRedirect({ from: { pathname: "/checkout" } }, "CLIENTE"),
    ).toBe("/checkout");
    expect(
      resolveRedirect({ from: { pathname: "//evil.test" } }, "ADMIN"),
    ).toBe("/admin");
  });

  function renderProtected({ status, role, roles = ["ADMIN"] }) {
    root = createRoot(host);
    act(() =>
      root.render(
        <MemoryRouter initialEntries={["/admin"]}>
          <AuthContext.Provider
            value={{ status, user: role ? { role } : null }}
          >
            <Routes>
              <Route
                path="/admin"
                element={
                  <ProtectedRoute roles={roles}>
                    <span>zona-admin</span>
                  </ProtectedRoute>
                }
              />
              <Route path="/login" element={<span>formulario-login</span>} />
              <Route path="/403" element={<span>acceso-denegado</span>} />
            </Routes>
          </AuthContext.Provider>
        </MemoryRouter>,
      ),
    );
  }

  it("34. Sin sesión, una ruta protegida redirige al login", () => {
    renderProtected({ status: "anonymous", role: null });
    expect(host.textContent).toContain("formulario-login");
  });

  it("35. Un rol sin permiso recibe la página 403", () => {
    renderProtected({ status: "authenticated", role: "CLIENTE" });
    expect(host.textContent).toContain("acceso-denegado");
  });

  it("36. Un rol permitido accede al contenido protegido", () => {
    renderProtected({ status: "authenticated", role: "ADMIN" });
    expect(host.textContent).toContain("zona-admin");
  });

  function CartProbe({ product }) {
    const { count, total, add, clear } = useCart();
    return (
      <div>
        <span data-count>{count}</span>
        <span data-total>{total}</span>
        <button type="button" onClick={() => add(product, 2)}>
          Agregar
        </button>
        <button type="button" onClick={clear}>
          Vaciar
        </button>
      </div>
    );
  }

  it("37. CartContext centraliza la cantidad y el total", () => {
    window.localStorage.clear();
    const product = { ...PRODUCTS[0], stock: 5 };
    render(() => (
      <CartProvider products={[product]}>
        <CartProbe product={product} />
      </CartProvider>
    ));
    act(() => host.querySelector("button").click());
    expect(host.querySelector("[data-count]").textContent).toBe("2");
    expect(host.querySelector("[data-total]").textContent).toBe("13000");
    act(() => host.querySelectorAll("button")[1].click());
    expect(host.querySelector("[data-count]").textContent).toBe("0");
  });

  it("38. El pedido mock descuenta stock y queda en mis pedidos", async () => {
    const store = storage();
    const product = { ...PRODUCTS[0], stock: 3 };
    const order = await placeOrder(
      {
        items: [{ id: product.id, qty: 2 }],
        name: "Ana Pérez",
        phone: "+56912345678",
        email: "ana@gmail.com",
        address: "Av. Pajaritos 1234",
        commune: "Maipú",
        paymentMethod: "transfer",
      },
      { storage: store, products: [product] },
    );

    expect(order.total).toBe(13000);
    expect(order.status).toBe("PENDIENTE");
    expect(readProducts(store)[0].stock).toBe(1);

    const orders = await listMyOrders({ storage: store });
    expect(orders.length).toBe(1);
    expect(orders[0].id).toBe(order.id);

    await expectAsync(
      placeOrder(
        {
          items: [{ id: product.id, qty: 2 }],
          name: "Ana Pérez",
          phone: "+56912345678",
          email: "ana@gmail.com",
          address: "Av. Pajaritos 1234",
          commune: "Maipú",
          paymentMethod: "transfer",
        },
        { storage: store },
      ),
    ).toBeRejectedWithError(/Stock insuficiente/);
  });

  it("39. La validación de producto admite precios de hasta dos decimales", () => {
    const form = {
      name: "Producto de prueba",
      category: "Cilindros",
      price: "15000.50",
      stock: "3",
      image: "5kg.png",
      description: "Producto para validar el formulario administrativo.",
    };

    const fields = { ...form, code: "CIL-15" };
    expect(validateProductForm(fields, { requireCode: true })).toEqual({});
    expect(
      validateProductForm({ ...fields, price: "0" }).price,
    ).toBeUndefined();
    expect(
      validateProductForm({ ...fields, price: "15000.555" }).price,
    ).toContain("dos decimales");
    expect(
      validateProductForm({ ...fields, code: "C" }, { requireCode: true }).code,
    ).toContain("código");
  });

  it("40. El listado administrativo pagina los productos", () => {
    const many = Array.from({ length: 10 }, (_, index) => ({
      ...PRODUCTS[0],
      id: `qa-${index}`,
      name: `Producto ${index + 1}`,
      stock: 1,
    }));

    render(AdminProductList, {
      products: many,
      items: many,
      filter: "",
      onFilterChange: () => {},
      onClearFilter: () => {},
      onEdit: () => {},
      onRemove: () => {},
    });

    expect(host.querySelectorAll("tbody tr").length).toBe(8);
    act(() => host.querySelector("#admin-next-page").click());
    expect(host.querySelectorAll("tbody tr").length).toBe(2);
    expect(host.textContent).toContain("Página 2 de 2");
  });

  it("41. El diálogo de confirmación ejecuta la eliminación", () => {
    const onConfirm = jasmine.createSpy("onConfirm");
    render(AdminConfirmDialog, {
      title: "Eliminar producto",
      message: "¿Eliminar el producto de prueba?",
      onCancel: () => {},
      onConfirm,
    });

    act(() => host.querySelector(".btn-danger").click());
    expect(onConfirm).toHaveBeenCalled();
  });

  it("42. Las pestañas de la cuenta se navegan con el teclado", () => {
    render(LoginSection, {});
    const loginTab = host.querySelector("#account-tab-login");
    act(() => loginTab.focus());
    act(() =>
      loginTab.dispatchEvent(
        new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }),
      ),
    );

    expect(
      host.querySelector("#account-tab-register").getAttribute("aria-selected"),
    ).toBe("true");
    expect(document.activeElement).toBe(
      host.querySelector("#account-tab-register"),
    );

    act(() =>
      host
        .querySelector("#account-tab-register")
        .dispatchEvent(
          new KeyboardEvent("keydown", { key: "Home", bubbles: true }),
        ),
    );
    expect(
      host.querySelector("#account-tab-login").getAttribute("aria-selected"),
    ).toBe("true");
  });

  it("43. Checkout marca los campos inválidos y los asocia con su error", () => {
    render(CheckoutForm, {
      items: [{ ...PRODUCTS[0], qty: 1 }],
      total: 6500,
      onSubmit: () => {},
    });

    act(() => host.querySelector('button[type="submit"]').click());
    expect(
      host.querySelector("#checkout-name").getAttribute("aria-invalid"),
    ).toBe("true");
    expect(host.querySelector("#checkout-name-error")).not.toBeNull();
    expect(document.activeElement).toBe(host.querySelector("#checkout-name"));
  });

  function ToastProbe() {
    const { notify } = useToast();
    return (
      <button type="button" onClick={() => notify("Producto guardado")}>
        Notificar
      </button>
    );
  }

  it("44. Las notificaciones se anuncian y se pueden cerrar", () => {
    render(() => (
      <ToastProvider>
        <ToastProbe />
      </ToastProvider>
    ));

    act(() => host.querySelector("button").click());
    expect(host.querySelector(".app-toast").textContent).toContain(
      "Producto guardado",
    );

    act(() => host.querySelector(".app-toast-close").click());
    expect(host.querySelector(".app-toast")).toBeNull();
  });

  function renderCheckout({ product, quantity, onOrderPlaced = () => {} }) {
    saveProducts([product], window.localStorage);
    saveCart([{ id: product.id, qty: quantity }], window.localStorage);
    root = createRoot(host);
    act(() =>
      root.render(
        <MemoryRouter initialEntries={["/checkout"]}>
          <AuthContext.Provider
            value={{
              status: "authenticated",
              user: {
                name: "Ana Pérez",
                email: "ana@gmail.com",
                role: "CLIENTE",
              },
            }}
          >
            <CartProvider products={[product]}>
              <Routes>
                <Route element={<Outlet context={{ onOrderPlaced }} />}>
                  <Route path="/checkout" element={<CheckoutPage />} />
                  <Route
                    path="/checkout/exito"
                    element={<CheckoutSuccessPage />}
                  />
                </Route>
              </Routes>
            </CartProvider>
          </AuthContext.Provider>
        </MemoryRouter>,
      ),
    );
  }

  it("65. Un checkout exitoso vacía el carrito y descuenta stock", async () => {
    window.localStorage.clear();
    const product = { ...PRODUCTS[0], stock: 5 };
    renderCheckout({ product, quantity: 2 });
    act(() => {
      fill("#checkout-phone", "+56912345678");
      fill("#checkout-address", "Av. Pajaritos 1234");
      fill("#checkout-commune", "Maipú");
    });
    await act(async () => {
      host.querySelector('button[type="submit"]').click();
      await new Promise((resolve) => setTimeout(resolve, 30));
    });

    expect(host.textContent).toContain("Pedido confirmado");
    expect(readCart(PRODUCTS, window.localStorage)).toEqual([]);
    expect(readProducts(window.localStorage)[0].stock).toBe(3);
  });

  it("66. Un checkout fallido conserva el carrito y muestra el error", async () => {
    window.localStorage.clear();
    const product = { ...PRODUCTS[0], stock: 1 };
    renderCheckout({ product, quantity: 2 });
    act(() => {
      fill("#checkout-phone", "+56912345678");
      fill("#checkout-address", "Av. Pajaritos 1234");
      fill("#checkout-commune", "Maipú");
    });
    await act(async () => {
      host.querySelector('button[type="submit"]').click();
      await new Promise((resolve) => setTimeout(resolve, 30));
    });

    expect(host.textContent).toContain("Stock insuficiente");
    expect(readCart([product], window.localStorage)).toEqual([
      { id: product.id, qty: 2 },
    ]);
  });

  it("67. El adaptador mock completa el ciclo CRUD del catálogo", async () => {
    window.localStorage.clear();
    const listed = await mockProducts.listProducts();
    expect(listed.length).toBe(PRODUCTS.length);
    expect(listed[0].stock).toBe(100);

    const created = await mockProducts.createProduct({
      name: "Producto adaptador",
      category: "Accesorios",
      price: 5500,
      stock: 4,
      image: "detector.jpg",
      description: "Producto creado desde el adaptador mock.",
      featured: false,
    });
    expect(created.stock).toBe(4);
    expect(await mockProducts.getProduct(created.id)).not.toBeNull();

    const updated = await mockProducts.updateProduct(created.id, {
      ...created,
      price: 7000,
      stock: 6,
    });
    expect(updated.price).toBe(7000);
    expect(updated.stock).toBe(6);

    await mockProducts.deleteProduct(created.id);
    expect(await mockProducts.getProduct(created.id)).toBeNull();
    expect(await mockProducts.getProduct("no-existe")).toBeNull();
  });

  it("68. El servicio de usuarios usa el adaptador mock", async () => {
    expect(usersMode).toBe("mock");
    const users = await listUsers();
    expect(users.length).toBe(3);
    expect(users.map((user) => user.role)).toEqual([
      "ADMIN",
      "VENDEDOR",
      "CLIENTE",
    ]);
  });

  it("69. El formulario de contacto valida campos obligatorios y dominio", () => {
    const onSubmit = jasmine.createSpy("onSubmit");
    render(ContactForm, { onSubmit });
    act(() => host.querySelector('button[type="submit"]').click());
    expect(host.textContent).toContain("Ingresa tu nombre.");
    expect(host.textContent).toContain("Ingresa tu correo electrónico.");
    expect(host.textContent).toContain("Escribe tu consulta.");
    expect(onSubmit).not.toHaveBeenCalled();

    act(() => fill("#contact-email", "ana@outlook.com"));
    act(() => host.querySelector('button[type="submit"]').click());
    expect(host.textContent).toContain(
      "Ingresa un correo @duoc.cl, @profesor.duoc.cl o @gmail.com.",
    );
  });

  it("70. El formulario de contacto envía y confirma la consulta", async () => {
    const onSubmit = jasmine
      .createSpy("onSubmit")
      .and.resolveTo({ id: 7, status: "NUEVO" });
    render(ContactForm, { onSubmit });
    act(() => {
      fill("#contact-name", "Ana Pérez");
      fill("#contact-email", "ANA@GMAIL.COM");
      fillTextarea("#contact-comment", "Consulta por cilindro");
    });
    await act(async () => {
      host.querySelector('button[type="submit"]').click();
      await new Promise((resolve) => setTimeout(resolve, 20));
    });

    expect(onSubmit).toHaveBeenCalled();
    expect(onSubmit.calls.mostRecent().args[0]).toEqual({
      name: "Ana Pérez",
      email: "ana@gmail.com",
      comment: "Consulta por cilindro",
    });
    expect(host.textContent).toContain("Consulta enviada");
    expect(host.textContent).toContain("#7");
  });

  it("71. La bandeja admin muestra los mensajes en solo lectura", () => {
    render(AdminContactList, {
      data: {
        content: [
          {
            id: 1,
            name: "Ana Pérez",
            email: "ana@gmail.com",
            comment: "Consulta por cilindro",
            createdAt: "2026-12-08T03:00:00Z",
            status: "NUEVO",
          },
        ],
        page: 0,
        totalPages: 1,
        totalElements: 1,
      },
      loading: false,
      error: "",
      onRetry: () => {},
      onPageChange: () => {},
    });
    expect(host.textContent).toContain("Ana Pérez");
    expect(host.textContent).toContain("ana@gmail.com");
    expect(host.textContent).toContain("Consulta por cilindro");
    expect(host.textContent).toContain("NUEVO");
  });

  it("72. La portada oculta el formulario de cuenta cuando hay sesión", () => {
    const outletContext = {
      products: [],
      loading: false,
      error: null,
      onRetry: () => {},
      add: () => {},
      openSearch: () => {},
    };
    const view = (status) => (
      <MemoryRouter>
        <AuthContext.Provider value={{ status }}>
          <Routes>
            <Route element={<Outlet context={outletContext} />}>
              <Route index element={<HomePage />} />
            </Route>
          </Routes>
        </AuthContext.Provider>
      </MemoryRouter>
    );

    root = createRoot(host);
    act(() => root.render(view("authenticated")));
    expect(host.textContent).not.toContain("Ingresa a tu cuenta");

    act(() => root.render(view("anonymous")));
    expect(host.textContent).toContain("Ingresa a tu cuenta");
  });

  it("73. La portada muestra la tarjeta de ayuda y no repite las secciones", () => {
    const outletContext = {
      products: [],
      loading: false,
      error: null,
      onRetry: () => {},
      add: () => {},
      openSearch: () => {},
    };

    root = createRoot(host);
    act(() =>
      root.render(
        <MemoryRouter>
          <AuthContext.Provider value={{ status: "authenticated" }}>
            <Routes>
              <Route element={<Outlet context={outletContext} />}>
                <Route index element={<HomePage />} />
              </Route>
            </Routes>
          </AuthContext.Provider>
        </MemoryRouter>,
      ),
    );

    expect(host.querySelector("#nosotros")).toBeNull();
    expect(host.querySelector("#faq")).toBeNull();
    expect(host.querySelector("#home-help-title").textContent).toContain(
      "¿Tienes dudas?",
    );
    const hrefs = [...host.querySelectorAll("a")].map((link) =>
      link.getAttribute("href"),
    );
    expect(hrefs).toContain("/faq");
    expect(hrefs).toContain("/contacto");
  });

  it("74. La página de nosotros muestra el contenido con un h1", () => {
    render(AboutPage);
    expect(host.querySelector("h1").textContent).toContain(
      "Sobre Gas El Volcán",
    );
    expect(host.querySelector("#nosotros")).not.toBeNull();
  });

  it("75. La página de preguntas frecuentes usa un h1 y conserva el acordeón", () => {
    render(FaqPage);
    expect(host.querySelector("h1").textContent).toContain(
      "Preguntas frecuentes",
    );
    expect(host.querySelectorAll(".faq-item").length).toBe(4);
    expect(
      host.querySelector(".faq-question").getAttribute("aria-expanded"),
    ).toBe("true");
    const backLink = host.querySelector(".faq-back-link");
    expect(backLink).not.toBeNull();
    expect(backLink.textContent).toContain("Volver al inicio");
    expect(backLink.getAttribute("href")).toBe("/");
  });

  it("76. El navbar y el pie de página enlazan la ruta /faq", () => {
    render(() => (
      <>
        <Navbar cartCount={0} onCartOpen={() => {}} onSearch={() => {}} />
        <Contact />
      </>
    ));
    const faqLinks = [...host.querySelectorAll("a")].filter(
      (link) => link.textContent.trim() === "Preguntas frecuentes",
    );
    expect(faqLinks.length).toBe(2);
    faqLinks.forEach((link) => expect(link.getAttribute("href")).toBe("/faq"));
  });

  it("77. El botón Volver arriba enfoca el contenido y hace scroll al inicio", () => {
    const scrollSpy = spyOn(window, "scrollTo");
    render(() => (
      <>
        <main id="contenido-principal" tabIndex={-1} />
        <Contact />
      </>
    ));
    const topButton = [...host.querySelectorAll("button")].find(
      (button) => button.textContent.trim() === "Volver arriba",
    );
    expect(topButton).not.toBeUndefined();

    act(() => topButton.click());

    expect(document.activeElement).toBe(
      host.querySelector("#contenido-principal"),
    );
    expect(scrollSpy).toHaveBeenCalledWith({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  });
});
