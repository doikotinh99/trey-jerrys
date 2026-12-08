"use strict";

import { qs, qsa } from "../core/dom.js?v=20261208.2";
import { delegate } from "../core/events.js?v=20261208.2";

/**
 * Copies text to the clipboard using Clipboard API with a DOM fallback.
 * @param {string} value - Promo code to copy.
 * @returns {Promise<boolean>} Whether copy succeeded.
 */
async function copyText(value) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch (_err) {
      // Fallback below
    }
  }
  const ta = document.createElement("textarea");
  ta.value = value;
  ta.setAttribute("readonly", "");
  ta.className = "sr-only";
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch (_err) {
    ok = false;
  }
  document.body.removeChild(ta);
  return ok;
}

/**
 * Initializes print-coupon and copy-code buttons sitewide.
 * @returns {void}
 */
export function initCouponPrint() {
  const grid = qs('[data-js="coupon-grid"]');
  if (grid) {
    delegate(grid, "click", '[data-js="print-coupon"]', (_event, btn) => {
      const cards = qsa('[data-js="coupon-card"]', grid);
      for (const card of cards) {
        card.classList.remove("coupon-card--print-target");
      }
      const targetCard = btn.closest('[data-js="coupon-card"]');
      if (targetCard) {
        targetCard.classList.add("coupon-card--print-target");
      }
      window.print();
    });
  }

  delegate(document, "click", '[data-js="copy-code"]', async (_event, btn) => {
    const code = btn.getAttribute("data-code");
    if (!code) return;
    await copyText(code);
    const original = btn.getAttribute("data-label") || btn.textContent;
    btn.setAttribute("data-label", original);
    btn.textContent = "Copied!";
    btn.classList.add("is-copied");
    window.setTimeout(() => {
      btn.textContent = original;
      btn.classList.remove("is-copied");
    }, 2200);
  });
}
