"use strict";

import { qs, qsa, setText, createEl } from "../core/dom.js?v=20261208.2";
import { createIcon, matchesCriteria } from "../core/products-store.js?v=20261208.2";

const DOCK_CATS = [
  ["all", "All Equipment", "icon-grid"],
  ["furnaces", "Furnaces & Heating", "icon-flame"],
  ["systems", "AC & Heat Pumps", "icon-snowflake"],
  ["filters", "Air Filters & IAQ", "icon-wind"],
  ["thermostats", "Controls & Thermostats", "icon-gears"],
  ["commercial", "Commercial", "icon-bolt"],
  ["parts", "OEM Parts", "icon-wrench"]
];

/**
 * Renders the top visual category icon dock with live BE product counts.
 * @param {Element|null} container - Category dock container.
 * @param {Array<Object>} products - Loaded HVAC products.
 * @param {string} activeCat - Active category slug.
 * @returns {void}
 */
export function renderCategoryDock(container, products, activeCat) {
  if (!container) return;
  container.textContent = "";
  for (const [slug, label, icon] of DOCK_CATS) {
    const count = slug === "all" ? products.length : products.filter((p) => matchesCriteria(p, { category: slug })).length;
    const active = activeCat === slug;
    const btn = createEl("button", {
      className: active ? "cat-dock__tile cat-dock__tile--active" : "cat-dock__tile",
      attrs: { type: "button", "data-js": "dock-cat", "data-cat": slug, "aria-pressed": String(active) }
    });
    btn.append(createIcon(icon, 15), createEl("span", { text: label }), createEl("span", { className: "cat-dock__count", text: String(count) }));
    container.append(btn);
  }
}

/**
 * Populates the Brand dropdown from live BE product records.
 * @param {Element|null} selectEl - Brand <select> element.
 * @param {Array<Object>} products - Loaded HVAC products.
 * @param {string} activeBrand - Active brand filter.
 * @returns {void}
 */
export function populateBrandSelect(selectEl, products, activeBrand) {
  if (!(selectEl instanceof HTMLSelectElement)) return;
  const brands = [...new Set(products.map((p) => p.brand).filter(Boolean))].sort();
  selectEl.textContent = "";
  selectEl.append(createEl("option", { text: "All Brands", attrs: { value: "all" } }));
  for (const b of brands) {
    selectEl.append(createEl("option", { text: b, attrs: { value: b } }));
  }
  selectEl.value = activeBrand;
}

/**
 * Renders removable active filter chips above the showroom grid.
 * @param {Element|null} container - Chips container.
 * @param {Object} state - Active filter state.
 * @returns {void}
 */
export function renderActiveChips(container, state) {
  if (!container) return;
  container.textContent = "";
  const entries = [
    ["category", "Category", state.category],
    ["stage", "Stage", state.stage],
    ["airflow", "Airflow", state.airflow],
    ["afue", "AFUE", state.afue],
    ["width", "Width", state.width],
    ["btu", "BTU", state.btu !== "all" ? `${Number(state.btu).toLocaleString()} BTU` : "all"],
    ["brand", "Brand", state.brand],
    ["search", "Search", state.search ? `"${state.search}"` : "all"]
  ];
  let count = 0;
  for (const [key, label, val] of entries) {
    if (!val || val === "all") continue;
    count += 1;
    container.append(createEl("button", {
      className: "filter-chip",
      text: `${label}: ${val} (Clear)`,
      attrs: { type: "button", "data-js": "chip-clear", "data-key": key }
    }));
  }
  if (count > 0) {
    container.append(createEl("button", {
      className: "filter-chip filter-chip--reset",
      text: "Reset All Filters",
      attrs: { type: "button", "data-js": "filters-reset" }
    }));
  }
}

/**
 * Sorts a copy of the filtered product list.
 * @param {Array<Object>} items - Filtered products.
 * @param {string} mode - Sort option key.
 * @returns {Array<Object>}
 */
export function sortProducts(items, mode) {
  const copy = [...items];
  if (mode === "price-asc") copy.sort((a, b) => (a.price_from || 99999) - (b.price_from || 99999));
  else if (mode === "price-desc") copy.sort((a, b) => (b.price_from || 0) - (a.price_from || 0));
  else if (mode === "rating-desc") copy.sort((a, b) => (b.avgRating || 0) - (a.avgRating || 0));
  else if (mode === "name-asc") copy.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
  return copy;
}

/**
 * Syncs Consumer / Employee segmented pill toggle and notice strip.
 * @param {Element} root - Catalog page root.
 * @param {string} role - "consumer" or "employee".
 * @returns {void}
 */
export function syncRoleUi(root, role) {
  const isEmp = role === "employee";
  const notice = qs('[data-js="showroom-notice"]', root);
  if (notice) notice.classList.toggle("showroom-notice--employee", isEmp);
  setText(qs('[data-js="notice-title"]', root), isEmp ? "Field Tech Trade Portal Active (Plainfield Depot):" : "Licensed Plainfield Installation Included:");
  setText(qs('[data-js="notice-text"]', root), isEmp
    ? "Wholesale trade pricing, local Ferguson/Johnstone stock, inline price adjustments, and truck stock tools unlocked."
    : "Jerry's installs, sizes, and warranties every system we supply across Plainfield, Joliet West Side, and Shorewood."
  );
  for (const btn of qsa('[data-js="role-btn"]', root)) {
    const active = btn.getAttribute("data-role") === role;
    btn.classList.toggle("role-pill__btn--active", active);
    btn.setAttribute("aria-pressed", String(active));
  }
}
