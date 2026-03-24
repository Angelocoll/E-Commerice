import "../styles/FeaturedBanner.css";

export default function FeaturedBanner() {
  return (
    <section className="featured-banner">
      {/* Left panel — editorial image */}
      <div className="banner-image-panel">
        <div className="banner-img-placeholder">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <polyline points="21 15 16 10 5 21" />
          </svg>
          <span>Editorialbild</span>
        </div>
        <div className="banner-image-label">
          <p>Kampanjbild</p>
          <p>800 × 1000 px</p>
        </div>
      </div>

      {/* Right panel — content */}
      <div className="banner-content">
        <p className="banner-eyebrow">Utvalt sortiment</p>
        <h2 className="banner-title">
          Skincare-rutinen<br />
          <em>som förändrar allt</em>
        </h2>
        <p className="banner-body">
          Tre steg. En transformering. Vårt exklusiva kit innehåller allt du behöver för en klinisk hudvårdsrutin hemma.
          Framtaget av hudvårdsexperter för alla hudtyper.
        </p>

        <ul className="banner-features">
          {["Kliniskt testad formel", "Fri från parabener & sulfater", "Vegansk & cruelty-free"].map(
            (f) => (
              <li key={f}>
                <span className="feature-check">✓</span>
                {f}
              </li>
            )
          )}
        </ul>

        <div className="banner-cta">
          <button className="btn-primary">Shoppa kit</button>
          <span className="banner-price-hint">Från 549 kr · Spara 30%</span>
        </div>
      </div>
    </section>
  );
}
