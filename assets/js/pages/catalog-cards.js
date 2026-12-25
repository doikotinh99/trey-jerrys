"use strict";

import { createEl } from "../core/dom.js?v=20261224.3";
import {
  createStarRow,
  getFallbackImage,
  getProductAirflow,
  getProductSector,
  getProductStage,
  getProductWidth
} from "../core/products-store.js?v=20261224.3";
import { buildAltBanner, buildDiscontinuedStamp, buildEmployeePanel } from "../components/catalog-emp.js?v=20261224.3";

/**
 * Renders Jerry's Showroom horizontal split cards (2-col editorial or compact list).
 * @param {Element|null} container - Grid container element.
 * @param {Array<Object>} items - Page slice of products.
 * @param {string} roleMode - "consumer" or "employee".
 * @param {string} viewMode - "showroom" or "compact".
 * @returns {void}
 */
export function renderCatalogCards(container, items, roleMode, viewMode) {
  if (!container) return;
  container.textContent = "";
  container.classList.toggle("showroom-grid--compact", viewMode === "compact");

  for (const p of items) {
    const href = `./product-detail.html?id=${encodeURIComponent(p.id)}`;
    const card = createEl("article", { className: "showroom-card" });

    const media = createEl("a", { className: "showroom-card__media", attrs: { href } });
    const img = createEl("img", {
      className: "showroom-card__img",
      attrs: { src: p.primaryImage || getFallbackImage(p), alt: p.name, width: "320", height: "240", loading: "lazy" }
    });
    img.addEventListener("error", () => { img.src = getFallbackImage(p); }, { once: true });
    media.append(img);
    if (p.tag) {
      media.append(createEl("span", {
        className: p.promo_title ? "showroom-card__tag showroom-card__tag--promo" : "showroom-card__tag",
        text: p.tag
      }));
    }
    const stamp = buildDiscontinuedStamp(p);
    if (stamp) media.append(stamp);

    const body = createEl("div", { className: "showroom-card__body" });
    const kicker = createEl("div", { className: "showroom-card__kicker" });
    const isAccessory = Boolean(
      p.is_part || p.category === "parts" || p.category === "filters" || p.category === "thermostats"
    );
    const effLabel = isAccessory ? (p.series || "OEM") : (p.efficiency || p.series || "HVAC");
    const sameAsTag = Boolean(p.tag && effLabel.trim().toLowerCase() === p.tag.trim().toLowerCase());
    kicker.append(createEl("span", { text: `${p.brand} • ${getProductSector(p)}` }));
    if (effLabel && !sameAsTag) {
      kicker.append(createEl("span", { className: "showroom-card__eff", text: effLabel }));
    }

    const title = createEl("h3", { className: "showroom-card__title" });
    title.append(createEl("a", { className: "showroom-card__title-link", text: p.name, attrs: { href } }));

    const rating = createEl("div", { className: "showroom-card__rating" });
    rating.append(createStarRow(p.avgRating), createEl("span", { text: `${Number(p.avgRating || 5).toFixed(1)} (${p.reviewCount || 0} reviews)` }));

    const spot = createEl("p", { className: "showroom-card__spot", text: p.spot_text || p.primaryCaption || "" });

    const specs = createEl("div", { className: "showroom-card__specs" });
    const stageText = getProductStage(p) === "two" ? "Two Stage" : getProductStage(p) === "variable" ? "Variable" : "Single Stage";
    const pairs = isAccessory
      ? [
          ["Category", getProductSector(p)],
          ["Brand", p.brand || "OEM"],
          ["Series", p.series || "Direct Fit"],
          ["Stock", p.specialOrder ? "Special Order" : "Local Stock"]
        ]
      : [
          ["Stage", stageText],
          ["Airflow", getProductAirflow(p) === "downflow" ? "Downflow" : "Upflow"],
          ["Cabinet", getProductWidth(p)],
          ["Capacity", p.btu || "Standard"]
        ];
    for (const [k, v] of pairs) {
      const cell = createEl("div", { className: "showroom-card__spec" });
      cell.append(createEl("strong", { text: k }), createEl("span", { text: v }));
      specs.append(cell);
    }

    const foot = createEl("div", { className: "showroom-card__foot" });
    const rawPrice = p.price_from ? `$${Number(p.price_from).toFixed(2)}` : "Call for Quote";
    const priceClass = roleMode === "employee"
      ? "showroom-card__price showroom-card__price--tech"
      : p.isDiscontinued ? "showroom-card__price showroom-card__price--strike" : "showroom-card__price";
    const priceWrap = createEl("div");
    priceWrap.append(
      createEl("span", { className: priceClass, text: p.price_from ? `From ${rawPrice}` : rawPrice }),
      roleMode === "employee" ? createEl("div", { className: "showroom-card__spot", text: "Tech Wholesale" }) : ""
    );

    const btns = createEl("div", { className: "showroom-card__btns" });
    btns.append(
      createEl("a", { className: "btn btn--primary showroom-card__btn", text: "Inspect Model", attrs: { href } }),
      createEl("a", { className: "btn btn--secondary showroom-card__btn", text: "Call", attrs: { href: "tel:+18157917447" } })
    );
    foot.append(priceWrap, btns);

    body.append(kicker, title, rating, spot, specs);
    const alt = buildAltBanner(p);
    if (alt) body.append(alt);
    body.append(foot);
    if (roleMode === "employee") body.append(buildEmployeePanel(p));

    card.append(media, body);
    container.append(card);
  }
}

/**
 * Renders pagination buttons when totalPages > 1.
 * @param {Element|null} container - Pagination container.
 * @param {number} currentPage - Active page index (1-based).
 * @param {number} totalPages - Total page count.
 * @returns {void}
 */
export function renderPagination(container, currentPage, totalPages) {
  if (!container) return;
  container.textContent = "";
  if (totalPages <= 1) return;
  for (let i = 1; i <= totalPages; i += 1) {
    container.append(createEl("button", {
      className: i === currentPage ? "page-btn page-btn--active" : "page-btn",
      text: String(i),
      attrs: { type: "button", "data-js": "page-btn", "data-page": String(i), ...(i === currentPage ? { "aria-current": "page" } : {}) }
    }));
  }
}
