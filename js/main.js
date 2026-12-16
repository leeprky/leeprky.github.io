const STORAGE_KEY = "color-scheme";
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
    // Ignore storage errors when site data is blocked
  }
}

function applyScheme(storedScheme) {
  if (!colorSchemeMeta) return;
  colorSchemeMeta.content = storedScheme ?? "light dark";
}

function initThemeToggle() {
  const toggleBtn = document.querySelector("[data-theme-toggle]");
  if (!toggleBtn || !colorSchemeMeta) return;

  toggleBtn.addEventListener("click", () => {
    const systemScheme = darkPreference.matches ? "dark" : "light";
    const renderedScheme = readStoredScheme() ?? systemScheme;
    const targetScheme = renderedScheme === "dark" ? "light" : "dark";
    const nextStored = targetScheme === systemScheme ? null : targetScheme;

    writeStoredScheme(nextStored);
    applyScheme(nextStored);
  });

  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY) {
      applyScheme(readStoredScheme());
    }
  });
}

function initProjectFilter() {
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn[data-filter]"));
  const filterItems = Array.from(document.querySelectorAll("[data-category]"));
  const sections = Array.from(document.querySelectorAll("[data-section-group]"));
  const statusEl = document.querySelector("[data-filter-status]");

  if (filterButtons.length === 0 || filterItems.length === 0) return;

  function applyFilter(filter) {
    for (const btn of filterButtons) {
      btn.setAttribute("aria-pressed", String(btn.dataset.filter === filter));
    }

    let visibleCount = 0;
    for (const item of filterItems) {
      const categories = (item.dataset.category ?? "").split(/\s+/).filter(Boolean);
      const isVisible = filter === "all" || categories.includes(filter);
      item.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    }

    for (const section of sections) {
      const visibleChildren = section.querySelectorAll("[data-category]:not([hidden])");
      section.hidden = visibleChildren.length === 0;
    }

    if (statusEl) {
      const labels = {
        all: "ALL",
        featured: "FEATURED",
        apps: "APPS",
        themes: "THEMES & TOOLS",
      };
      const label = labels[filter] ?? "MODULES";
      const total = String(filterItems.length).padStart(2, "0");
      const visible = String(visibleCount).padStart(2, "0");
      statusEl.textContent = `SHOWING ${visible} / ${total} MODULES · ${label}`;
    }
  }

  for (const btn of filterButtons) {
    btn.addEventListener("click", () => {
      applyFilter(btn.dataset.filter ?? "all");
    });
  }
}

initThemeToggle();
initProjectFilter();
