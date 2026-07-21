import Header from "@/components/Header";
import ZaraHero from "@/components/ZaraHero";
import ZaraCategoryGrid from "@/components/ZaraCategoryGrid";
import TopCategories from "@/components/TopCategories";
import ProductCatalog from "@/components/ProductCatalog";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

// Modals, Drawers & Widgets
import ProductModal from "@/components/ProductModal";
import AuthModal from "@/components/AuthModal";
import CartDrawer from "@/components/CartDrawer";
import CheckoutModal from "@/components/CheckoutModal";
import OrderHistoryModal from "@/components/OrderHistoryModal";
import ChatWidget from "@/components/ChatWidget";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased selection:bg-black selection:text-white">
      <Header />
      <main>
        <ZaraHero />
        <ZaraCategoryGrid />
        <TopCategories />
        <ProductCatalog />
        <Newsletter />
      </main>
      <Footer />

      {/* Interactive E-Commerce Modals & Floating Help Widget */}
      <ProductModal />
      <AuthModal />
      <CartDrawer />
      <CheckoutModal />
      <OrderHistoryModal />
      <ChatWidget />
    </div>
  );
};

export default Index;
