const STORAGE_KEY = "color-scheme";

const PLATES = [
  {
    id: "01",
    group: "EEE & SOFTWARE",
    title: "Lee S. Parkinson",
    subtitle: "Electrical & Electronic Engineering & Software Profile",
    observation:
      "Electrical & Electronic Engineering student and software developer uniting circuit fundamentals, SolidWorks CAD, native Android and Wear OS apps, and minimalist web systems.",
    specs: [
      ["Discipline", "EEE · Embedded · Software"],
      ["Stack", "Kotlin, JavaScript, Python, QML, Shell, SolidWorks"],
      ["Scope", "Hardware prototyping, CAD studies, mobile & web interfaces"],
    ],
    links: [
      { label: "github.com/leeprky", href: "https://github.com/leeprky" },
      { label: "Site Source", href: "https://github.com/leeprky/leeprky.github.io" },
    ],
    cropOrigin: { x: "56%", y: "38%" },
    captionNote:
      "Botanical-circuit trace photogram — layered paper & wash negatives over Prussian blue.",
    svgTitle: "Cyanotype digital contact study for Plate 01: Lee S. Parkinson",
    svgMarkup: `
      <path d="M84 516 C126 436, 174 352, 238 278 C296 212, 372 152, 468 94 C502 74, 532 58, 560 44" fill="none" stroke="#f3f1de" stroke-width="7" stroke-linecap="square" opacity="0.88"/>
      <path d="M84 516 C126 436, 174 352, 238 278 C296 212, 372 152, 468 94" fill="none" stroke="#a5d2e1" stroke-width="14" stroke-linecap="round" opacity="0.62"/>
      <path d="M156 382 C136 306, 114 242, 86 178 C78 158, 70 138, 64 118" fill="none" stroke="#f3f1de" stroke-width="3.5" stroke-linecap="square" opacity="0.82"/>
      <path d="M204 318 C276 326, 354 334, 440 326 C482 322, 518 308, 552 292" fill="none" stroke="#f3f1de" stroke-width="3.5" stroke-linecap="square" opacity="0.80"/>
      <path d="M262 248 C236 176, 218 118, 210 56" fill="none" stroke="#a5d2e1" stroke-width="3" stroke-linecap="square" opacity="0.78"/>
      <path d="M332 186 C392 206, 452 218, 524 210" fill="none" stroke="#f3f1de" stroke-width="3" stroke-linecap="square" opacity="0.74"/>
      <path d="M396 138 C374 96, 364 64, 360 28" fill="none" stroke="#a5d2e1" stroke-width="2.5" stroke-linecap="square" opacity="0.84"/>
      <path d="M126 436 C204 452, 286 458, 374 442 C418 434, 458 418, 496 398" fill="none" stroke="#f3f1de" stroke-width="3" stroke-linecap="square" opacity="0.76"/>
      <path d="M86 178 C52 164, 34 138, 42 108 C66 118, 80 142, 86 178 Z" fill="#f3f1de" opacity="0.72"/>
      <path d="M118 268 C74 262, 50 232, 60 198 C90 210, 112 234, 118 268 Z" fill="#a5d2e1" opacity="0.68"/>
      <path d="M150 338 C194 308, 222 266, 204 226 C172 250, 148 292, 150 338 Z" fill="#f3f1de" opacity="0.64"/>
      <path d="M210 56 C188 78, 184 106, 204 128 C224 108, 226 80, 210 56 Z" fill="#f3f1de" opacity="0.76"/>
      <path d="M238 158 C268 124, 300 106, 330 112 C316 146, 284 164, 238 158 Z" fill="#a5d2e1" opacity="0.70"/>
      <path d="M360 28 C338 52, 340 78, 360 94 C380 76, 380 48, 360 28 Z" fill="#f3f1de" opacity="0.72"/>
      <path d="M468 94 C472 56, 498 36, 534 40 C524 74, 500 94, 468 94 Z" fill="#f3f1de" opacity="0.86"/>
      <path d="M468 94 C506 108, 542 108, 574 88 C548 66, 508 68, 468 94 Z" fill="#a5d2e1" opacity="0.68"/>
      <path d="M332 186 C374 156, 422 146, 458 164 C422 190, 376 196, 332 186 Z" fill="#f3f1de" opacity="0.62"/>
      <path d="M446 212 C484 188, 528 182, 562 202 C526 224, 480 228, 446 212 Z" fill="#a5d2e1" opacity="0.74"/>
      <path d="M342 326 C382 288, 434 276, 478 294 C438 328, 386 340, 342 326 Z" fill="#f3f1de" opacity="0.66"/>
      <path d="M480 318 C516 288, 556 278, 588 290 C556 318, 518 328, 480 318 Z" fill="#f3f1de" opacity="0.82"/>
      <path d="M254 446 C294 408, 348 396, 396 412 C354 448, 300 458, 254 446 Z" fill="#a5d2e1" opacity="0.64"/>
      <path d="M408 428 C448 396, 494 384, 534 396 C498 428, 452 440, 408 428 Z" fill="#f3f1de" opacity="0.78"/>
      <rect x="294" y="138" width="52" height="52" fill="none" stroke="#f3f1de" stroke-width="2" opacity="0.72"/>
      <rect x="306" y="150" width="28" height="28" fill="#a5d2e1" opacity="0.62"/>
      <polyline points="68,486 112,486 126,458 140,510 156,472 170,486 226,486" fill="none" stroke="#a5d2e1" stroke-width="2" opacity="0.78"/>
      <rect x="78" y="510" width="12" height="12" fill="#f3f1de" opacity="0.90"/>
      <rect x="232" y="272" width="10" height="10" fill="#f3f1de" opacity="0.88"/>
      <rect x="462" y="88" width="12" height="12" fill="#f3f1de" opacity="0.90"/>
      <circle cx="560" cy="44" r="4.5" fill="#f3f1de" opacity="0.88"/>
      <circle cx="210" cy="56" r="4" fill="#f3f1de" opacity="0.84"/>
      <circle cx="552" cy="292" r="4.5" fill="#f3f1de" opacity="0.86"/>
      <circle cx="496" cy="398" r="4" fill="#a5d2e1" opacity="0.86"/>
    `,
  },
  {
    id: "02",
    group: "MOBILE & WEAR OS",
    title: "MicroFit",
    subtitle: "Material 3 Expressive Android + Wear OS Tracker",
    observation:
      "Adaptive strength, macro, and nutrition tracker engineered natively for Android phones and Wear OS watches with Material 3 Expressive geometry and responsive wearable telemetry.",
    specs: [
      ["Platform", "Android · Wear OS"],
      ["Stack", "Kotlin · Jetpack Compose · Material 3"],
      ["Target", "leeprky.github.io/MicroFit"],
    ],
    links: [
      { label: "Open MicroFit", href: "https://leeprky.github.io/MicroFit/" },
      { label: "MicroFit Source", href: "https://github.com/leeprky/MicroFit" },
    ],
    cropOrigin: { x: "50%", y: "48%" },
    captionNote:
      "Concentric watch-bezel aperture & barbell load silhouette — translucent macro arcs over blue.",
    svgTitle: "Cyanotype digital contact study for Plate 02: MicroFit",
    svgMarkup: `
      <circle cx="300" cy="280" r="196" fill="none" stroke="#f3f1de" stroke-width="3" opacity="0.72"/>
      <circle cx="300" cy="280" r="168" fill="none" stroke="#a5d2e1" stroke-width="18" stroke-dasharray="148 34 92 26 190 42" opacity="0.66"/>
      <circle cx="300" cy="280" r="134" fill="none" stroke="#f3f1de" stroke-width="12" stroke-dasharray="210 38 140 34" opacity="0.82"/>
      <circle cx="300" cy="280" r="98" fill="none" stroke="#a5d2e1" stroke-width="6" stroke-dasharray="70 18" opacity="0.74"/>
      <circle cx="300" cy="280" r="56" fill="#f3f1de" opacity="0.62"/>
      <circle cx="300" cy="280" r="24" fill="#083e78" opacity="0.90"/>
      <rect x="266" y="42" width="68" height="32" fill="#f3f1de" opacity="0.72"/>
      <rect x="266" y="486" width="68" height="32" fill="#f3f1de" opacity="0.72"/>
      <rect x="96" y="274" width="408" height="12" fill="#f3f1de" opacity="0.84"/>
      <rect x="116" y="218" width="20" height="124" fill="#f3f1de" opacity="0.86"/>
      <rect x="144" y="234" width="16" height="92" fill="#a5d2e1" opacity="0.76"/>
      <rect x="464" y="218" width="20" height="124" fill="#f3f1de" opacity="0.86"/>
      <rect x="440" y="234" width="16" height="92" fill="#a5d2e1" opacity="0.76"/>
      <path d="M52 104 L132 104 M52 122 L108 122 M52 140 L152 140" fill="none" stroke="#a5d2e1" stroke-width="3" opacity="0.74"/>
      <path d="M448 424 L548 424 M472 442 L548 442 M432 460 L548 460" fill="none" stroke="#a5d2e1" stroke-width="3" opacity="0.74"/>
      <polyline points="170,396 226,396 248,354 270,424 294,376 318,396 430,396" fill="none" stroke="#f3f1de" stroke-width="3" opacity="0.84"/>
      <rect x="294" y="102" width="12" height="16" fill="#f3f1de" opacity="0.88"/>
      <rect x="294" y="442" width="12" height="16" fill="#f3f1de" opacity="0.88"/>
      <rect x="122" y="274" width="12" height="12" fill="#083e78" opacity="0.90"/>
      <rect x="466" y="274" width="12" height="12" fill="#083e78" opacity="0.90"/>
    `,
  },
  {
    id: "03",
    group: "WEB APPLICATION",
    title: "Drunk Uno",
    subtitle: "Live Party Scoreboard Web App",
    observation:
      "The Ultimate Uno Drinking Game & Live Party Scoreboard Web App — fast-turn tabletop companion pairing live player scoring and custom rule cards in zero-dependency browser code.",
    specs: [
      ["Type", "Interactive Web Application"],
      ["Stack", "HTML · CSS · Vanilla JavaScript"],
      ["Target", "leeprky.github.io/drunk-uno"],
    ],
    links: [
      { label: "Launch Drunk Uno", href: "https://leeprky.github.io/drunk-uno/" },
      { label: "Drunk Uno Source", href: "https://github.com/leeprky/drunk-uno" },
    ],
    cropOrigin: { x: "52%", y: "44%" },
    captionNote:
      "Fanned tabletop card negatives & scoreboard tally array — exposed paper planes with blue void channels.",
    svgTitle: "Cyanotype digital contact study for Plate 03: Drunk Uno",
    svgMarkup: `
      <g transform="rotate(-16 250 320)">
        <rect x="108" y="108" width="172" height="260" fill="#a5d2e1" opacity="0.62"/>
        <rect x="124" y="124" width="140" height="228" fill="none" stroke="#f3f1de" stroke-width="2.5" opacity="0.78"/>
        <ellipse cx="194" cy="238" rx="48" ry="82" transform="rotate(18 194 238)" fill="none" stroke="#f3f1de" stroke-width="4" opacity="0.72"/>
      </g>
      <g transform="rotate(-4 295 300)">
        <rect x="206" y="96" width="176" height="268" fill="#f3f1de" opacity="0.66"/>
        <rect x="222" y="112" width="144" height="236" fill="none" stroke="#083e78" stroke-width="3" opacity="0.82"/>
        <ellipse cx="294" cy="230" rx="52" ry="86" transform="rotate(18 294 230)" fill="#083e78" opacity="0.78"/>
        <path d="M276 196 L312 196 L284 264" fill="none" stroke="#f3f1de" stroke-width="5" stroke-linecap="square" opacity="0.88"/>
      </g>
      <g transform="rotate(12 350 310)">
        <rect x="296" y="118" width="176" height="268" fill="#f3f1de" opacity="0.78"/>
        <rect x="312" y="134" width="144" height="236" fill="none" stroke="#083e78" stroke-width="2.5" opacity="0.86"/>
        <ellipse cx="384" cy="252" rx="50" ry="84" transform="rotate(18 384 252)" fill="none" stroke="#083e78" stroke-width="5" opacity="0.84"/>
        <path d="M358 238 L410 238 M384 212 L384 264" stroke="#083e78" stroke-width="5" opacity="0.86"/>
      </g>
      <!-- Scoreboard tally grid below fanned cards -->
      <line x1="72" y1="436" x2="528" y2="436" stroke="#f3f1de" stroke-width="2" opacity="0.82"/>
      <rect x="72" y="454" width="128" height="14" fill="#f3f1de" opacity="0.78"/>
      <rect x="72" y="478" width="212" height="14" fill="#a5d2e1" opacity="0.70"/>
      <rect x="72" y="502" width="164" height="14" fill="#f3f1de" opacity="0.66"/>
      <rect x="364" y="454" width="28" height="28" fill="none" stroke="#f3f1de" stroke-width="2" opacity="0.82"/>
      <rect x="404" y="454" width="28" height="28" fill="#a5d2e1" opacity="0.72"/>
      <rect x="444" y="454" width="28" height="28" fill="#f3f1de" opacity="0.82"/>
      <rect x="484" y="454" width="28" height="28" fill="none" stroke="#a5d2e1" stroke-width="2" opacity="0.78"/>
      <line x1="40" y1="68" x2="124" y2="68" stroke="#a5d2e1" stroke-width="2" opacity="0.72"/>
      <line x1="476" y1="84" x2="560" y2="84" stroke="#a5d2e1" stroke-width="2" opacity="0.72"/>
    `,
  },
  {
    id: "04",
    group: "SYSTEMS & CAD",
    title: "Embedded, CAD & Linux ARM64 Tooling",
    subtitle: "DarkShadowShell-ARM64, HideOemUnlock, SolidWorks",
    observation:
      "Hardware-adjacent utilities and mechanical design studies spanning DarkShadowShell-ARM64 (QML/Wayland shell dotfiles), HideOemUnlock (Android shell script utility), and SolidWorks orthographic CAD assemblies.",
    specs: [
      ["Repositories", "DarkShadowShell-ARM64 · HideOemUnlock"],
      ["Stack", "QML · Shell · Wayland · SolidWorks CAD"],
      ["Focus", "ARM64 Linux environment, device scripts, mechanical CAD"],
    ],
    links: [
      { label: "DarkShadowShell-ARM64", href: "https://github.com/leeprky/DarkShadowShell-ARM64" },
      { label: "HideOemUnlock", href: "https://github.com/leeprky/HideOemUnlock" },
    ],
    cropOrigin: { x: "48%", y: "46%" },
    captionNote:
      "Orthographic CAD flange projection & 64-bit ARM register grid — precision mechanical voids on Prussian blue.",
    svgTitle: "Cyanotype digital contact study for Plate 04: Embedded, CAD & Linux ARM64 Tooling",
    svgMarkup: `
      <!-- Orthographic CAD assembly cross-section -->
      <rect x="76" y="74" width="248" height="248" fill="none" stroke="#f3f1de" stroke-width="3" opacity="0.82"/>
      <rect x="108" y="106" width="184" height="184" fill="#a5d2e1" opacity="0.62"/>
      <circle cx="200" cy="198" r="68" fill="#083e78" opacity="0.90"/>
      <circle cx="200" cy="198" r="46" fill="none" stroke="#f3f1de" stroke-width="3" opacity="0.86"/>
      <circle cx="200" cy="198" r="18" fill="#f3f1de" opacity="0.80"/>
      <line x1="56" y1="198" x2="344" y2="198" stroke="#f3f1de" stroke-width="1.5" stroke-dasharray="10 6" opacity="0.78"/>
      <line x1="200" y1="54" x2="200" y2="342" stroke="#f3f1de" stroke-width="1.5" stroke-dasharray="10 6" opacity="0.78"/>
      <circle cx="128" cy="126" r="10" fill="#083e78" stroke="#f3f1de" stroke-width="2" opacity="0.86"/>
      <circle cx="272" cy="126" r="10" fill="#083e78" stroke="#f3f1de" stroke-width="2" opacity="0.86"/>
      <circle cx="128" cy="270" r="10" fill="#083e78" stroke="#f3f1de" stroke-width="2" opacity="0.86"/>
      <circle cx="272" cy="270" r="10" fill="#083e78" stroke="#f3f1de" stroke-width="2" opacity="0.86"/>
      <!-- ARM64 4x4 register matrix -->
      <rect x="372" y="74" width="34" height="34" fill="#f3f1de" opacity="0.84"/>
      <rect x="414" y="74" width="34" height="34" fill="#a5d2e1" opacity="0.68"/>
      <rect x="456" y="74" width="34" height="34" fill="none" stroke="#f3f1de" stroke-width="2" opacity="0.78"/>
      <rect x="498" y="74" width="34" height="34" fill="#f3f1de" opacity="0.72"/>
      <rect x="372" y="116" width="34" height="34" fill="none" stroke="#a5d2e1" stroke-width="2" opacity="0.76"/>
      <rect x="414" y="116" width="34" height="34" fill="#f3f1de" opacity="0.88"/>
      <rect x="456" y="116" width="34" height="34" fill="#a5d2e1" opacity="0.70"/>
      <rect x="498" y="116" width="34" height="34" fill="none" stroke="#f3f1de" stroke-width="2" opacity="0.78"/>
      <rect x="372" y="158" width="34" height="34" fill="#a5d2e1" opacity="0.72"/>
      <rect x="414" y="158" width="34" height="34" fill="none" stroke="#f3f1de" stroke-width="2" opacity="0.80"/>
      <rect x="456" y="158" width="34" height="34" fill="#f3f1de" opacity="0.84"/>
      <rect x="498" y="158" width="34" height="34" fill="#a5d2e1" opacity="0.64"/>
      <rect x="372" y="200" width="34" height="34" fill="#f3f1de" opacity="0.66"/>
      <rect x="414" y="200" width="34" height="34" fill="#a5d2e1" opacity="0.76"/>
      <rect x="456" y="200" width="34" height="34" fill="none" stroke="#a5d2e1" stroke-width="2" opacity="0.78"/>
      <rect x="498" y="200" width="34" height="34" fill="#f3f1de" opacity="0.86"/>
      <!-- Shell chevrons & side elevation projection -->
      <rect x="76" y="376" width="248" height="114" fill="none" stroke="#a5d2e1" stroke-width="2.5" opacity="0.78"/>
      <rect x="108" y="398" width="184" height="70" fill="#f3f1de" opacity="0.64"/>
      <rect x="154" y="398" width="92" height="70" fill="#083e78" opacity="0.84"/>
      <polyline points="384,386 418,422 384,458" fill="none" stroke="#f3f1de" stroke-width="7" stroke-linecap="square" opacity="0.88"/>
      <line x1="436" y1="458" x2="528" y2="458" stroke="#a5d2e1" stroke-width="7" opacity="0.82"/>
      <line x1="372" y1="306" x2="532" y2="306" stroke="#f3f1de" stroke-width="2" opacity="0.74"/>
      <line x1="372" y1="324" x2="492" y2="324" stroke="#a5d2e1" stroke-width="2" opacity="0.68"/>
    `,
  },
];

const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
const darkPreference = window.matchMedia("(prefers-color-scheme: dark)");

function readStoredScheme() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function writeStoredScheme(value) {
  try {
    if (value === null) {
      localStorage.removeItem(STORAGE_KEY);
    } else {
      localStorage.setItem(STORAGE_KEY, value);
    }
  } catch {
    // Ignore storage errors when site data is unavailable
  }
}

function resolveEffectiveScheme(storedScheme) {
  if (storedScheme === "light" || storedScheme === "dark") {
    return storedScheme;
  }
  return darkPreference.matches ? "dark" : "light";
}

function initColorSchemeToggle() {
  const toggleBtn = document.querySelector("[data-scheme-toggle]");
  const labelEl = document.querySelector("[data-scheme-label]");
  if (!toggleBtn || !colorSchemeMeta) return;

  function syncUI(storedScheme) {
    colorSchemeMeta.content = storedScheme ?? "light dark";
    const active = resolveEffectiveScheme(storedScheme);
    toggleBtn.setAttribute("aria-pressed", String(active === "dark"));
    if (labelEl) {
      labelEl.textContent = active === "dark" ? "Scheme: Dark" : "Scheme: Light";
    }
  }

  syncUI(readStoredScheme());

  toggleBtn.addEventListener("click", () => {
    const current = resolveEffectiveScheme(readStoredScheme());
    const next = current === "dark" ? "light" : "dark";
    writeStoredScheme(next);
    syncUI(next);
  });

  darkPreference.addEventListener("change", () => {
    if (readStoredScheme() === null) {
      syncUI(null);
    }
  });

  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY) {
      syncUI(readStoredScheme());
    }
  });
}

function initAtlasFolio() {
  const viewport = document.querySelector("[data-print-viewport]");
  const svgEl = document.querySelector("[data-print-svg]");
  const printCodeEl = document.querySelector("[data-print-code]");
  const printCaptionEl = document.querySelector("[data-print-caption]");
  const detailToggleBtn = document.querySelector("[data-detail-toggle]");

  const plateNumberEl = document.querySelector("[data-plate-number]");
  const plateGroupEl = document.querySelector("[data-plate-group]");
  const plateTitleEl = document.querySelector("[data-plate-title]");
  const plateSubtitleEl = document.querySelector("[data-plate-subtitle]");
  const plateObsEl = document.querySelector("[data-plate-observation]");
  const plateSpecsEl = document.querySelector("[data-plate-specs]");
  const plateLinksEl = document.querySelector("[data-plate-links]");
  const announcementEl = document.querySelector("[data-plate-announcement]");

  const prevBtn = document.querySelector("[data-plate-prev]");
  const nextBtn = document.querySelector("[data-plate-next]");

  const lookupInput = document.querySelector("[data-lookup-input]");
  const lookupClearBtn = document.querySelector("[data-lookup-clear]");
  const lookupResetBtn = document.querySelector("[data-lookup-reset]");
  const lookupCountEl = document.querySelector("[data-lookup-count]");
  const registerListEl = document.querySelector("[data-register-list]");
  const registerEmptyEl = document.querySelector("[data-register-empty]");
  const registerEmptyTextEl = document.querySelector("[data-register-empty-text]");

  if (
    !viewport ||
    !svgEl ||
    !detailToggleBtn ||
    !prevBtn ||
    !nextBtn ||
    !registerListEl
  ) {
    return;
  }

  let activeIndex = 0;
  let isDetailView = false;

  const registerItems = Array.from(registerListEl.querySelectorAll("[data-plate-id]"));
  const registerButtons = Array.from(registerListEl.querySelectorAll("[data-plate-select]"));

  function setDetailMode(nextDetail) {
    isDetailView = nextDetail;
    const plate = PLATES[activeIndex];
    viewport.dataset.viewMode = isDetailView ? "detail" : "whole";
    detailToggleBtn.setAttribute("aria-pressed", String(isDetailView));
    if (printCodeEl) {
      const modeLabel = isDetailView ? "DETAIL CROP" : "WHOLE FIELD";
      printCodeEl.textContent = `DIGITAL CONTACT STUDY ${plate.id} · ${modeLabel}`;
    }
  }

  function renderSpecs(specs) {
    if (!plateSpecsEl) return;
    const fragment = document.createDocumentFragment();
    for (const [term, value] of specs) {
      const dt = document.createElement("dt");
      dt.textContent = term;
      const dd = document.createElement("dd");
      dd.textContent = value;
      fragment.append(dt, dd);
    }
    plateSpecsEl.replaceChildren(fragment);
  }

  function renderLinks(links) {
    if (!plateLinksEl) return;
    const fragment = document.createDocumentFragment();
    for (const item of links) {
      const link = document.createElement("a");
      link.className = "specimen-ext-link";
      link.href = item.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = item.label;
      fragment.append(link);
    }
    plateLinksEl.replaceChildren(fragment);
  }

  function renderPlate(index, { announce = false, retainFocusTarget = null } = {}) {
    activeIndex = (index + PLATES.length) % PLATES.length;
    const plate = PLATES[activeIndex];

    // Always reset Whole / Detail to Whole when changing plates
    setDetailMode(false);

    viewport.style.setProperty("--crop-origin-x", plate.cropOrigin.x);
    viewport.style.setProperty("--crop-origin-y", plate.cropOrigin.y);

    svgEl.innerHTML = `<title id="print-svg-title">${plate.svgTitle}</title>${plate.svgMarkup}`;
    if (printCaptionEl) printCaptionEl.textContent = plate.captionNote;

    const total = String(PLATES.length).padStart(2, "0");
    if (plateNumberEl) plateNumberEl.textContent = `PLATE ${plate.id} / ${total}`;
    if (plateGroupEl) plateGroupEl.textContent = plate.group;
    if (plateTitleEl) plateTitleEl.textContent = plate.title;
    if (plateSubtitleEl) plateSubtitleEl.textContent = plate.subtitle;
    if (plateObsEl) plateObsEl.textContent = plate.observation;

    renderSpecs(plate.specs);
    renderLinks(plate.links);

    for (const btn of registerButtons) {
      btn.setAttribute("aria-current", String(btn.dataset.plateSelect === plate.id));
    }

    if (announce && announcementEl) {
      announcementEl.textContent = `Plate ${plate.id} of ${total}: ${plate.title}, ${plate.group}.`;
    }

    if (retainFocusTarget && typeof retainFocusTarget.focus === "function") {
      retainFocusTarget.focus({ preventScroll: true });
    }
  }

  detailToggleBtn.addEventListener("click", () => {
    setDetailMode(!isDetailView);
  });

  prevBtn.addEventListener("click", () => {
    renderPlate(activeIndex - 1, { announce: true, retainFocusTarget: prevBtn });
  });

  nextBtn.addEventListener("click", () => {
    renderPlate(activeIndex + 1, { announce: true, retainFocusTarget: nextBtn });
  });

  for (const btn of registerButtons) {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.plateSelect;
      const targetIndex = PLATES.findIndex((p) => p.id === targetId);
      if (targetIndex === -1) return;

      renderPlate(targetIndex, { announce: true });

      const sheet = document.querySelector(".plate-sheet");
      if (sheet) {
        const rect = sheet.getBoundingClientRect();
        if (rect.top < 0 || rect.bottom < 80) {
          const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          sheet.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
        }
      }
    });
  }

  function matchesQuery(plate, normalizedQuery) {
    if (!normalizedQuery) return true;
    const haystack = [
      plate.id,
      plate.group,
      plate.title,
      plate.subtitle,
      plate.observation,
      ...plate.specs.flat(),
      ...plate.links.map((link) => link.label),
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  }

  function applyLookupFilter() {
    if (!lookupInput) return;
    const rawQuery = lookupInput.value;
    const normalized = rawQuery.trim().toLowerCase();

    let visibleCount = 0;
    for (const item of registerItems) {
      const plate = PLATES.find((p) => p.id === item.dataset.plateId);
      const isMatch = plate ? matchesQuery(plate, normalized) : false;
      item.hidden = !isMatch;
      if (isMatch) visibleCount += 1;
    }

    if (lookupClearBtn) {
      lookupClearBtn.disabled = rawQuery.length === 0;
    }

    if (lookupCountEl) {
      const noun = visibleCount === 1 ? "plate" : "plates";
      lookupCountEl.textContent = `${visibleCount} of ${PLATES.length} ${noun}`;
    }

    if (registerEmptyEl) {
      registerEmptyEl.hidden = visibleCount > 0;
      if (visibleCount === 0 && registerEmptyTextEl) {
        registerEmptyTextEl.textContent = `No specimen plates match "${rawQuery.trim()}".`;
      }
    }
  }

  function resetLookupFilter() {
    if (!lookupInput) return;
    lookupInput.value = "";
    applyLookupFilter();
    lookupInput.focus();
  }

  if (lookupInput) {
    lookupInput.addEventListener("input", applyLookupFilter);
  }

  if (lookupClearBtn) {
    lookupClearBtn.addEventListener("click", resetLookupFilter);
  }

  if (lookupResetBtn) {
    lookupResetBtn.addEventListener("click", resetLookupFilter);
  }

  // Support optional #plate-01..#plate-04 hash entry
  const hashMatch = window.location.hash.match(/^#plate-(0[1-4])$/);
  if (hashMatch) {
    const initialIndex = PLATES.findIndex((p) => p.id === hashMatch[1]);
    if (initialIndex !== -1) {
      renderPlate(initialIndex);
    }
  }
}

initColorSchemeToggle();
initAtlasFolio();
