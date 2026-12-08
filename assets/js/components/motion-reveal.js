"use strict";

import { qsa } from "../core/dom.js?v=20261208.2";

const ANIMATED_ICON_NAMES = new Set([
  "phone",
  "flame",
  "snowflake",
  "gears",
  "wrench",
  "wind",
  "bolt",
  "star",
  "shield",
  "clock",
  "check",
  "map-pin",
  "printer",
  "credit-card",
  "energy-dollar",
  "house-heart",
  "mail",
  "arrow-up"
]);

const AUTO_REVEAL_SELECTOR = [
  ".service-detail",
  ".process-card",
  ".coupon-card",
  ".redeem-card",
  ".rebate-card",
  ".plan-card",
  ".approval-card",
  ".pillar-card",
  ".coverage-panel",
  ".guide-article",
  ".info-panel",
  ".sitemap-card",
  ".story-split"
].join(", ");

const AMBIENT_ZONE_SELECTOR = [
  '[data-motion="ambient"]',
  ".page-header",
  ".showroom-hero",
  ".trust-bar",
  ".section",
  ".site-footer"
].join(", ");

/**
 * Auto-tags every sprite SVG icon on the page with its matching motion class
 * so icons across all pages animate smoothly with zero inline styles.
 * @returns {void}
 */
function tagSpriteIcons(root = document) {
  for (const svg of qsa("svg.icon", root)) {
    const useEl = svg.querySelector("use");
    if (!useEl) continue;
    const href = useEl.getAttribute("href") || useEl.getAttribute("xlink:href") || "";
    const match = href.match(/#icon-([a-z0-9-]+)/);
    if (!match) continue;
    const name = match[1];
    if (ANIMATED_ICON_NAMES.has(name)) {
      svg.classList.add(`icon-anim--${name}`);
    }
  }
}

/**
 * Initializes sitewide icon animations, scroll-triggered card reveals,
 * and viewport-aware ambient animation pausing for mobile battery savings.
 * @returns {void}
 */
export function initMotionReveal() {
  tagSpriteIcons(document);

  const mainEl = document.getElementById("main-content");
  if (mainEl && typeof window.MutationObserver === "function") {
    const iconObserver = new MutationObserver(() => tagSpriteIcons(mainEl));
    iconObserver.observe(mainEl, { childList: true, subtree: true });
  }

  for (const card of qsa(AUTO_REVEAL_SELECTOR)) {
    if (!card.hasAttribute("data-motion")) {
      card.setAttribute("data-motion", "reveal");
    }
  }

  for (const zone of qsa(AMBIENT_ZONE_SELECTOR)) {
    if (!zone.hasAttribute("data-motion")) {
      zone.setAttribute("data-motion", "ambient");
    }
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reveals = qsa('[data-motion="reveal"]');
  const ambients = qsa('[data-motion="ambient"]');

  if (reducedMotion || typeof window.IntersectionObserver !== "function") {
    for (const el of reveals) el.classList.add("is-in-view");
    for (const el of ambients) el.classList.add("is-animating");
    return;
  }

  document.documentElement.classList.add("has-motion");

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-in-view");
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.08, rootMargin: "0px 0px -16px 0px" }
  );

  for (const el of reveals) {
    revealObserver.observe(el);
  }

  const ambientObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        entry.target.classList.toggle("is-animating", entry.isIntersecting);
      }
    },
    { threshold: 0.02 }
  );

  for (const el of ambients) {
    ambientObserver.observe(el);
  }
}
