import { lazy, Suspense, useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import ProtectedRoute, { AnonymousRoute } from "./ProtectedRoute.jsx";
import { useAuth } from "../features/auth/context/AuthContext.jsx";
import { env } from "../config/env.js";
import { readProducts } from "../data/products.js";
import {
  createProduct,
  deleteProduct,
  listProducts,
  productsMode,
  updateProduct,
} from "../services/products.service.js";
import { CartProvider } from "../features/cart/context/CartContext.jsx";
import ScrollToTop from "./ScrollToTop.jsx";
import StoreLayout from "./layouts/StoreLayout.jsx";
import AdminLayout from "./layouts/AdminLayout.jsx";
import HomePage from "../features/store/pages/HomePage.jsx";
import ProductsPage from "../features/store/pages/ProductsPage.jsx";
import ProductDetailPage from "../features/store/pages/ProductDetailPage.jsx";
import CategoryPage from "../features/store/pages/CategoryPage.jsx";
import AccountPage from "../features/store/pages/AccountPage.jsx";
import AboutPage from "../features/store/pages/AboutPage.jsx";
import FaqPage from "../features/store/pages/FaqPage.jsx";
import InfoPage from "../features/store/pages/InfoPage.jsx";
import ContactPage from "../features/contact/pages/ContactPage.jsx";
import CheckoutPage from "../features/checkout/pages/CheckoutPage.jsx";
import CheckoutSuccessPage from "../features/checkout/pages/CheckoutSuccessPage.jsx";
import CheckoutErrorPage from "../features/checkout/pages/CheckoutErrorPage.jsx";
import MyOrdersPage from "../features/checkout/pages/MyOrdersPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import ForbiddenPage from "./pages/ForbiddenPage.jsx";

const publicStore = productsMode === "mock" || env.publicStore;

const DispatchDashboard = lazy(
  () => import("../features/dispatch/DispatchDashboard.jsx"),
);
const DriverDashboard = lazy(
  () => import("../features/dispatch/DriverDashboard.jsx"),
);
const StaffProductsPage = lazy(
  () => import("../features/admin/pages/StaffProductsPage.jsx"),
);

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
const AdminMessagesPage = lazy(
  () => import("../features/admin/pages/AdminMessagesPage.jsx"),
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
  const { status, user } = useAuth();
  const canLoadProducts =
    publicStore ||
    (status === "authenticated" &&
      ["ADMIN", "CLIENTE", "VENDEDOR"].includes(user?.role));
  const [products, setProducts] = useState(() =>
    productsMode === "mock" ? readProducts() : [],
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [requestKey, setRequestKey] = useState(0);

  useEffect(() => {
    if (!canLoadProducts) return undefined;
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
  }, [canLoadProducts, requestKey, user?.id]);

  const saveProduct = async (fields, id) => {
    const saved = id
      ? await updateProduct(id, fields)
      : await createProduct(fields);
    setProducts((current) =>
      id
        ? current.map((product) => (product.id === id ? saved : product))
        : [...current, saved],
    );
    return saved;
  };

  const retryProducts = () => {
    setLoading(true);
    setError(null);
    setRequestKey((key) => key + 1);
  };

  const removeProduct = async (id) => {
    await deleteProduct(id);
    setProducts((current) => current.filter((product) => product.id !== id));
  };

  const store = (
    <StoreLayout
      products={canLoadProducts ? products : []}
      loading={loading}
      error={error}
      onRetry={retryProducts}
      onOrderPlaced={retryProducts}
    />
  );

  return (
    <CartProvider products={products}>
      <ScrollToTop />
      <Routes>
        <Route
          path="login"
          element={
            <AnonymousRoute>
              <main id="contenido-principal">
                <AccountPage mode="login" />
              </main>
            </AnonymousRoute>
          }
        />
        <Route
          path="registro"
          element={
            <AnonymousRoute>
              <main id="contenido-principal">
                <AccountPage mode="register" />
              </main>
            </AnonymousRoute>
          }
        />
        <Route
          path="403"
          element={
            <ProtectedRoute>
              <main id="contenido-principal">
                <ForbiddenPage />
              </main>
            </ProtectedRoute>
          }
        />

        <Route
          element={
            publicStore ? (
              store
            ) : (
              <ProtectedRoute roles={["CLIENTE", "ADMIN"]}>
                {store}
              </ProtectedRoute>
            )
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
          <Route path="nosotros" element={<AboutPage />} />
          <Route path="faq" element={<FaqPage />} />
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
          <Route path="contacto" element={<ContactPage />} />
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
            path="orders/mine"
            element={
              <ProtectedRoute roles={["CLIENTE", "ADMIN"]}>
                <MyOrdersPage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        <Route
          path="admin"
          element={
            <ProtectedRoute
              roles={["ADMIN", "VENDEDOR", "OPERADORA", "REPARTIDOR"]}
            >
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
          <Route
            path="despachos"
            element={
              <ProtectedRoute roles={["ADMIN", "OPERADORA"]}>
                {withSuspense(<DispatchDashboard />)}
              </ProtectedRoute>
            }
          />
          <Route
            path="repartos"
            element={
              <ProtectedRoute roles={["REPARTIDOR"]}>
                {withSuspense(<DriverDashboard />)}
              </ProtectedRoute>
            }
          />
          <Route
            path="catalogo"
            element={
              <ProtectedRoute roles={["VENDEDOR"]}>
                {withSuspense(
                  <StaffProductsPage
                    products={products}
                    error={error}
                    loading={loading}
                  />,
                )}
              </ProtectedRoute>
            }
          />
          <Route
            path="mensajes"
            element={
              <ProtectedRoute roles={["ADMIN"]}>
                {withSuspense(<AdminMessagesPage />)}
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </CartProvider>
  );
}
