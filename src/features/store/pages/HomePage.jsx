import { useOutletContext } from "react-router-dom";
import Hero from "../components/Hero.jsx";
import ProductCatalog from "../components/ProductCatalog.jsx";
import Services from "../components/Services.jsx";
import HomeHelpCard from "../components/HomeHelpCard.jsx";
import LoginSection from "../../auth/LoginSection.jsx";
import { useAuth } from "../../auth/context/AuthContext.jsx";

export default function HomePage() {
  const { products, loading, error, onRetry, add, openSearch } =
    useOutletContext();
  const { status } = useAuth();

  return (
    <>
      <Hero onSearch={openSearch} />
      <ProductCatalog
        products={products}
        loading={loading}
        error={error}
        onRetry={onRetry}
        onAdd={add}
      />
      <Services />
      {status === "anonymous" && <LoginSection />}
      <HomeHelpCard />
    </>
  );
}
