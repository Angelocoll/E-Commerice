import "../styles/CategoryBar.css";

const categories = [
  { label: "Alla", icon: "✦" },
  { label: "Foundation", icon: "💛" },
  { label: "Läppstift", icon: "💄" },
  { label: "Ögonskugga", icon: "✨" },
  { label: "Mascara", icon: "🖤" },
  { label: "Blush", icon: "🌸" },
  { label: "Serum", icon: "💧" },
  { label: "Fuktighetskräm", icon: "🫧" },
  { label: "Solskydd", icon: "☀️" },
  { label: "Rengöring", icon: "🌿" },
];

export default function CategoryBar({ active, onChange }) {
  return (
    <div className="category-bar-wrapper">
      <div className="category-bar">
        {categories.map((cat) => (
          <button
            key={cat.label}
            className={`category-pill ${active === cat.label ? "active" : ""}`}
            onClick={() => onChange(cat.label)}
          >
            <span className="pill-icon">{cat.icon}</span>
            <span className="pill-label">{cat.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
