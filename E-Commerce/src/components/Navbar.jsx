import { useState } from "react";
import "../styles/Navbar.css";

const navLinks = [
  { label: "Smink", category: "Smink" },
  { label: "Hudvård", category: "Hudvård" },
  { label: "Parfym", category: "Parfym" },
  { label: "Varumärken", category: "Varumärken" },
  { label: "Nyheter", category: "Nyheter" },
  { label: "Erbjudanden", category: "Erbjudanden" },
];

export default function Navbar({
  cartCount,
  favCount,
  onCartClick,
  onSearchClick,
  onFavoritesClick,
  onNavClick,
  activeCategory,
  currentPage,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (category) => {
    onNavClick(category);
    setMenuOpen(false);
  };

  return (
    <>
      <div className="announcement-bar">
        <p>Fri frakt över 499 kr &nbsp;·&nbsp; Ny kollektion inne nu &nbsp;·&nbsp; Returer inom 30 dagar</p>
      </div>

      <header className="navbar">
        <div className="navbar-inner">
          {/* Hamburger */}
          <button className="nav-hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Meny">
            <span className={`bar ${menuOpen ? "open" : ""}`} />
            <span className={`bar ${menuOpen ? "open" : ""}`} />
            <span className={`bar ${menuOpen ? "open" : ""}`} />
          </button>

          {/* Logo */}
          <button className="nav-logo" onClick={() => handleNavClick("Alla")}>
            <span className="logo-serif">SminkFynd</span>
            <span className="logo-dot">✦</span>
          </button>

          {/* Desktop nav */}
          <nav className="nav-links-desktop">
            {navLinks.map(({ label, category }) => (
              <button
                key={label}
                className={`nav-link ${currentPage === "home" && activeCategory === category ? "active-link" : ""}`}
                onClick={() => handleNavClick(category)}
              >
                {label}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="nav-actions">
            <button className="nav-icon-btn" aria-label="Sök" onClick={onSearchClick}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="11" cy="11" r="7" />
                <line x1="16.5" y1="16.5" x2="22" y2="22" />
              </svg>
            </button>

            <button
              className={`nav-icon-btn ${currentPage === "favorites" ? "nav-icon-active" : ""}`}
              aria-label="Favoriter"
              onClick={onFavoritesClick}
            >
              <svg width="18" height="18" viewBox="0 0 24 24"
                fill={currentPage === "favorites" ? "currentColor" : "none"}
                stroke="currentColor" strokeWidth="1.8">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              {favCount > 0 && <span className="fav-badge">{favCount}</span>}
            </button>

            <button className="nav-icon-btn nav-cart-btn" onClick={onCartClick} aria-label="Varukorg">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        <nav className={`nav-mobile ${menuOpen ? "open" : ""}`}>
          {navLinks.map(({ label, category }) => (
            <button
              key={label}
              className={`nav-mobile-link ${activeCategory === category ? "active-mobile-link" : ""}`}
              onClick={() => handleNavClick(category)}
            >
              {label}
            </button>
          ))}
        </nav>
      </header>
    </>
  );
}
