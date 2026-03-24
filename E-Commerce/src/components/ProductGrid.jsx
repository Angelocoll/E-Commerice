import { useState } from "react";
import ProductCard from "./ProductCard";
import "../styles/ProductGrid.css";

// 8 placeholder products
const PLACEHOLDER_PRODUCTS = Array.from({ length: 8 }, (_, i) => ({
  id: `product-${i + 1}`,
  name: "Produktnamn",
  brand: "Varumärke",
  price: `${(i + 1) * 99} kr`,
  originalPrice: i % 3 === 0 ? `${(i + 1) * 130} kr` : null,
  badge: i === 2 ? "Nyhet" : i === 5 ? "−20%" : null,
  rating: 3 + (i % 3),
  image: null,
  category: ["Smink", "Hudvård", "Smink", "Hudvård", "Smink", "Hudvård", "Smink", "Hudvård"][i],
}));

const sortOptions = ["Populärast", "Nyast", "Pris: lågt–högt", "Pris: högt–lågt", "Betyg"];

export default function ProductGrid({ activeCategory, onAddToCart }) {
  const [sort, setSort] = useState("Populärast");
  const [gridCols, setGridCols] = useState(4);

  const filtered =
    activeCategory === "Alla"
      ? PLACEHOLDER_PRODUCTS
      : PLACEHOLDER_PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <section className="product-grid-section">
      {/* Toolbar */}
      <div className="grid-toolbar">
        <p className="grid-count">{filtered.length} produkter</p>
        <div className="grid-controls">
          <select
            className="sort-select"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            {sortOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>

          <div className="layout-toggle">
            {[2, 3, 4].map((n) => (
              <button
                key={n}
                className={`layout-btn ${gridCols === n ? "active" : ""}`}
                onClick={() => setGridCols(n)}
                aria-label={`${n} kolumner`}
              >
                <GridIcon cols={n} />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <div
        className="product-grid"
        style={{ "--cols": gridCols }}
      >
        {filtered.length > 0 ? (
          filtered.map((p) => (
            <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} />
          ))
        ) : (
          <div className="grid-empty">
            <p>Inga produkter hittades i denna kategori.</p>
          </div>
        )}
      </div>

      {/* Load more */}
      <div className="grid-load-more">
        <button className="btn-load-more">Ladda fler produkter</button>
      </div>
    </section>
  );
}

function GridIcon({ cols }) {
  const boxes = Array.from({ length: cols * 2 });
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="currentColor"
      style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: "2px" }}
    >
      {boxes.map((_, i) => (
        <rect
          key={i}
          x={(i % cols) * (18 / cols) + 0.5}
          y={Math.floor(i / cols) * 9 + 0.5}
          width={18 / cols - 2}
          height={7}
          rx="1"
        />
      ))}
    </svg>
  );
}
