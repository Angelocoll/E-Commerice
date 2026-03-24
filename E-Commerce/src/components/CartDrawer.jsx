import "../styles/CartDrawer.css";
export default function CartDrawer({ open, items, onClose, onRemove, onCheckout }) {
  const subtotal = items.reduce((sum, i) => {
    const price = parseInt(i.price?.replace(/\D/g, "") || 0);
    return sum + price * i.qty;
  }, 0);

  return (
    <>
      {/* Overlay */}
      <div
        className={`cart-overlay ${open ? "visible" : ""}`}
        onClick={onClose}
      />

      {/* Drawer */}
      <aside className={`cart-drawer ${open ? "open" : ""}`}>
        <div className="cart-header">
          <h2 className="cart-title">Din varukorg</h2>
          {items.length > 0 && (
            <span className="cart-header-count">{items.reduce((s, i) => s + i.qty, 0)} varor</span>
          )}
          <button className="cart-close" onClick={onClose} aria-label="Stäng">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Free shipping progress */}
        <div className="cart-shipping-bar">
          <p className="shipping-text">
            {subtotal >= 499
              ? "✓ Du har fri frakt!"
              : `Lägg till ${499 - subtotal} kr för fri frakt`}
          </p>
          <div className="shipping-track">
            <div
              className="shipping-fill"
              style={{ width: `${Math.min((subtotal / 499) * 100, 100)}%` }}
            />
          </div>
        </div>

        {/* Items */}
        <div className="cart-items">
          {items.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
              </div>
              <p>Din varukorg är tom</p>
              <button className="btn-ghost-sm" onClick={onClose}>Fortsätt shoppa</button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="item-img-placeholder">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <polyline points="21 15 16 10 5 21" />
                  </svg>
                </div>
                <div className="item-info">
                  <p className="item-brand">{item.brand}</p>
                  <p className="item-name">{item.name}</p>
                  <p className="item-price">{item.price}</p>
                </div>
                <div className="item-controls">
                  <span className="item-qty">× {item.qty}</span>
                  <button className="item-remove" onClick={() => onRemove(item.id)} aria-label="Ta bort">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6l-1 14H6L5 6" />
                      <path d="M10 11v6M14 11v6" />
                      <path d="M9 6V4h6v2" />
                    </svg>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="cart-footer">
            <div className="cart-subtotal">
              <span>Delsumma</span>
              <span>{subtotal} kr</span>
            </div>
            <p className="cart-tax-note">Moms & frakt beräknas i kassan</p>
            <button className="btn-checkout" onClick={onCheckout}>Gå till kassan →</button>
            <button className="btn-continue" onClick={onClose}>Fortsätt shoppa</button>
          </div>
        )}
      </aside>
    </>
  );
}
