"use strict";

import { initMobileMenu } from "./components/menu.js?v=20261224.1";
import { initScrollUi } from "./components/scroll-ui.js?v=20261224.1";
import { initAccordions } from "./components/accordion.js?v=20261224.1";
import { initCouponPrint } from "./components/coupon-print.js?v=20261224.1";
import { initMotionReveal } from "./components/motion-reveal.js?v=20261224.1";
import { initCatalogPage } from "./pages/catalog-page.js?v=20261224.1";
import { initProductDetailPage } from "./pages/product-detail.js?v=20261224.1";
import { initGlossaryPage } from "./pages/glossary.js?v=20261224.1";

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
