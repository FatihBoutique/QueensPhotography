// Optional: set your hosted card URL here (automatically uses the live page URL once hosted online)
const WEB_CARD_URL = "https://fatihboutique.github.io/QueensPhotography/";
const PORTFOLIO_PDF_URL = "https://drive.google.com/file/d/1Uwxqipx9zGIE11cjfWsBhuzj3VZmBA1y/view?usp=sharing";
const STUDIO_MAPS_URL = "https://maps.app.goo.gl/B47ghUrJPH84N1HWA";
const STUDIO_ADDRESS_TEXT = "Avenue Bonga N°3, Commune : Kalamu, réf. : SK Victoire, Kinshasa, RD Congo";

const PDF_PAGES = [
  "assets/pages/p01.jpg",
  "assets/pages/p02.jpg",
  "assets/pages/p03.jpg",
  "assets/pages/p04.jpg",
  "assets/pages/p05.jpg",
  "assets/pages/p06.jpg",
  "assets/pages/p07.jpg",
  "assets/pages/p08.jpg",
  "assets/pages/p09.jpg",
  "assets/pages/p10.jpg",
  "assets/pages/p11.jpg",
  "assets/pages/p12.jpg",
  "assets/pages/p13.jpg",
  "assets/pages/p14.jpg"
];

const GALLERY_ITEMS = [
  { id: "p_smile",      cat: "portraits", fr: "Portraits",  en: "Portraits",   src: "assets/g_portrait_smile.jpg" },
  { id: "p_studio_blk", cat: "portraits", fr: "Portraits",  en: "Portraits",   src: "assets/g_portrait_studio_black.jpg" },
  { id: "p_reception",  cat: "portraits", fr: "Portraits",  en: "Portraits",   src: "assets/g_portrait_reception.jpg" },
  { id: "c_black",      cat: "couples",   fr: "Couples",    en: "Couples",     src: "assets/g_couple_black.jpg" },
  { id: "c_white",      cat: "couples",   fr: "Couples",    en: "Couples",     src: "assets/g_couple_white.jpg" },
  { id: "c_studio_wht", cat: "couples",   fr: "Couples",    en: "Couples",     src: "assets/g_couple_studio_white.jpg" },
  { id: "c_collage",    cat: "couples",   fr: "Couples",    en: "Couples",     src: "assets/g_couple_collage_gold.jpg" },
  { id: "m_kiss",       cat: "mariage",   fr: "Mariage",    en: "Wedding",     src: "assets/g_mariage_kiss.jpg" },
  { id: "m_bw",         cat: "mariage",   fr: "Mariage",    en: "Wedding",     src: "assets/g_mariage_bw.jpg" },
  { id: "m_palm",       cat: "mariage",   fr: "Mariage",    en: "Wedding",     src: "assets/g_mariage_palm.jpg" },
  { id: "m_reception",  cat: "mariage",   fr: "Mariage",    en: "Wedding",     src: "assets/g_mariage_reception.jpg" },
  { id: "m_veil",       cat: "mariage",   fr: "Mariage",    en: "Wedding",     src: "assets/g_mariage_veil.jpg" },
  { id: "m_bride1",     cat: "mariage",   fr: "Mariage",    en: "Wedding",     src: "assets/g_mariage_bride1.jpg" },
  { id: "m_bride2",     cat: "mariage",   fr: "Mariage",    en: "Wedding",     src: "assets/g_mariage_bride2.jpg" },
  { id: "m_walk1",      cat: "mariage",   fr: "Mariage",    en: "Wedding",     src: "assets/g_mariage_walk1.jpg" },
  { id: "m_walk2",      cat: "mariage",   fr: "Mariage",    en: "Wedding",     src: "assets/g_mariage_walk2.jpg" },
  { id: "e_green",      cat: "events",    fr: "Événements", en: "Events",      src: "assets/g_event_green_couple.jpg" },
  { id: "e_family",     cat: "events",    fr: "Événements", en: "Events",      src: "assets/g_event_family.jpg" },
  { id: "e_blue_hat",   cat: "events",    fr: "Événements", en: "Events",      src: "assets/g_event_blue_hat.jpg" },
  { id: "event",        cat: "events",    fr: "Événements", en: "Events",      src: "assets/g_event.jpg" },
  { id: "reportage",    cat: "reportage", fr: "Reportage",  en: "Documentary", src: "assets/g_reportage.jpg" }
];

const I18N = {
  fr: {
    eyebrow: "Photographe · Fondateur",
    subtitle: "The Queens Photography · Kinshasa, RDC",
    saveBtn: "Enregistrer",
    tilePort: "Portfolio",
    tilePortSub: "14 pages · Feuilleter",
    tileGal: "La Galerie",
    tileGalSub: "Portraits, mariages…",
    secSocial: "Réseaux sociaux",
    copied: "Copié !",
    vcfSaved: "Contact enregistré (.vcf)",
    qrTitle: "Scanner pour ouvrir la carte",
    qrSub: "Pointez votre appareil photo vers le QR code pour ouvrir directement cette carte de visite numérique.",
    qrCopyBtn: "Copier le lien de la carte",
    qrDlBtn: "Télécharger le QR (PNG)",
    qrDownloaded: "Image QR téléchargée !",
    qrCopied: "Lien de la carte copié !",
    qrLocalHint: "Une fois en ligne, ce QR code pointera automatiquement vers l’URL de la carte.",
    addrTitle: "Adresse du studio",
    addrSub: "Consultez l’adresse ci-dessous puis ouvrez l’itinéraire sur Google Maps.",
    addrStreet: "Avenue Bonga N°3",
    addrDetails: "Commune : Kalamu · Réf. : SK Victoire",
    addrCity: "Kinshasa, RD Congo",
    addrOpenMap: "Ouvrir dans Google Maps",
    addrCopyBtn: "Copier l’adresse",
    pdfTitle: "Portfolio · 14 pages",
    pdfSub: "Faites glisser ou utilisez les flèches pour parcourir le portfolio.",
    prev: "Préc.",
    next: "Suiv.",
    zoomHint: "Touchez l'image pour agrandir",
    openPdf: "Ouvrir le fichier",
    printPdf: "Imprimer",
    bioText: "Photographe basé à Kinshasa, diplômé en Communication Visuelle de l’Académie des Beaux-Arts. Je réalise des portraits, des séances de couple, des mariages et des reportages d’événements, avec une direction artistique soignée et le souci de raconter chaque histoire.",
    s1: "Photographie", s2: "Direction artistique", s3: "Storytelling", s4: "Post-production",
    t1d: "2022 – 2023", t1t: "Bac+3 en Communication Visuelle", t1s: "Académie des Beaux-Arts de Kinshasa",
    t2d: "2024", t2t: "Photographe", t2s: "ONG de lutte contre les antivaleurs",
    t3d: "Aujourd'hui", t3t: "Fondateur", t3s: "The Queens Photography — Kinshasa",
    galTitle: "Sélection de la galerie", galSub: "Extraits du portfolio officiel",
    catAll: "Tout", catPortraits: "Portraits", catCouples: "Couples", catMariage: "Mariage", catEvents: "Événements", catReportage: "Reportage",
    backGal: "← Retour à la galerie", backPdf: "← Retour au portfolio"
  },
  en: {
    eyebrow: "Photographer · Founder",
    subtitle: "The Queens Photography · Kinshasa, DRC",
    saveBtn: "Save Contact",
    tilePort: "Portfolio",
    tilePortSub: "14 pages · Browse",
    tileGal: "Gallery",
    tileGalSub: "Portraits, weddings…",
    secSocial: "Social Networks",
    copied: "Copied!",
    vcfSaved: "Contact saved (.vcf)",
    qrTitle: "Scan to Open Card",
    qrSub: "Point your phone camera at the QR code to open this digital business card directly.",
    qrCopyBtn: "Copy Card Link",
    qrDlBtn: "Download QR (PNG)",
    qrDownloaded: "QR image downloaded!",
    qrCopied: "Card link copied!",
    qrLocalHint: "Once hosted online, this QR code will automatically point to your live card URL.",
    addrTitle: "Studio Address",
    addrSub: "Review the address below, then open directions in Google Maps.",
    addrStreet: "Avenue Bonga N°3",
    addrDetails: "Municipality: Kalamu · Ref.: SK Victoire",
    addrCity: "Kinshasa, DR Congo",
    addrOpenMap: "Open in Google Maps",
    addrCopyBtn: "Copy Address",
    pdfTitle: "Portfolio · 14 Pages",
    pdfSub: "Use the arrows or slider to flip through the portfolio.",
    prev: "Prev",
    next: "Next",
    zoomHint: "Tap page to enlarge",
    openPdf: "Open File",
    printPdf: "Print",
    bioText: "Kinshasa-based photographer and Visual Communication graduate from the Académie des Beaux-Arts. Specializing in portraits, couple sessions, weddings, and event coverage with refined art direction focused on telling every story.",
    s1: "Photography", s2: "Art Direction", s3: "Storytelling", s4: "Post-production",
    t1d: "2022 – 2023", t1t: "BA in Visual Communication", t1s: "Académie des Beaux-Arts de Kinshasa",
    t2d: "2024", t2t: "Photographer", t2s: "NGO against anti-values",
    t3d: "Present", t3t: "Founder", t3s: "The Queens Photography — Kinshasa",
    galTitle: "Curated Gallery", galSub: "Highlights from the official portfolio",
    catAll: "All", catPortraits: "Portraits", catCouples: "Couples", catMariage: "Wedding", catEvents: "Events", catReportage: "Documentary",
    backGal: "← Back to gallery", backPdf: "← Back to portfolio"
  }
};

let lang = "fr";
let pdfPageIdx = 0;
let activeGalleryCat = "all";

const VCARD_TEXT = [
  "BEGIN:VCARD",
  "VERSION:3.0",
  "N:Bukasa Booz;Anthony;;;",
  "FN:Anthony Bukasa Booz",
  "ORG:The Queens Photography",
  "TITLE:Photographe & Fondateur",
  "TEL;TYPE=CELL,VOICE:+243977758673",
  "EMAIL;TYPE=INTERNET:bukasaboozanthony@gmail.com",
  "ADR;TYPE=WORK:;;Avenue Bonga N°3, Commune Kalamu (Ref: SK Victoire);Kinshasa;;RD Congo;;",
  "URL:https://www.instagram.com/the_queens_photography/",
  "NOTE:Chaque image raconte une histoire. Instagram: @the_queens_photography | Facebook: https://www.facebook.com/share/1HvXzRxQTU/?mibextid=wwXIfr | TikTok: https://www.tiktok.com/@jadenmukendi5",
  "END:VCARD"
].join("\r\n");

// Theme toggle
const sunIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
const moonIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

function applyTheme(t) {
  document.documentElement.dataset.theme = t;
  document.getElementById("theme-toggle").innerHTML = t === "dark" ? sunIcon : moonIcon;
  try { localStorage.setItem("queens-hero-theme", t); } catch (e) {}
}
let savedTheme = "dark";
try { savedTheme = localStorage.getItem("queens-hero-theme") || "dark"; } catch (e) {}
applyTheme(savedTheme);
document.getElementById("theme-toggle").addEventListener("click", () => {
  applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});

// Toast & Copy helpers
let toastTimer;
function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
}
function copyText(text, btn) {
  const done = () => {
    showToast(I18N[lang].copied);
    if (btn) {
      btn.classList.add("copied");
      const old = btn.innerHTML;
      btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';
      setTimeout(() => { btn.classList.remove("copied"); btn.innerHTML = old; }, 1400);
    }
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
  } else {
    fallbackCopy(text, done);
  }
}
function fallbackCopy(text, cb) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); } catch (e) {}
  document.body.removeChild(ta);
  cb();
}

// Download vCard
function downloadVCard() {
  const blob = new Blob([VCARD_TEXT], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Anthony_Bukasa_Booz_TheQueens.vcf";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(I18N[lang].vcfSaved);
}

// Language switcher
function setLanguage(l) {
  lang = l;
  document.documentElement.lang = l;
  document.querySelectorAll(".langs button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === l)));
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (I18N[l][key]) el.textContent = I18N[l][key];
  });
}
document.querySelectorAll(".langs button").forEach(b => b.addEventListener("click", () => setLanguage(b.dataset.lang)));
document.querySelectorAll(".copy-btn").forEach(btn => btn.addEventListener("click", () => copyText(btn.dataset.copy, btn)));
document.getElementById("save-vcf").addEventListener("click", downloadVCard);



// Sheet dialog controller
const sheet = document.getElementById("sheet");
const panel = document.getElementById("panel");
function openSheet(renderFn) {
  panel.innerHTML = "";
  renderFn();
  panel.classList.remove("anim-in");
  void panel.offsetWidth;
  panel.classList.add("anim-in");
  sheet.classList.remove("closing");
  if (!sheet.open) sheet.showModal();
}
function closeSheet() {
  if (!sheet.open) return;
  sheet.classList.add("closing");
  setTimeout(() => { sheet.close(); sheet.classList.remove("closing"); }, 215);
}
document.getElementById("close-sheet").addEventListener("click", closeSheet);
sheet.addEventListener("click", e => { if (e.target === sheet) closeSheet(); });

// Portrait modal
document.getElementById("open-portrait").addEventListener("click", () => {
  openSheet(() => {
    panel.innerHTML = `
      <h2>Anthony Bukasa Booz</h2>
      <p class="sub">${I18N[lang].subtitle}</p>
      <img class="full-view" src="${document.getElementById("open-portrait").src}" alt="Anthony Bukasa Booz">
      <p class="caption-center">${I18N[lang].bioText}</p>
    `;
  });
});

// Address modal (shows full address BEFORE Google Maps link)
document.getElementById("open-address").addEventListener("click", () => {
  openSheet(() => {
    const t = I18N[lang];
    panel.innerHTML = `
      <h2>${t.addrTitle}</h2>
      <p class="sub">${t.addrSub}</p>
      <div class="addr-card">
        <div class="addr-row">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          <div>
            <strong>${t.addrStreet}</strong>
            <small>${t.addrDetails}</small>
            <small>${t.addrCity}</small>
          </div>
        </div>
      </div>
      <a class="pill-primary" style="width:100%" href="${STUDIO_MAPS_URL}" target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        <span>${t.addrOpenMap}</span>
      </a>
      <button class="btn-outline" id="copy-addr-btn" type="button">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
        <span>${t.addrCopyBtn}</span>
      </button>
    `;
    document.getElementById("copy-addr-btn").addEventListener("click", (e) => copyText(STUDIO_ADDRESS_TEXT, e.currentTarget));
  });
});

// QR Code modal: encodes the LIVE WEB CARD URL (not a .vcf file)
document.getElementById("open-qr").addEventListener("click", () => {
  openSheet(() => {
    const t = I18N[lang];
    const isHttp = location.protocol === "http:" || location.protocol === "https:";
    const qrTargetUrl = WEB_CARD_URL || (isHttp ? location.href : "https://the-queens-photography.card");
    const isPlaceholder = !WEB_CARD_URL && !isHttp;

    panel.innerHTML = `
      <h2>${t.qrTitle}</h2>
      <p class="sub">${t.qrSub}</p>
      <div class="qr-box" id="qr-container"></div>
      ${isPlaceholder ? `<p class="caption-center" style="font-size:10.5px;">${t.qrLocalHint}</p>` : ""}
      <button class="pill-primary" style="width:100%" id="qr-dl-img" type="button">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
        <span>${t.qrDlBtn}</span>
      </button>
      <button class="btn-outline" style="width:100%" id="qr-copy-url" type="button">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
        <span>${t.qrCopyBtn}</span>
      </button>
    `;
    const box = document.getElementById("qr-container");
    let rendered = false;
    if (typeof QRCode !== "undefined") {
      try {
        new QRCode(box, {
          text: qrTargetUrl,
          width: 210,
          height: 210,
          colorDark: "#0A0A0A",
          colorLight: "#FFFFFF",
          correctLevel: QRCode.CorrectLevel.M
        });
        rendered = true;
      } catch (err) {
        box.innerHTML = "";
        rendered = false;
      }
    }
    if (!rendered) {
      const img = document.createElement("img");
      img.width = 210;
      img.height = 210;
      img.crossOrigin = "anonymous";
      img.alt = "QR Code — The Queens Photography";
      img.src = "https://api.qrserver.com/v1/create-qr-code/?size=210x210&data=" + encodeURIComponent(qrTargetUrl);
      img.onerror = () => {
        box.innerHTML = `<p style="color:#0A0A0A;font-size:11.5px;margin:0;padding:24px 12px;text-align:center;word-break:break-all;">${qrTargetUrl}</p>`;
      };
      box.appendChild(img);
    }

    document.getElementById("qr-dl-img").addEventListener("click", () => {
      const qrCanvas = box.querySelector("canvas");
      const qrImg = box.querySelector("img");
      const source = qrCanvas || qrImg;
      if (!source) return;

      const size = 512;
      const pad = 44;
      const outCanvas = document.createElement("canvas");
      outCanvas.width = size + pad * 2;
      outCanvas.height = size + pad * 2;
      const ctx = outCanvas.getContext("2d");
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, outCanvas.width, outCanvas.height);

      try {
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(source, pad, pad, size, size);
        const link = document.createElement("a");
        link.download = "The_Queens_Photography_QR.png";
        link.href = outCanvas.toDataURL("image/png");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showToast(t.qrDownloaded);
      } catch (err) {
        if (qrImg && qrImg.src) {
          window.open(qrImg.src, "_blank", "noopener,noreferrer");
        }
      }
    });

    document.getElementById("qr-copy-url").addEventListener("click", (e) => {
      copyText(qrTargetUrl, e.currentTarget);
      showToast(t.qrCopied);
    });
  });
});

// Portfolio viewer
function renderPortfolioSheet() {
  const t = I18N[lang];
  panel.innerHTML = `
    <h2>${t.pdfTitle}</h2>
    <p class="sub">${t.pdfSub}</p>
    <div class="pdf-stage"><img id="pdf-img" src="${PDF_PAGES[pdfPageIdx]}" alt="Portfolio page ${pdfPageIdx + 1}"></div>
    <div class="pdf-nav">
      <button type="button" id="pdf-prev" ${pdfPageIdx === 0 ? "disabled" : ""}>‹ ${t.prev}</button>
      <span class="pdf-counter" id="pdf-counter">${pdfPageIdx + 1} / ${PDF_PAGES.length}</span>
      <button type="button" id="pdf-next" ${pdfPageIdx === PDF_PAGES.length - 1 ? "disabled" : ""}>${t.next} ›</button>
    </div>
    <input class="pdf-range" id="pdf-range" type="range" min="1" max="${PDF_PAGES.length}" value="${pdfPageIdx + 1}" aria-label="Page du portfolio">
    <p class="caption-center" style="font-size:10.5px;">${t.zoomHint}</p>
    <div class="pdf-actions">
      <a class="btn-outline" href="${PORTFOLIO_PDF_URL}" target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        <span>${t.openPdf}</span>
      </a>
      <button class="btn-outline" id="pdf-print-btn" type="button">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
        <span>${t.printPdf}</span>
      </button>
    </div>
    <div class="bio-card">
      <p>${t.bioText}</p>
      <div class="skills-grid">
        <div class="skill-chip"><small>01</small><strong>${t.s1}</strong></div>
        <div class="skill-chip"><small>02</small><strong>${t.s2}</strong></div>
        <div class="skill-chip"><small>03</small><strong>${t.s3}</strong></div>
        <div class="skill-chip"><small>04</small><strong>${t.s4}</strong></div>
      </div>
      <div class="timeline">
        <div class="tl-item"><b>${t.t1d}</b><div><span>${t.t1t}</span><small>${t.t1s}</small></div></div>
        <div class="tl-item"><b>${t.t2d}</b><div><span>${t.t2t}</span><small>${t.t2s}</small></div></div>
        <div class="tl-item"><b>${t.t3d}</b><div><span>${t.t3t}</span><small>${t.t3s}</small></div></div>
      </div>
    </div>
  `;
  const updatePage = (idx) => {
    const nextIdx = Math.max(0, Math.min(PDF_PAGES.length - 1, idx));
    if (nextIdx === pdfPageIdx) return;
    pdfPageIdx = nextIdx;
    const imgEl = document.getElementById("pdf-img");
    imgEl.classList.add("swapping");
    setTimeout(() => {
      imgEl.src = PDF_PAGES[pdfPageIdx];
      imgEl.alt = "Portfolio page " + (pdfPageIdx + 1);
      requestAnimationFrame(() => imgEl.classList.remove("swapping"));
    }, 110);
    document.getElementById("pdf-counter").textContent = (pdfPageIdx + 1) + " / " + PDF_PAGES.length;
    document.getElementById("pdf-range").value = pdfPageIdx + 1;
    document.getElementById("pdf-prev").disabled = pdfPageIdx === 0;
    document.getElementById("pdf-next").disabled = pdfPageIdx === PDF_PAGES.length - 1;
  };
  document.getElementById("pdf-prev").addEventListener("click", () => updatePage(pdfPageIdx - 1));
  document.getElementById("pdf-next").addEventListener("click", () => updatePage(pdfPageIdx + 1));
  document.getElementById("pdf-range").addEventListener("input", (e) => updatePage(Number(e.target.value) - 1));
  document.getElementById("pdf-img").addEventListener("click", () => {
    panel.innerHTML = `<button class="btn-outline" id="back-pdf" type="button">${t.backPdf}</button><img class="full-view" src="${PDF_PAGES[pdfPageIdx]}" alt="Page ${pdfPageIdx + 1}"><p class="caption-center">${pdfPageIdx + 1} / ${PDF_PAGES.length}</p>`;
    document.getElementById("back-pdf").addEventListener("click", renderPortfolioSheet);
  });
  document.getElementById("pdf-print-btn").addEventListener("click", () => window.print());
}
document.getElementById("open-portfolio").addEventListener("click", () => openSheet(renderPortfolioSheet));

// Gallery viewer
function renderGallerySheet() {
  const t = I18N[lang];
  const cats = [
    { key: "all", label: t.catAll }, { key: "portraits", label: t.catPortraits },
    { key: "couples", label: t.catCouples }, { key: "mariage", label: t.catMariage },
    { key: "events", label: t.catEvents }, { key: "reportage", label: t.catReportage }
  ];
  const filtered = activeGalleryCat === "all" ? GALLERY_ITEMS : GALLERY_ITEMS.filter(x => x.cat === activeGalleryCat);
  panel.innerHTML = `
    <h2>${t.galTitle}</h2>
    <p class="sub">${t.galSub}</p>
    <div class="filter-row">${cats.map(c => `<button type="button" class="filter-pill ${activeGalleryCat === c.key ? "active" : ""}" data-cat="${c.key}">${c.label}</button>`).join("")}</div>
    <div class="gallery-grid">${filtered.map((item, i) => `<button type="button" class="gallery-item" style="animation-delay:${i * 45}ms" data-id="${item.id}"><img src="${item.src}" alt="${item[lang]}"><span>${item[lang]}</span></button>`).join("")}</div>
  `;
  panel.querySelectorAll(".filter-pill").forEach(p => p.addEventListener("click", () => { activeGalleryCat = p.dataset.cat; renderGallerySheet(); }));
  panel.querySelectorAll(".gallery-item").forEach(btn => btn.addEventListener("click", () => {
    const item = GALLERY_ITEMS.find(x => x.id === btn.dataset.id);
    if (!item) return;
    panel.innerHTML = `<button class="btn-outline" id="back-gal" type="button">${t.backGal}</button><img class="full-view" src="${item.src}" alt="${item[lang]}"><p class="caption-center">${item[lang]} — The Queens Photography</p>`;
    document.getElementById("back-gal").addEventListener("click", renderGallerySheet);
  }));
}
document.getElementById("open-gallery").addEventListener("click", () => openSheet(renderGallerySheet));

// Offline resilience when hosted over HTTPS
if ("serviceWorker" in navigator && location.protocol === "https:") {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}
