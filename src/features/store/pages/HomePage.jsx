import { useOutletContext } from "react-router-dom";
import Hero from "../components/Hero.jsx";
import ProductCatalog from "../components/ProductCatalog.jsx";
import Services from "../components/Services.jsx";
import About from "../components/About.jsx";
import Faq from "../components/Faq.jsx";
import LoginSection from "../../auth/LoginSection.jsx";

export default function HomePage() {
  const { products, loading, error, onRetry, add, openSearch } =
    useOutletContext();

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
      <About />
      <Faq />
      <LoginSection />
    </>
  );
}
