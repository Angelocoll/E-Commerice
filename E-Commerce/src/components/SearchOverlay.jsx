import { useState, useEffect, useRef } from "react";
import "../styles/SearchOverlay.css";

// Samma placeholder-produkter som i ProductGrid — i verkligheten skulle du importera från en delad fil
const ALL_PRODUCTS = Array.from({ length: 8 }, (_, i) => ({
  id: `product-${i + 1}`,
  name: ["Läppglans", "Foundation", "Mascara", "Serum", "Blush", "Primer", "Ögonskugga", "Fuktighetskräm"][i],
  brand: ["Varumärke A", "Varumärke B", "Varumärke C", "Varumärke D", "Varumärke E", "Varumärke F", "Varumärke G", "Varumärke H"][i],
  price: `${(i + 1) * 99} kr`,
  category: ["Smink", "Smink", "Smink", "Hudvård", "Smink", "Smink", "Smink", "Hudvård"][i],
}));

const SUGGESTIONS = ["Läppstift", "Foundation", "Serum", "Mascara", "Hudvård", "Blush", "Primer"];

export default function SearchOverlay({ open, onClose, onAddToCart }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery("");
    }
  }, [open]);

  // Stäng med Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const results = query.length > 1
    ? ALL_PRODUCTS.filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.brand.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  if (!open) return null;

  return (
    <>
      <div className="search-overlay-bg" onClick={onClose} />
      <div className="search-overlay">
        {/* Search input */}
        <div className="search-input-wrap">
          <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="11" cy="11" r="7" />
            <line x1="16.5" y1="16.5" x2="22" y2="22" />
          </svg>
          <input
            ref={inputRef}
            className="search-input"
            type="text"
            placeholder="Sök efter produkter, varumärken..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button className="search-clear" onClick={() => setQuery("")}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          )}
          <button className="search-close-btn" onClick={onClose}>Avbryt</button>
        </div>

        {/* Suggestions (när ingen sökning) */}
        {!query && (
          <div className="search-suggestions">
            <p className="search-section-label">Populära sökningar</p>
            <div className="suggestions-list">
              {SUGGESTIONS.map((s) => (
                <button key={s} className="suggestion-pill" onClick={() => setQuery(s)}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Resultat */}
        {query.length > 1 && (
          <div className="search-results">
            <p className="search-section-label">
              {results.length > 0 ? `${results.length} resultat för "${query}"` : `Inga resultat för "${query}"`}
            </p>
            {results.length === 0 && (
              <div className="search-empty">
                <p>Prova ett annat sökord eller bläddra i kategorierna.</p>
              </div>
            )}
            <div className="results-list">
              {results.map((p) => (
                <div key={p.id} className="result-item">
                  <div className="result-img">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <polyline points="21 15 16 10 5 21" />
                    </svg>
                  </div>
                  <div className="result-info">
                    <p className="result-brand">{p.brand}</p>
                    <p className="result-name">{p.name}</p>
                  </div>
                  <span className="result-price">{p.price}</span>
                  <button
                    className="result-add"
                    onClick={() => { onAddToCart(p); onClose(); }}
                  >
                    + Lägg i korg
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
