import { AuthProvider } from "./context/AuthContext.jsx";
import StoreApp from "./pages/StoreApp.jsx";

export default function App() {
  return <AuthProvider><StoreApp /></AuthProvider>;
}
