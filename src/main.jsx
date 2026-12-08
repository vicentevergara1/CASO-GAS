import "bootstrap/dist/css/bootstrap.min.css";
import "./shared/styles/base.css";
import "./features/store/store.css";
import "./features/cart/cart.css";
import "./features/checkout/checkout.css";
import "./features/search/search.css";
import "./features/admin/admin.css";
import "./features/contact/contact.css";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./app/App.jsx";
import ErrorBoundary from "./app/ErrorBoundary.jsx";
import { AuthProvider } from "./features/auth/context/AuthContext.jsx";
import { ToastProvider } from "./shared/feedback/ToastContext.jsx";

const basename = import.meta.env.BASE_URL.replace(/\/+$/, "") || "/";

createRoot(document.getElementById("root")).render(
  <ErrorBoundary>
    <ToastProvider>
      <BrowserRouter basename={basename}>
        <AuthProvider>
          <App />
        </AuthProvider>
      </BrowserRouter>
    </ToastProvider>
  </ErrorBoundary>,
);
