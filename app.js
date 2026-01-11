// app.js (M09 – FARBDESIGN)
(() => {
  const $ = (sel) => document.querySelector(sel);

  // Year
  const y = $("#year");
  if (y) y.textContent = String(new Date().getFullYear());

  // Theme toggle
  const toggle = $("#themeToggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const root = document.documentElement;
      const isLight = root.getAttribute("data-theme") === "light";
      root.setAttribute("data-theme", isLight ? "dark" : "light");
      toggle.setAttribute("aria-pressed", String(!isLight));
      try { localStorage.setItem("m09_theme", isLight ? "dark" : "light"); } catch {}
    });

    try {
      const saved = localStorage.getItem("m09_theme");
      if (saved === "light") {
        document.documentElement.setAttribute("data-theme", "light");
        toggle.setAttribute("aria-pressed", "true");
      }
    } catch {}
  }

  // Emotion selector
  const buttons = Array.from(document.querySelectorAll(".chipBtn"));
  let selected = "warm"; // default

  function setSelected(key){
    selected = key;
    buttons.forEach(btn => {
      const on = btn.dataset.emotion === key;
      btn.setAttribute("aria-pressed", String(on));
    });
  }

  buttons.forEach(btn => {
    btn.addEventListener("click", () => setSelected(btn.dataset.emotion));
  });

  const context = $("#context");
  const run = $("#run");
  const copy = $("#copy");
  const out = $("#out");

  function escapeHtml(str){
    return String(str)
      .replaceAll("&","&amp;")
      .replaceAll("<","&lt;")
      .replaceAll(">","&gt;")
      .replaceAll('"',"&quot;")
      .replaceAll("'","&#039;");
  }

  function build(){
    const ctx = (context?.value || "").trim();

    const base = {
      stage: "Stage Red (#C3181B / #B10F12)",
      brand: "Brand Gold (#E0A43A)",
      surfaces: "Cream Surface (#F4D7C8) als helle Fläche (sparsam) + Glasflächen für Cards",
      text: "Text hell/cream, immer mit Kontrast; lange Absätze nie auf knalligem Rot ohne Surface",
      dosierung: "80% Bühne (Rot) · 15% Surface/Glas · 5% Chips/CTA (max.)"
    };

    const presets = {
      warm: {
        name: "Wärme",
        chip: "Orange (#F08A2A)",
        role: "Nähe / Einladung / weich starten",
        cta: "CTA = Cream Button mit rotem Text ODER Orange-Glow (sparsam)",
        copy: "Sprich in Bildern. „Das fühlt sich leicht an“ statt „effizient“."
      },
      trust: {
        name: "Vertrauen",
        chip: "Blau (#3A61B7)",
        role: "Kompetenz / Sicherheit / Klarheit",
        cta: "CTA = Cream Button + Blau als Fokus-Rand/Shadow",
        copy: "Beweis vor Behauptung. 1 Zahl, 1 Screenshot, 1 klare Grenze."
      },
      fun: {
        name: "Spaß",
        chip: "Pink (#D23A8C)",
        role: "Pattern Break / Energie / Mut",
        cta: "CTA = Cream Button + Pink als Micro-Accent (nur einmal pro Screen)",
        copy: "Kurz, knackig, „Stop“-Sätze. Keine langen Erklärungen im Hook."
      }
    };

    const p = presets[selected];

    const log = [
      `FARBDESIGN · M09 (Wirkung vor Geschmack)`,
      ``,
      `ZIEL-EMOTION: ${p.name}`,
      `Kontext: ${ctx || "—"}`,
      ``,
      `PALETTE (Referenzbild):`,
      `- Bühne: ${base.stage}`,
      `- Brand-Akzent: ${base.brand}`,
      `- Chip/Emotion: ${p.chip}`,
      `- Surfaces: ${base.surfaces}`,
      `- Text/Lesbarkeit: ${base.text}`,
      ``,
      `ROLLEN-SETUP:`,
      `- Primary (Navigation/Highlight): Brand Gold`,
      `- Accent (Marker/Chip): ${p.name} (${p.chip})`,
      `- CTA: ${p.cta}`,
      `- Dosierung: ${base.dosierung}`,
      ``,
      `COPY-HINWEIS: ${p.copy}`,
      ``,
      `A/B TEST (sauber):`,
      `- Fixiere Hook + Offer + Layout`,
      `- Variante A: Chip/Accent = ${p.name}`,
      `- Variante B: Chip/Accent = Brand Gold`,
      `- Miss: CTR (Ad) / Scroll (LP) / CVR (Checkout)`,
      ``,
      `WARNUNG:`,
      `- Wenn du 2 „laute“ Farben gleichzeitig pushst, verlierst du Hierarchie.`,
    ].join("\n");

    return {
      title: `${p.name} – Setup`,
      summary: `${p.role}. Chip: ${p.chip}. CTA: ${p.cta}.`,
      log
    };
  }

  function render(res){
    if (!out) return;
    out.innerHTML = `
      <div class="block">
        <div class="blockTitle">${escapeHtml(res.title)}</div>
        <div class="q">${escapeHtml(res.summary)}</div>
      </div>
      <div class="block">
        <div class="blockTitle">Copy-&-Paste (Farb-Log)</div>
        <div class="q" style="white-space:pre-wrap">${escapeHtml(res.log)}</div>
      </div>
    `;
    out.dataset.copy = res.log;
  }

  if (run) {
    run.addEventListener("click", () => {
      render(build());
    });
  }

  if (copy) {
    copy.addEventListener("click", async () => {
      const txt = out?.dataset?.copy || "";
      if (!txt) return;

      try{
        await navigator.clipboard.writeText(txt);
        copy.textContent = "Kopiert ✔";
        setTimeout(() => (copy.textContent = "Ergebnis kopieren"), 1200);
      }catch{
        window.prompt("Kopieren (Strg+C) und bestätigen:", txt);
      }
    });
  }

  // initial render
  setSelected("warm");
})();
