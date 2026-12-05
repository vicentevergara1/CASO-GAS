import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import { Route, Routes } from "react-router-dom";
import ProtectedRoute, { AnonymousRoute } from "./ProtectedRoute.jsx";
import {
  createProduct,
  deleteProduct,
  readCart,
  readProducts,
  saveCart,
  saveProducts,
  updateProduct,
} from "../data/products.js";
import { listProducts, productsMode } from "../services/products.service.js";
import ScrollToTop from "./ScrollToTop.jsx";
import StoreLayout from "./layouts/StoreLayout.jsx";
import AdminLayout from "./layouts/AdminLayout.jsx";
import HomePage from "../features/store/pages/HomePage.jsx";
import ProductsPage from "../features/store/pages/ProductsPage.jsx";
import ProductDetailPage from "../features/store/pages/ProductDetailPage.jsx";
import CategoryPage from "../features/store/pages/CategoryPage.jsx";
import AccountPage from "../features/store/pages/AccountPage.jsx";
import InfoPage from "../features/store/pages/InfoPage.jsx";
import CheckoutPage from "../features/checkout/pages/CheckoutPage.jsx";
import CheckoutSuccessPage from "../features/checkout/pages/CheckoutSuccessPage.jsx";
import CheckoutErrorPage from "../features/checkout/pages/CheckoutErrorPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import ForbiddenPage from "./pages/ForbiddenPage.jsx";

const AdminDashboardPage = lazy(
  () => import("../features/admin/pages/AdminDashboardPage.jsx"),
);
const AdminProductsPage = lazy(
  () => import("../features/admin/pages/AdminProductsPage.jsx"),
);
const AdminUsersPage = lazy(
  () => import("../features/admin/pages/AdminUsersPage.jsx"),
);
const AdminOrdersPage = lazy(
  () => import("../features/admin/pages/AdminOrdersPage.jsx"),
);

function RouteFallback() {
  return (
    <div className="container py-5 text-center" role="status">
      <span className="spinner-border text-primary" aria-hidden="true" />
      <p className="mt-3 mb-0">Cargando sección...</p>
    </div>
  );
}

function withSuspense(element) {
  return <Suspense fallback={<RouteFallback />}>{element}</Suspense>;
}

export default function App() {
  const [products, setProducts] = useState(() =>
    productsMode === "mock" ? readProducts() : [],
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [requestKey, setRequestKey] = useState(0);
  const [cart, setCart] = useState(() => readCart(readProducts()));

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    listProducts({ signal: controller.signal })
      .then((data) => {
        if (active) setProducts(data);
      })
      .catch((reason) => {
        if (reason?.code === "ABORTED") return;
        if (active)
          setError(reason?.message || "No se pudo cargar el catálogo.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [requestKey]);

  const currentCart = useMemo(
    () =>
      cart.flatMap((item) => {
        const product = products.find((entry) => entry.id === item.id);
        return product ? [{ ...product, qty: item.qty }] : [];
      }),
    [cart, products],
  );
  const cartCount = useMemo(
    () => currentCart.reduce((sum, item) => sum + item.qty, 0),
    [currentCart],
  );

  useEffect(() => {
    saveCart(cart);
  }, [cart]);

  const addToCart = (product, quantity = 1) => {
    const amount = Math.max(1, Math.floor(Number(quantity) || 1));
    setCart((current) => {
      const found = current.find((item) => item.id === product.id);
      return found
        ? current.map((item) =>
            item.id === product.id ? { ...item, qty: item.qty + amount } : item,
          )
        : [...current, { id: product.id, qty: amount }];
    });
  };

  const changeQuantity = (id, change) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + change } : item,
        )
        .filter((item) => item.qty > 0),
    );
  };

  const removeFromCart = (id) => {
    setCart((current) => current.filter((item) => item.id !== id));
  };

  const saveProduct = (fields, id) => {
    if (productsMode === "real") {
      throw new Error(
        "El catálogo real es de solo lectura en esta fase. La edición se conectará al backend en la Fase 4.",
      );
    }
    const next = id
      ? updateProduct(products, id, fields)
      : createProduct(products, fields);
    if (!saveProducts(next)) {
      throw new Error(
        "No hay espacio disponible para guardar la foto en este navegador. Intenta con otra imagen.",
      );
    }
    setProducts(next);
  };

  const retryProducts = () => {
    setLoading(true);
    setError(null);
    setRequestKey((key) => key + 1);
  };

  const removeProduct = (id) => {
    if (productsMode === "real") {
      throw new Error(
        "El catálogo real es de solo lectura en esta fase. La eliminación se conectará al backend en la Fase 4.",
      );
    }
    const next = deleteProduct(products, id);
    if (!saveProducts(next)) {
      throw new Error("No se pudo guardar el cambio en este navegador.");
    }
    setProducts(next);
    setCart((current) => current.filter((item) => item.id !== id));
  };

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route
          element={
            <StoreLayout
              products={products}
              loading={loading}
              error={error}
              onRetry={retryProducts}
              cartItems={currentCart}
              cartCount={cartCount}
              onAddToCart={addToCart}
              onChangeQuantity={changeQuantity}
              onRemoveFromCart={removeFromCart}
            />
          }
        >
          <Route index element={<HomePage />} />
          <Route path="productos" element={<ProductsPage />} />
          <Route path="productos/:id" element={<ProductDetailPage />} />
          <Route path="categorias/:slug" element={<CategoryPage />} />
          <Route
            path="ofertas"
            element={
              <InfoPage
                eyebrow="Ofertas"
                title="Ofertas de la semana"
                lead="Promociones para tu hogar y tu negocio."
              >
                <p className="mb-0">
                  Las ofertas se cargarán desde el backend en una próxima fase.
                  Mientras tanto, revisa el catálogo completo.
                </p>
              </InfoPage>
            }
          />
          <Route
            path="nosotros"
            element={
              <InfoPage
                eyebrow="Nosotros"
                title="Gas El Volcán"
                lead="Distribución de gas con atención cercana."
              >
                <p className="mb-0">
                  Somos una distribuidora local de cilindros, mangueras,
                  reguladores y accesorios. Esta sección se ampliará con la
                  historia del negocio.
                </p>
              </InfoPage>
            }
          />
          <Route
            path="blog"
            element={
              <InfoPage
                eyebrow="Blog"
                title="Noticias y consejos"
                lead="Información útil sobre el uso seguro del gas."
              />
            }
          />
          <Route
            path="blog/:slug"
            element={
              <InfoPage
                eyebrow="Blog"
                title="Artículo"
                lead="El detalle del artículo se conectará al contenido del backend."
              />
            }
          />
          <Route
            path="contacto"
            element={
              <InfoPage
                eyebrow="Contacto"
                title="Hablemos"
                lead="Cuéntanos qué necesitas y te orientamos."
              >
                <p>
                  Escríbenos a{" "}
                  <a href="mailto:contacto@gaselvolcan.cl">
                    contacto@gaselvolcan.cl
                  </a>
                  . El formulario conectado a la API se implementará en una fase
                  posterior.
                </p>
              </InfoPage>
            }
          />
          <Route
            path="login"
            element={
              <AnonymousRoute>
                <AccountPage mode="login" />
              </AnonymousRoute>
            }
          />
          <Route
            path="registro"
            element={
              <AnonymousRoute>
                <AccountPage mode="register" />
              </AnonymousRoute>
            }
          />
          <Route
            path="checkout"
            element={
              <ProtectedRoute roles={["CLIENTE", "ADMIN"]}>
                <CheckoutPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="checkout/exito"
            element={
              <ProtectedRoute roles={["CLIENTE", "ADMIN"]}>
                <CheckoutSuccessPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="checkout/error"
            element={
              <ProtectedRoute roles={["CLIENTE", "ADMIN"]}>
                <CheckoutErrorPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="403"
            element={
              <ProtectedRoute>
                <ForbiddenPage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        <Route
          path="admin"
          element={
            <ProtectedRoute roles={["ADMIN", "VENDEDOR"]}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route
            index
            element={
              <ProtectedRoute roles={["ADMIN"]}>
                {withSuspense(<AdminDashboardPage />)}
              </ProtectedRoute>
            }
          />
          <Route
            path="productos"
            element={
              <ProtectedRoute roles={["ADMIN"]}>
                {withSuspense(
                  <AdminProductsPage
                    products={products}
                    onSave={saveProduct}
                    onDelete={removeProduct}
                  />,
                )}
              </ProtectedRoute>
            }
          />
          <Route
            path="productos/nuevo"
            element={
              <ProtectedRoute roles={["ADMIN"]}>
                {withSuspense(
                  <AdminProductsPage
                    products={products}
                    onSave={saveProduct}
                    onDelete={removeProduct}
                  />,
                )}
              </ProtectedRoute>
            }
          />
          <Route
            path="productos/:id/editar"
            element={
              <ProtectedRoute roles={["ADMIN"]}>
                {withSuspense(
                  <AdminProductsPage
                    products={products}
                    onSave={saveProduct}
                    onDelete={removeProduct}
                  />,
                )}
              </ProtectedRoute>
            }
          />
          <Route
            path="usuarios"
            element={
              <ProtectedRoute roles={["ADMIN"]}>
                {withSuspense(<AdminUsersPage />)}
              </ProtectedRoute>
            }
          />
          <Route
            path="pedidos"
            element={
              <ProtectedRoute roles={["ADMIN", "VENDEDOR"]}>
                {withSuspense(<AdminOrdersPage />)}
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  );
}
