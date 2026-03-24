import { useState } from "react";
import "../styles/ProductCard.css";

export default function ProductCard({ product, onAddToCart }) {
  const [wished, setWished] = useState(false);
  const [adding, setAdding] = useState(false);

  const handleAdd = () => {
    setAdding(true);
    onAddToCart(product);
    setTimeout(() => setAdding(false), 1200);
  };

  return (
    <article className="product-card">
      {/* Image */}
      <div className="card-image-wrap">
        {product.image ? (
          <img src={product.image} alt={product.name} className="card-img" />
        ) : (
          <div className="card-img-placeholder">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
            <span>Produktbild</span>
          </div>
        )}

        {/* Badge */}
        {product.badge && (
          <span className="card-badge">{product.badge}</span>
        )}

        {/* Wishlist */}
        <button
          className={`card-wish ${wished ? "active" : ""}`}
          onClick={() => setWished(!wished)}
          aria-label="Lägg till i favoriter"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill={wished ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>

        {/* Quick add overlay */}
        <button
          className={`card-quick-add ${adding ? "added" : ""}`}
          onClick={handleAdd}
        >
          {adding ? "✓ Tillagd" : "+ Lägg i korg"}
        </button>
      </div>

      {/* Info */}
      <div className="card-info">
        <p className="card-brand">{product.brand || "Varumärke"}</p>
        <h3 className="card-name">{product.name || "Produktnamn"}</h3>
        <div className="card-footer">
          <span className="card-price">{product.price || "— kr"}</span>
          {product.originalPrice && (
            <span className="card-original-price">{product.originalPrice}</span>
          )}
          {/* Star rating placeholder */}
          <div className="card-stars">
            {[1,2,3,4,5].map(s => (
              <span key={s} className={`star ${s <= (product.rating || 4) ? "filled" : ""}`}>★</span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
