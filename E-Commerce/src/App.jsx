import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CategoryBar from "./components/CategoryBar";
import ProductGrid from "./components/ProductGrid";
import FeaturedBanner from "./components/FeaturedBanner";
import ProductCard from "./components/ProductCard";
import CartDrawer from "./components/CartDrawer";
import Footer from "./components/Footer";
import CheckoutModal from "./components/CheckoutModal";
import SearchOverlay from "./components/SearchOverlay";
import "./styles/global.css";

export default function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [activeCategory, setActiveCategory] = useState("Alla");
  const [currentPage, setCurrentPage] = useState("home");
  const [pageContent, setPageContent] = useState(null);
  const [favorites, setFavorites] = useState([]);

  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) return prev.map((i) => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    setCartOpen(true);
  };

  const removeFromCart = (id) => setCartItems((prev) => prev.filter((i) => i.id !== id));

  const toggleFavorite = (product) => {
    setFavorites((prev) => {
      const exists = prev.find((i) => i.id === product.id);
      return exists ? prev.filter((i) => i.id !== product.id) : [...prev, product];
    });
  };

  const handleCheckout = () => { setCartOpen(false); setCheckoutOpen(true); };
  const handlePaymentSuccess = () => { setCartItems([]); setCheckoutOpen(false); };

  const navigateTo = (page, content = null) => {
    setCurrentPage(page);
    setPageContent(content);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavCategory = (category) => {
    setActiveCategory(category);
    navigateTo("home");
    setTimeout(() => {
      document.getElementById("produkter")?.scrollIntoView({ behavior: "smooth" });
    }, 150);
  };

  return (
    <div className="app">
      <Navbar
        cartCount={cartItems.reduce((s, i) => s + i.qty, 0)}
        favCount={favorites.length}
        onCartClick={() => setCartOpen(true)}
        onSearchClick={() => setSearchOpen(true)}
        onFavoritesClick={() => navigateTo("favorites")}
        onNavClick={handleNavCategory}
        activeCategory={activeCategory}
        currentPage={currentPage}
      />

      <main>
        {/* HOME */}
        {currentPage === "home" && (
          <>
            <Hero onShopClick={() => {
              document.getElementById("produkter")?.scrollIntoView({ behavior: "smooth" });
            }} />
            <CategoryBar active={activeCategory} onChange={setActiveCategory} />
            <div id="produkter">
              <ProductGrid
                activeCategory={activeCategory}
                onAddToCart={addToCart}
                onToggleFavorite={toggleFavorite}
                favorites={favorites}
              />
            </div>
            <FeaturedBanner />
            <section className="section-title-block">
              <p className="section-eyebrow">Bästsäljare</p>
              <h2 className="section-heading">Kundernas favoriter</h2>
            </section>
            <div className="bestsellers-row">
              {[1, 2, 3, 4].map((i) => (
                <ProductCard
                  key={i}
                  product={{
                    id: `best-${i}`,
                    name: "Produktnamn",
                    brand: "Varumärke",
                    price: "299 kr",
                    badge: i === 1 ? "Bästsäljare" : null,
                    image: null,
                  }}
                  onAddToCart={addToCart}
                  onToggleFavorite={toggleFavorite}
                  isFavorite={favorites.some((f) => f.id === `best-${i}`)}
                />
              ))}
            </div>
          </>
        )}

        {/* FAVORITES */}
        {currentPage === "favorites" && (
          <PageView
            title="Mina favoriter"
            eyebrow={favorites.length > 0 ? `${favorites.length} sparade produkter` : ""}
            onBack={() => navigateTo("home")}
          >
            {favorites.length === 0 ? (
              <div className="empty-state">
                <p className="empty-icon">♡</p>
                <p className="empty-title">Inga favoriter än</p>
                <p className="empty-sub">Klicka på hjärtat på en produkt för att spara den här.</p>
                <button className="btn-primary" onClick={() => navigateTo("home")}>Shoppa nu</button>
              </div>
            ) : (
              <div className="page-product-grid">
                {favorites.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    onAddToCart={addToCart}
                    onToggleFavorite={toggleFavorite}
                    isFavorite={true}
                  />
                ))}
              </div>
            )}
          </PageView>
        )}

        {/* GENERIC PAGE (footer-länkar etc.) */}
        {currentPage === "page" && (
          <PageView
            title={pageContent?.title}
            eyebrow={pageContent?.eyebrow || ""}
            onBack={() => navigateTo("home")}
          >
            <div className="page-text-content">
              <p>{pageContent?.body || "Innehåll kommer snart."}</p>
            </div>
          </PageView>
        )}
      </main>

      <Footer onNavigate={navigateTo} />

      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onAddToCart={addToCart}
      />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onRemove={removeFromCart}
        onCheckout={handleCheckout}
      />

      <CheckoutModal
        open={checkoutOpen}
        items={cartItems}
        onClose={() => setCheckoutOpen(false)}
        onSuccess={handlePaymentSuccess}
      />
      
    </div>
  );
}
