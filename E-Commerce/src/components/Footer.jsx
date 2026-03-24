import "../styles/Footer.css";

const footerLinks = {
  Kundservice: [
    { label: "Kontakta oss", page: "page", title: "Kontakta oss", body: "Har du frågor? Skriv till oss på hej@lumiere.se så svarar vi inom 24 timmar." },
    { label: "Frakt & leverans", page: "page", title: "Frakt & leverans", body: "Vi levererar inom 2–4 vardagar. Fri frakt på beställningar över 499 kr." },
    { label: "Returer", page: "page", title: "Returer", body: "Ångerrätt i 30 dagar. Produkten ska vara oanvänd och i original förpackning." },
    { label: "FAQ", page: "page", title: "Vanliga frågor", body: "Här samlar vi svar på de vanligaste frågorna från våra kunder." },
  ],
  Varumärken: [
    { label: "Alla varumärken", page: "page", title: "Varumärken", body: "Vi samarbetar med över 200 varumärken inom smink och hudvård." },
    { label: "Nyheter", page: "page", title: "Nyheter", body: "Kolla in de senaste nyheterna och produktlanseringarna." },
    { label: "Presentkort", page: "page", title: "Presentkort", body: "Ge bort ett presentkort — perfekt för alla tillfällen." },
  ],
  "Om oss": [
    { label: "Vår story", page: "page", title: "Vår story", body: "SminkFynd grundades med en vision: att göra premium skönhetsprodukter tillgängliga för alla." },
    { label: "Hållbarhet", page: "page", title: "Hållbarhet", body: "Vi arbetar aktivt för att minska vår miljöpåverkan och samarbetar enbart med etiska leverantörer." },
    { label: "Karriär", page: "page", title: "Karriär", body: "Vill du jobba med oss? Vi är alltid intresserade av passionerade personer inom skönhetsbranschen." },
  ],
};

export default function Footer({ onNavigate }) {
  const handleLink = (link) => {
    onNavigate("page", { title: link.title, body: link.body, eyebrow: link.label });
  };

  return (
    <footer className="footer">
      {/* Newsletter */}
      <div className="footer-newsletter">
        <div className="newsletter-content">
          <p className="newsletter-eyebrow">Bli en del av gemenskapen</p>
          <h3 className="newsletter-title">Prenumerera på vårt nyhetsbrev</h3>
          <p className="newsletter-sub">Få exklusiva erbjudanden, skönhetstips och nyheter direkt i din inbox.</p>
          <div className="newsletter-form">
            <input type="email" placeholder="Din e-postadress" className="newsletter-input" />
            <button className="newsletter-btn" onClick={() => alert("Tack för din prenumeration! 🎉")}>
              Prenumerera
            </button>
          </div>
          <p className="newsletter-disclaimer">Genom att prenumerera godkänner du vår integritetspolicy. Avregistrera dig när som helst.</p>
        </div>
      </div>

      {/* Links */}
      <div className="footer-main">
        <div className="footer-brand">
          <button className="footer-logo" onClick={() => onNavigate("home")}>
            <span className="logo-serif">SminkFynd</span>
            <span className="logo-dot">✦</span>
          </button>
          <p className="footer-tagline">
            Din destination för premiumsmink och hudvård. Noggrant utvalt för dig som värdesätter kvalitet.
          </p>
          <div className="footer-social">
            {[
              { letter: "I", url: "https://instagram.com" },
              { letter: "T", url: "https://tiktok.com" },
              { letter: "P", url: "https://pinterest.com" },
              { letter: "Y", url: "https://youtube.com" },
            ].map((s) => (
              <a key={s.letter} href={s.url} target="_blank" rel="noopener noreferrer" className="social-link">
                {s.letter}
              </a>
            ))}
          </div>
        </div>

        {Object.entries(footerLinks).map(([heading, links]) => (
          <div key={heading} className="footer-link-group">
            <h4 className="footer-link-heading">{heading}</h4>
            <ul>
              {links.map((link) => (
                <li key={link.label}>
                  <button className="footer-link" onClick={() => handleLink(link)}>
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <p className="footer-copy">© 2025 SminkFynd. Alla rättigheter förbehållna.</p>
        <div className="footer-legal">
          {[
            { label: "Integritetspolicy", title: "Integritetspolicy", body: "Vi värnar om din integritet och hanterar dina uppgifter enligt GDPR." },
            { label: "Cookies", title: "Cookies", body: "Vi använder cookies för att förbättra din upplevelse på sajten." },
            { label: "Villkor", title: "Köpvillkor", body: "Här hittar du våra allmänna köpvillkor och leveransbestämmelser." },
          ].map((l) => (
            <button key={l.label} className="footer-legal-link" onClick={() => handleLink(l)}>
              {l.label}
            </button>
          ))}
        </div>
        <div className="footer-payments">
          {["Visa", "MC", "Swish", "Klarna"].map((p) => (
            <span key={p} className="payment-tag">{p}</span>
          ))}
        </div>
      </div>
    </footer>
  );
}
