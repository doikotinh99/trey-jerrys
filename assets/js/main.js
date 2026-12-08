"use strict";

import { initMobileMenu } from "./components/menu.js";
import { initScrollUi } from "./components/scroll-ui.js";
import { initAccordions } from "./components/accordion.js";
import { initCouponPrint } from "./components/coupon-print.js";
import { initMotionReveal } from "./components/motion-reveal.js";
import { initCatalogPage } from "./pages/catalog-page.js";
import { initProductDetailPage } from "./pages/product-detail.js";
import { initGlossaryPage } from "./pages/glossary.js";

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
