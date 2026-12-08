"use strict";

/**
 * Attaches an event listener to a target node.
 * @param {EventTarget|null} target - DOM element or document.
 * @param {string} eventName - Event name (e.g., "click", "submit").
 * @param {EventListenerOrEventListenerObject} handler - Event callback.
 * @returns {void}
 */
export function on(target, eventName, handler) {
  if (!target) return;
  target.addEventListener(eventName, handler);
}

/**
 * Registers a delegated event listener on a stable container element.
 * @param {Element|null} container - Ancestor container node.
 * @param {string} eventName - Event type to listen for.
 * @param {string} selector - Target descendant selector.
 * @param {(event: Event, matchedTarget: Element) => void} handler - Delegated callback.
 * @returns {void}
 */
export function delegate(container, eventName, selector, handler) {
  if (!container) return;
  container.addEventListener(eventName, (event) => {
    const matched = event.target instanceof Element ? event.target.closest(selector) : null;
    if (matched && container.contains(matched)) {
      handler(event, matched);
    }
  });
}
