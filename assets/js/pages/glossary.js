"use strict";

import { qs, qsa, setText } from "../core/dom.js?v=20261208.2";
import { on } from "../core/events.js?v=20261208.2";

/**
 * Initializes live keyword filtering on the HVAC Glossary page.
 * @returns {void}
 */
export function initGlossaryPage() {
  const root = qs('[data-js="page-glossary"]');
  if (!root) return;

  const searchInput = qs('[data-js="glossary-filter"]', root);
  const items = qsa('[data-js="glossary-item"]', root);
  const countEl = qs('[data-js="glossary-count"]', root);
  if (!(searchInput instanceof HTMLInputElement)) return;

  on(searchInput, "input", () => {
    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    for (const item of items) {
      if (!(item instanceof HTMLElement)) continue;
      const matches = !query || item.textContent.toLowerCase().includes(query);
      item.hidden = !matches;
      if (matches) visibleCount += 1;
    }

    setText(countEl, `Showing ${visibleCount} of ${items.length} HVAC terms.`);
  });
}
