"use strict";

import { initMobileMenu } from "./components/menu.js?v=20261208.2";
import { initScrollUi } from "./components/scroll-ui.js?v=20261208.2";
import { initAccordions } from "./components/accordion.js?v=20261208.2";
import { initCouponPrint } from "./components/coupon-print.js?v=20261208.2";
import { initMotionReveal } from "./components/motion-reveal.js?v=20261208.2";
import { initCatalogPage } from "./pages/catalog-page.js?v=20261208.2";
import { initProductDetailPage } from "./pages/product-detail.js?v=20261208.2";
import { initGlossaryPage } from "./pages/glossary.js?v=20261208.2";

/**
 * Application initializer executed once the DOM is ready.
 * @returns {void}
 */
function initApp() {
  initMobileMenu();
  initScrollUi();
  initAccordions();
  initCouponPrint();
  initMotionReveal();
  initCatalogPage();
  initProductDetailPage();
  initGlossaryPage();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
