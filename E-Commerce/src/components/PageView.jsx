import "../styles/PageView.css";

export default function PageView({ title, eyebrow, onBack, children }) {
  return (
    <div className="page-view">
      <div className="page-view-header">
        <button className="page-back-btn" onClick={onBack}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          Tillbaka
        </button>
        <div className="page-view-titles">
          {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
          <h1 className="page-view-title">{title}</h1>
        </div>
      </div>
      <div className="page-view-body">{children}</div>
    </div>
  );
}
