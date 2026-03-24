import "../styles/Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg-shape" />

      <div className="hero-content">
        <p className="hero-eyebrow">Ny kollektion — Vår 2025</p>
        <h1 className="hero-title">
          Din hud,<br />
          <em>din ritual</em>
        </h1>
        <p className="hero-subtitle">
          Utvalda produkter för en lyxig skönhetsrutin.
          Naturliga ingredienser, vetenskapligt bevisade resultat.
        </p>
        <div className="hero-actions">
          <button className="btn-primary">Shoppa nu</button>
          <button className="btn-ghost">Se alla varumärken</button>
        </div>
        <div className="hero-stats">
          {[
            { value: "200+", label: "Varumärken" },
            { value: "5 000+", label: "Produkter" },
            { value: "4.9 ★", label: "Snittbetyg" },
          ].map((s) => (
            <div key={s.label} className="hero-stat">
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right side — placeholder image area */}
      <div className="hero-visual">
        <div className="hero-image-placeholder">
          <div className="placeholder-inner">
            <div className="placeholder-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
            </div>
            <p>Kampanjbild</p>
            <span>1200 × 900 px</span>
          </div>
        </div>
        <div className="hero-badge-float">
          <p className="badge-label">Nyhet</p>
          <p className="badge-text">Spring Glow Collection</p>
        </div>
      </div>
    </section>
  );
}
