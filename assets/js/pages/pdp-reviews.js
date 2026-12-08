"use strict";

import { qs, setText, createEl } from "../core/dom.js?v=20261208.2";
import { createIcon, createStarRow } from "../core/products-store.js?v=20261208.2";

/**
 * Renders verified customer reviews, rating summary, and 5-star breakdown bars.
 * @param {Element} root - Page root node.
 * @param {Object} p - Shared BE product record.
 * @returns {void}
 */
export function renderReviews(root, p) {
  const revs = p.reviews || [];
  setText(qs('[data-js="rev-score"]', root), Number(p.avgRating || 5).toFixed(1));
  setText(qs('[data-js="rev-count"]', root), `Based on ${revs.length} verified reviews`);

  const scoreStars = qs('[data-js="rev-stars"]', root);
  if (scoreStars) {
    scoreStars.textContent = "";
    scoreStars.append(createStarRow(p.avgRating));
  }

  const bars = qs('[data-js="rev-bars"]', root);
  if (bars) {
    bars.textContent = "";
    for (let s = 5; s >= 1; s -= 1) {
      const count = revs.filter((r) => Math.round(r.rating) === s).length;
      const row = createEl("div", { className: "rev-bar-row" });
      const meter = createEl("progress", { className: "rev-bar-meter", attrs: { max: String(Math.max(1, revs.length)), value: String(count) } });
      row.append(createEl("span", { text: `${s} Stars` }), meter, createEl("span", { text: String(count) }));
      bars.append(row);
    }
  }

  const list = qs('[data-js="rev-list"]', root);
  if (!list) return;
  list.textContent = "";
  if (revs.length === 0) {
    list.append(createEl("p", { className: "pdp-buy__summary", text: "No homeowner reviews posted for this item yet. Call (815) 791-7447 to ask a technician about field performance." }));
    return;
  }

  for (const r of revs) {
    const card = createEl("article", { className: "review-card" });
    const head = createEl("div", { className: "review-card__head" });
    const left = createEl("div");
    left.append(createEl("strong", { text: r.reviewer_name }));
    if (r.is_verified_purchase) left.append(createEl("span", { className: "review-card__verified", text: "Verified Purchase" }));
    const dateStr = r.created_at ? new Date(r.created_at).toLocaleDateString("en-US", { month: "2-digit", day: "2-digit", year: "numeric" }) : "";
    head.append(left, createEl("span", { className: "review-card__date", text: dateStr }));

    const voteBtn = createEl("button", {
      className: "review-vote-btn",
      attrs: { type: "button", "data-js": "review-vote", "data-votes": String(r.helpful_votes || 0) }
    });
    voteBtn.append(createIcon("icon-thumb-up", 14), createEl("span", { text: `Helpful (${r.helpful_votes || 0})`, attrs: { "data-js": "vote-label" } }));

    card.append(head, createStarRow(r.rating), createEl("h3", { className: "review-card__title", text: r.title }), createEl("p", { className: "review-card__text", text: r.review_text }), voteBtn);
    list.append(card);
  }
}
