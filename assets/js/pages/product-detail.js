"use strict";

import { qs, qsa, setText } from "../core/dom.js?v=20261208.2";
import { delegate } from "../core/events.js?v=20261208.2";
import { getQueryParam } from "../core/utils.js?v=20261208.2";
import {
  createStarRow,
  getFallbackImage,
  getRoleMode,
  loadProducts,
  setRoleMode,
  showToast
} from "../core/products-store.js?v=20261208.2";
import { renderPdpBuyBox, renderPdpMedia, renderPdpSections } from "./pdp-render.js?v=20261208.2";

function syncPdpRole(root, role) {
  for (const btn of qsa('[data-js="role-btn"]', root)) {
    const active = btn.getAttribute("data-role") === role;
    btn.classList.toggle("role-pill__btn--active", active);
    btn.setAttribute("aria-pressed", String(active));
  }
}

function setAllAccordions(root, expanded) {
  for (const trig of qsa('[data-pdp-dossier="true"] [data-js="accordion-trigger"]', root)) {
    const panel = document.getElementById(trig.getAttribute("aria-controls") || "");
    trig.setAttribute("aria-expanded", String(expanded));
    if (panel) panel.hidden = !expanded;
  }
  const btn = qs('[data-js="dossier-toggle-all"]', root);
  if (btn) {
    btn.setAttribute("aria-expanded", String(expanded));
    setText(btn, expanded ? "Collapse All" : "Expand All");
  }
}

/**
 * Initializes Jerry's Split Sticky & Tabbed Product Detail page (?id=<id>).
 * @returns {Promise<void>}
 */
export async function initProductDetailPage() {
  const root = qs('[data-js="page-product-detail"]');
  if (!root) return;

  const allProducts = await loadProducts();
  if (allProducts.length === 0) return;

  const reqId = getQueryParam("id", "") || getQueryParam("model", "");
  const product = allProducts.find((p) => p.id === reqId)
    || allProducts.find((p) => p.id === "9ff1077b-2ec5-48ab-81a8-d42a05c231b8")
    || allProducts[0];

  let role = getRoleMode();

  function renderPage() {
    document.title = `${product.name} | Jerry's Heating & Cooling`;
    syncPdpRole(root, role);
    setText(qs('[data-js="pdp-crumb-cat"]', root), product.originalCategory || product.category);
    setText(qs('[data-js="pdp-crumb-model"]', root), product.name);
    setText(qs('[data-js="pdp-brand"]', root), product.brand || "OEM Certified");
    setText(qs('[data-js="pdp-eff-badge"]', root), product.efficiency || "High Efficiency");
    setText(qs('[data-js="pdp-title"]', root), product.name);
    setText(qs('[data-js="pdp-tab-rev-label"]', root), `Verified Customer Reviews (${(product.reviews || []).length})`);
    setText(qs('[data-js="pdp-bar-name"]'), product.name);
    setText(qs('[data-js="pdp-bar-meta"]'), `${product.brand} • ${product.efficiency || "Certified Install"}`);

    const topStars = qs('[data-js="pdp-top-stars"]', root);
    if (topStars) {
      topStars.textContent = "";
      topStars.append(createStarRow(product.avgRating));
    }
    setText(qs('[data-js="pdp-top-rating-text"]', root), `${Number(product.avgRating || 5).toFixed(1)} (${product.reviewCount || 0} verified reviews)`);

    renderPdpMedia(root, product);
    renderPdpBuyBox(root, product, role);
    renderPdpSections(root, product, allProducts, role);
  }

  delegate(root, "click", '[data-js="role-btn"]', (_e, btn) => {
    role = btn.getAttribute("data-role") || "consumer";
    setRoleMode(role);
    renderPage();
    showToast(role === "employee" ? "Field Tech mode unlocked: trade cost & local vendor stock active." : "Homeowner View active.", role === "employee" ? "success" : "info");
  });

  delegate(root, "click", '[data-js="dossier-toggle-all"]', (_e, btn) => {
    setAllAccordions(root, btn.getAttribute("aria-expanded") !== "true");
  });

  delegate(root, "click", '[data-js="jump-reviews"]', () => {
    const trig = qs('[data-rev-trigger="true"]', root);
    const panel = document.getElementById("panel-reviews");
    if (trig) trig.setAttribute("aria-expanded", "true");
    if (panel) panel.hidden = false;
  });

  delegate(root, "click", '[data-js="pdp-thumb"]', (_e, btn) => {
    const idx = Number(btn.getAttribute("data-index"));
    const thumbs = (product.thumbnails && product.thumbnails.length) ? product.thumbnails : [];
    const item = thumbs[idx];
    const mainImg = qs('[data-js="pdp-main-img"]', root);
    if (!item || !(mainImg instanceof HTMLImageElement)) return;
    mainImg.src = item.img || getFallbackImage(product);
    mainImg.alt = `${item.label || product.name} - ${item.caption || ""}`;
    setText(qs('[data-js="pdp-view-status"]', root), `View: ${item.label || "Angle"} - ${item.caption || product.name}`);
    for (const el of qsa('[data-js="pdp-thumb"]', root)) {
      const active = el === btn;
      el.classList.toggle("pdp-thumb--active", active);
      el.setAttribute("aria-pressed", String(active));
    }
  });

  delegate(root, "click", '[data-js="pdp-variant"]', (_e, btn) => {
    const price = Number(btn.getAttribute("data-price"));
    const sku = btn.getAttribute("data-sku") || "";
    const stock = (btn.getAttribute("data-stock") || "in_stock").replace("_", " ");
    const priceEl = qs('[data-js="pdp-live-price"]', root);
    if (priceEl && !Number.isNaN(price)) {
      priceEl.textContent = role === "employee" ? `$${price.toFixed(2)} (Tech Cost)` : `$${price.toFixed(2)}`;
    }
    setText(qs('[data-js="pdp-sku"]', root), `Selected SKU: ${sku} | Status: ${stock}`);
    for (const el of qsa('[data-js="pdp-variant"]', root)) {
      const active = el === btn;
      el.classList.toggle("pdp-capacity__pill--active", active);
      el.setAttribute("aria-pressed", String(active));
    }
  });

  delegate(root, "click", '[data-js="review-vote"]', (_e, btn) => {
    if (btn.classList.contains("review-vote-btn--voted")) return;
    btn.classList.add("review-vote-btn--voted");
    const next = (Number(btn.getAttribute("data-votes")) || 0) + 1;
    btn.setAttribute("data-votes", String(next));
    setText(qs('[data-js="vote-label"]', btn), `Helpful (${next})`);
  });

  delegate(root, "click", '[data-js="emp-modify-toggle"]', (_e, btn) => {
    const box = qs(`[data-js="emp-modify-box"][data-id="${btn.getAttribute("data-id")}"]`, root);
    if (box) box.hidden = !box.hidden;
  });

  delegate(root, "click", '[data-js="emp-price-save"]', (_e, btn) => {
    const box = qs(`[data-js="emp-modify-box"][data-id="${btn.getAttribute("data-id")}"]`, root);
    const inp = qs('[data-js="emp-price-input"]', box);
    const val = parseFloat(inp ? inp.value : "");
    if (!Number.isNaN(val) && val > 0) {
      product.price_from = val;
      showToast(`Price updated to $${val.toFixed(2)}.`, "success");
      renderPage();
    }
  });

  delegate(root, "click", '[data-js="emp-add-stock"]', () => {
    showToast(`Added "${product.name}" to Plainfield truck stock requisition.`, "success");
  });

  delegate(root, "click", '[data-js="emp-flag"]', (_e, btn) => {
    if (btn.getAttribute("data-flag") === "discontinued") product.isDiscontinued = !product.isDiscontinued;
    else product.discontinuedType = product.discontinuedType === "alternative" ? "no_longer_available" : "alternative";
    showToast("Updated equipment status flags.", "warning");
    renderPage();
  });

  renderPage();
}
