(function () {
  if (document.getElementById("lp-chat-root")) return; // prevent double init

  // ── Config ──
  const BOOKING_URL =
    "https://app.bokabord.se/reservation/?hash=65621f49b8fef372857b2deb957a3323&version=new";
  const MENUS = {
    mat: {
      label: "Maträtter",
      url: "https://static1.squarespace.com/static/5fa0505e71e6fb61a1eb7bc1/t/68bbdd7ff65e2149674f33ee/1757142399802/La+Perla+Food.+indd.pdf",
    },
    dessert: {
      label: "Dessert",
      url: "https://static1.squarespace.com/static/5fa0505e71e6fb61a1eb7bc1/t/68bbde0df874303b13f7a813/1757142541513/La+Perla+Dolce.pdf",
    },
    dryck: {
      label: "Dryck & Vin",
      url: "https://static1.squarespace.com/static/5fa0505e71e6fb61a1eb7bc1/t/68d0e7730cf3be416c12cde9/1758521203966/La+Perla+Vino.pdf",
    },
    grupp: {
      label: "Stora sällskap (16+)",
      url: "https://static1.squarespace.com/static/5fa0505e71e6fb61a1eb7bc1/t/691ace25ccaed73052278c12/1763364389501/La+perla+group+menu.pdf",
    },
  };

  // ── Inject Google Fonts ──
  if (!document.getElementById("lp-fonts")) {
    const link = document.createElement("link");
    link.id = "lp-fonts";
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Lato:wght@300;400;700&display=swap";
    document.head.appendChild(link);
  }

  // ── Inject CSS ──
  const style = document.createElement("style");
  style.id = "lp-chat-styles";
  style.textContent = `
    #lp-trigger {
      position: fixed !important; bottom: 28px; right: 28px;
      width: 62px; height: 62px; border-radius: 50%;
      background: #111; border: 2px solid #c8a96e; cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      box-shadow: 0 4px 24px rgba(0,0,0,0.45);
      transition: transform 0.2s, box-shadow 0.2s;
      z-index: 2147483647 !important;
      font-family: 'Lato', sans-serif;
    }
    #lp-trigger:hover { transform: scale(1.07); box-shadow: 0 6px 30px rgba(200,169,110,0.3); }
    #lp-trigger svg { width: 26px; height: 26px; }
    #lp-trigger .lp-close-icon { display: none; }
    #lp-trigger.lp-open .lp-chat-icon  { display: none; }
    #lp-trigger.lp-open .lp-close-icon { display: block; }
    #lp-trigger::after {
      content: ''; position: absolute; inset: -6px; border-radius: 50%;
      border: 2px solid #c8a96e; opacity: 0;
      animation: lp-pulse 2.8s ease-out infinite;
    }
    @keyframes lp-pulse {
      0%   { transform: scale(1);   opacity: .6; }
      70%  { transform: scale(1.4); opacity: 0; }
      100% { opacity: 0; }
    }
    #lp-chat {
      position: fixed !important; bottom: 104px; right: 28px;
      width: 370px; max-height: 600px;
      background: #fff; border-radius: 18px;
      box-shadow: 0 16px 60px rgba(0,0,0,0.35);
      display: flex; flex-direction: column; overflow: hidden;
      transform: scale(0.88) translateY(20px); opacity: 0; pointer-events: none;
      transition: transform 0.28s cubic-bezier(0.34,1.56,0.64,1), opacity 0.22s ease;
      z-index: 2147483647 !important;
      font-family: 'Lato', sans-serif;
    }
    #lp-chat.lp-open { transform: scale(1) translateY(0); opacity: 1; pointer-events: all; }
    .lp-header {
      background: #111; padding: 16px 20px;
      display: flex; align-items: center; gap: 12px; flex-shrink: 0;
    }
    .lp-avatar {
      width: 42px; height: 42px; border-radius: 50%; background: #c8a96e;
      display: flex; align-items: center; justify-content: center;
      font-family: 'Playfair Display', serif; font-size: 18px; color: #111; font-weight: 700; flex-shrink: 0;
    }
    .lp-header-info { flex: 1; }
    .lp-header-name { font-family: 'Playfair Display', serif; font-size: 15px; color: #fff; line-height: 1.2; }
    .lp-header-sub { font-size: 11px; color: #c8a96e; letter-spacing: 0.5px; display: flex; align-items: center; gap: 5px; margin-top: 2px; }
    .lp-dot { width: 7px; height: 7px; border-radius: 50%; background: #4caf82; flex-shrink: 0; }
    .lp-messages {
      flex: 1; overflow-y: auto; padding: 18px 16px 10px;
      display: flex; flex-direction: column; gap: 10px;
      background: #fafafa; scroll-behavior: smooth;
    }
    .lp-messages::-webkit-scrollbar { width: 4px; }
    .lp-messages::-webkit-scrollbar-thumb { background: #ddd; border-radius: 4px; }
    .lp-msg { display: flex; gap: 8px; align-items: flex-end; animation: lp-fadein 0.25s ease; }
    @keyframes lp-fadein { from { opacity:0; transform:translateY(6px); } to { opacity:1; transform:translateY(0); } }
    .lp-msg.lp-user { flex-direction: row-reverse; }
    .lp-bubble { max-width: 78%; padding: 10px 14px; border-radius: 16px; font-size: 14px; line-height: 1.5; color: #111; }
    .lp-msg.lp-bot  .lp-bubble { background: #fff; border: 1px solid #e8e8e8; border-bottom-left-radius: 4px; }
    .lp-msg.lp-user .lp-bubble { background: #111; color: #fff; border-bottom-right-radius: 4px; }
    .lp-mini-avatar {
      width: 28px; height: 28px; border-radius: 50%; background: #c8a96e;
      display: flex; align-items: center; justify-content: center;
      font-family: 'Playfair Display', serif; font-size: 12px; color: #111; font-weight: 700; flex-shrink: 0;
    }
    .lp-typing .lp-bubble { display: flex; align-items: center; gap: 4px; padding: 12px 16px; }
    .lp-typing .lp-bubble span { width: 7px; height: 7px; border-radius: 50%; background: #bbb; display: inline-block; animation: lp-bounce 1.2s infinite; }
    .lp-typing .lp-bubble span:nth-child(2) { animation-delay: 0.2s; }
    .lp-typing .lp-bubble span:nth-child(3) { animation-delay: 0.4s; }
    @keyframes lp-bounce { 0%,80%,100%{transform:translateY(0);} 40%{transform:translateY(-6px);} }
    .lp-chips-wrap { background: #fafafa; flex-shrink: 0; }
    .lp-chips { display: flex; flex-wrap: wrap; gap: 7px; padding: 8px 16px 6px; }
    .lp-chip {
      background: #fff; border: 1.5px solid #c8a96e; color: #111;
      border-radius: 20px; padding: 6px 13px; font-size: 13px;
      font-family: 'Lato', sans-serif; cursor: pointer;
      transition: background 0.15s, color 0.15s; white-space: nowrap;
    }
    .lp-chip:hover, .lp-chip.lp-active { background: #111; color: #c8a96e; border-color: #111; }
    .lp-submenu {
      display: none; flex-wrap: wrap; gap: 7px; padding: 2px 16px 10px;
      border-top: 1px dashed #e8e0d0; animation: lp-fadein 0.2s ease;
    }
    .lp-submenu.lp-visible { display: flex; }
    .lp-submenu-label { width: 100%; font-size: 11px; color: #999; letter-spacing: 0.5px; text-transform: uppercase; padding-top: 8px; padding-bottom: 2px; font-family: 'Lato', sans-serif; }
    .lp-subchip {
      background: #f9f5ee; border: 1.5px solid #c8a96e; color: #7a5c2e;
      border-radius: 20px; padding: 5px 12px; font-size: 12.5px;
      font-family: 'Lato', sans-serif; cursor: pointer;
      transition: background 0.15s, color 0.15s; white-space: nowrap;
    }
    .lp-subchip:hover { background: #c8a96e; color: #111; }
    .lp-book-btn {
      display: inline-block; margin-top: 8px;
      background: #c8a96e; color: #111; font-family: 'Lato', sans-serif;
      font-weight: 700; font-size: 13px; letter-spacing: 0.5px;
      padding: 9px 18px; border-radius: 8px; text-decoration: none; transition: background 0.15s;
    }
    .lp-book-btn:hover { background: #b8954f; }
    .lp-menu-btn {
      display: inline-block; margin: 5px 4px 0 0;
      background: #fff; border: 1.5px solid #c8a96e; color: #111;
      font-family: 'Lato', sans-serif; font-size: 13px;
      padding: 7px 14px; border-radius: 8px; text-decoration: none;
      transition: background 0.15s, color 0.15s;
    }
    .lp-menu-btn:hover { background: #111; color: #c8a96e; }
    .lp-divider { height: 1px; background: #ebebeb; flex-shrink: 0; }
    .lp-input-row { display: flex; align-items: center; gap: 8px; padding: 12px 14px; background: #fff; flex-shrink: 0; }
    #lp-input {
      flex: 1; border: 1.5px solid #e2e2e2; border-radius: 24px;
      padding: 9px 16px; font-size: 14px; font-family: 'Lato', sans-serif;
      color: #111; outline: none; transition: border-color 0.15s; background: #fafafa;
    }
    #lp-input:focus { border-color: #c8a96e; }
    #lp-send {
      width: 38px; height: 38px; border-radius: 50%; background: #111; border: none;
      cursor: pointer; display: flex; align-items: center; justify-content: center;
      flex-shrink: 0; transition: background 0.15s;
    }
    #lp-send:hover { background: #c8a96e; }
    #lp-send svg { width: 16px; height: 16px; }
    @media (max-width: 420px) {
      #lp-chat { width: calc(100vw - 24px); right: 12px; bottom: 90px; }
      #lp-trigger { right: 12px; }
    }
  `;
  document.head.appendChild(style);

  // ── Inject HTML ──
  const root = document.createElement("div");
  root.id = "lp-chat-root";
  root.innerHTML = `
    <button id="lp-trigger" aria-label="Öppna chat">
      <svg class="lp-chat-icon" viewBox="0 0 24 24" fill="none" stroke="#c8a96e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
      <svg class="lp-close-icon" viewBox="0 0 24 24" fill="none" stroke="#c8a96e" stroke-width="2.5" stroke-linecap="round">
        <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
      </svg>
    </button>
    <div id="lp-chat" role="dialog" aria-label="La Perla Chat">
      <div class="lp-header">
        <div class="lp-avatar">V</div>
        <div class="lp-header-info">
          <div class="lp-header-name">Vito Corleone Bot</div>
          <div class="lp-header-sub"><span class="lp-dot"></span>La Perla · Online</div>
        </div>
      </div>
      <div class="lp-messages" id="lp-messages"></div>
      <div class="lp-chips-wrap">
        <div class="lp-chips" id="lp-chips">
          <button class="lp-chip" data-msg="Öppettider">🕐 Öppettider</button>
          <button class="lp-chip" data-msg="Boka bord">🍽️ Boka bord</button>
          <button class="lp-chip" id="lp-menu-chip">📋 Meny ▾</button>
          <button class="lp-chip" data-msg="Hitta hit">📍 Hitta hit</button>
          <button class="lp-chip" data-msg="Kontakt">📞 Kontakt</button>
        </div>
        <div class="lp-submenu" id="lp-submenu">
          <span class="lp-submenu-label">Välj meny</span>
          <button class="lp-subchip" data-menu="mat">🍝 Maträtter</button>
          <button class="lp-subchip" data-menu="dessert">🍮 Dessert</button>
          <button class="lp-subchip" data-menu="dryck">🍷 Dryck &amp; Vin</button>
          <button class="lp-subchip" data-menu="grupp">👥 Stora sällskap 16+</button>
        </div>
      </div>
      <div class="lp-divider"></div>
      <div class="lp-input-row">
        <input id="lp-input" type="text" placeholder="Skriv ett meddelande…" autocomplete="off" />
        <button id="lp-send" aria-label="Skicka">
          <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="22" y1="2" x2="11" y2="13"/>
            <polygon points="22 2 15 22 11 13 2 9 22 2"/>
          </svg>
        </button>
      </div>
    </div>
  `;

  document.body.appendChild(root);

  // ── Logic ──
  const trigger = document.getElementById("lp-trigger");
  const chat = document.getElementById("lp-chat");
  const messages = document.getElementById("lp-messages");
  const input = document.getElementById("lp-input");
  const sendBtn = document.getElementById("lp-send");
  const chips = document.getElementById("lp-chips");
  const submenu = document.getElementById("lp-submenu");
  const menuChip = document.getElementById("lp-menu-chip");

  let opened = false;
  let submenuOpen = false;

  function getGreeting() {
    const h = new Date().getHours();
    if (h >= 5 && h < 11) return { word: "Buongiorno", emoji: "☀️" };
    if (h >= 11 && h < 13) return { word: "Buon giorno", emoji: "🌤️" };
    if (h >= 13 && h < 17) return { word: "Buon pomeriggio", emoji: "🌞" };
    if (h >= 17 && h < 22) return { word: "Buonasera", emoji: "🌆" };
    return { word: "Buonanotte", emoji: "🌙" };
  }

  const KB = {
    öppettider: `<strong>Våra öppettider:</strong><br>🔴 Söndag–Måndag: <strong>Stängt</strong><br>🟡 Tisdag–Torsdag: <strong>17:00–23:00</strong><br>🟢 Fredag–Lördag: <strong>16:00–00:00</strong>`,
    boka: `Självklart! Klicka på knappen nedan för att boka ditt bord direkt.<br><br><a class="lp-book-btn" href="${BOOKING_URL}" target="_blank" rel="noopener">🍽️ Boka bord nu</a>`,
    hitta: `Vi finns på <strong>Södermalmsallén 36, 118 28 Stockholm</strong>.<br><br><strong>Bästa kommunala alternativ:</strong><br>🚇 <strong>Tunnelbana</strong> — Hornstull (röda linjen), ca 6 min promenad.<br>🚌 <strong>Buss 4 / 66</strong> — hållplats Hornstull, sedan längs Södermalmsallén norrut.<br>🚲 <strong>Cykel</strong> — längs Södermalmsallén, cykelparkering finns utanför.<br><br>Välkommen till oss på Södermalm! 🌿`,
    kontakt: `Du är välkommen att kontakta oss:<br>📞 <strong>08-120 513 36</strong><br>✉️ <strong>sodermalm@laperla-ingrosso.com</strong><br><br>Vi svarar gärna på frågor om menyn, allergier eller evenemang.`,
  };

  function menuReply(key) {
    var m = MENUS[key];
    return (
      "Här är vår <strong>" +
      m.label +
      '</strong> — öppnas som PDF:<br><br><a class="lp-menu-btn" href="' +
      m.url +
      '" target="_blank" rel="noopener">📄 Öppna ' +
      m.label +
      "</a>"
    );
  }

  function matchTopic(text) {
    var t = text.toLowerCase();
    if (/öppet|tid|öppning|stängt|klockan|när öppnar|timmar/.test(t))
      return "öppettider";
    if (/boka|reserv|bord|plats|reservation/.test(t)) return "boka";
    if (
      /hitta|adress|vägen|kommunal|tunnelbana|buss|cykel|karta|transport|ta sig|komma/.test(
        t,
      )
    )
      return "hitta";
    if (/kontakt|telefon|mail|e-post|nå er|ringa/.test(t)) return "kontakt";
    if (
      /meny|mat|äta|maträtt|rätt|dessert|dryck|vin|dricka|grupp|sällskap|lunch|middag/.test(
        t,
      )
    )
      return "meny";
    return null;
  }

  function getReply(text) {
    var topic = matchTopic(text);
    if (topic && topic !== "meny") return KB[topic];
    if (topic === "meny") return null;
    return "Tack för ditt meddelande! Jag kan hjälpa dig med:<br>🕐 Öppettider &nbsp;·&nbsp; 🍽️ Boka bord &nbsp;·&nbsp; 📋 Meny &nbsp;·&nbsp; 📍 Hitta hit &nbsp;·&nbsp; 📞 Kontakt<br><br>Vill du nå oss direkt? Ring <strong>08-120 513 36</strong> eller maila <strong>sodermalm@laperla-ingrosso.com</strong>.";
  }

  function addMsg(html, role) {
    var wrap = document.createElement("div");
    wrap.className = "lp-msg lp-" + role;
    if (role === "bot") {
      wrap.innerHTML =
        '<div class="lp-mini-avatar">V</div><div class="lp-bubble">' +
        html +
        "</div>";
    } else {
      wrap.innerHTML = '<div class="lp-bubble">' + html + "</div>";
    }
    messages.appendChild(wrap);
    messages.scrollTop = messages.scrollHeight;
    return wrap;
  }

  function typing() {
    var w = addMsg("<span></span><span></span><span></span>", "bot");
    w.classList.add("lp-typing");
    return w;
  }

  function botReply(html, delay) {
    delay = delay || 1000;
    var t = typing();
    setTimeout(function () {
      t.remove();
      addMsg(html, "bot");
    }, delay);
  }

  function setSubmenu(open) {
    submenuOpen = open;
    submenu.classList.toggle("lp-visible", open);
    menuChip.classList.toggle("lp-active", open);
    menuChip.textContent = open ? "📋 Meny ▴" : "📋 Meny ▾";
  }

  function handleSend(text) {
    var clean = text.trim();
    if (!clean) return;
    addMsg(clean, "user");
    input.value = "";
    setSubmenu(false);
    var topic = matchTopic(clean);
    if (topic === "meny") {
      botReply("Vilken meny vill du se? Välj ett alternativ nedan 👇", 800);
      setTimeout(function () {
        setSubmenu(true);
      }, 1400);
    } else {
      botReply(getReply(clean));
    }
  }

  chips.addEventListener("click", function (e) {
    var chip = e.target.closest(".lp-chip");
    if (!chip) return;
    if (chip.id === "lp-menu-chip") {
      setSubmenu(!submenuOpen);
      return;
    }
    if (chip.dataset.msg) handleSend(chip.dataset.msg);
  });

  submenu.addEventListener("click", function (e) {
    var sc = e.target.closest(".lp-subchip");
    if (!sc) return;
    addMsg(sc.textContent.trim(), "user");
    setSubmenu(false);
    botReply(menuReply(sc.dataset.menu), 900);
  });

  sendBtn.addEventListener("click", function () {
    handleSend(input.value);
  });
  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") handleSend(input.value);
  });

  trigger.addEventListener("click", function () {
    opened = !opened;
    trigger.classList.toggle("lp-open", opened);
    chat.classList.toggle("lp-open", opened);
    if (opened && messages.children.length === 0) {
      var g = getGreeting();
      setTimeout(function () {
        addMsg(
          g.emoji +
            " <strong>" +
            g.word +
            "!</strong> Benvenuti till <strong>La Perla</strong>! 🌹<br><br>Jag är <em>Vito Corleone Bot</em> — er guide för kvällen.<br>Hur kan jag hjälpa dig idag? Välj ett alternativ nedan eller skriv din fråga fritt.",
          "bot",
        );
      }, 300);
    }
    if (!opened) setSubmenu(false);
    if (opened)
      setTimeout(function () {
        input.focus();
      }, 350);
  });
})();
