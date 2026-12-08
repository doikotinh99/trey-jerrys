"use strict";

/**
 * Validates an email address format.
 * @param {string} value - Raw email value.
 * @returns {boolean}
 */
export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

/**
 * Validates a 10-digit US phone number.
 * @param {string} value - Raw phone string.
 * @returns {boolean}
 */
export function isValidUsPhone(value) {
  const digits = value.replace(/\D/g, "");
  return digits.length === 10 || (digits.length === 11 && digits.startsWith("1"));
}

/**
 * Reads a query string parameter safely from window.location.search.
 * @param {string} key - Query parameter name.
 * @param {string} [fallback=""] - Default value if absent.
 * @returns {string}
 */
export function getQueryParam(key, fallback = "") {
  try {
    const params = new URLSearchParams(window.location.search);
    return params.get(key) || fallback;
  } catch {
    return fallback;
  }
}

/**
 * Reads a JSON value from localStorage safely.
 * @param {string} key - Storage key.
 * @param {*} [fallback=null] - Default fallback.
 * @returns {*}
 */
export function readStorage(key, fallback = null) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
