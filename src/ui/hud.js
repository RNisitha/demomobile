/**
 * Minimalist Top Navigation Controller (z-index: 40)
 * - Top-left: Bare procedural Spark appears once scrolled past Hero to return to top
 * - Top-right: Clean Showroom index button ("Devices [ 08 ]") that scrolls smoothly to the catalog grid
 */

import { PRODUCTS } from '../data/catalog.js';
import { createSparkSvgElement } from './proceduralSparkSvg.js';

export function initHud({ onScrollToTop, onExploreCatalog }) {
  const hudEl = document.getElementById('gs-hud');
  const brandBtn = document.getElementById('hud-brand-btn');
  const sparkSlot = document.getElementById('hud-spark-slot');
  const devicesBtn = document.getElementById('hud-bag-btn');
  const devicesCountEl = document.getElementById('hud-bag-count');

  if (sparkSlot) {
    sparkSlot.innerHTML = '';
    sparkSlot.appendChild(createSparkSvgElement(15, 0.64));
  }

  if (devicesCountEl) {
    devicesCountEl.textContent = String(PRODUCTS.length).padStart(2, '0');
  }

  if (brandBtn) {
    brandBtn.addEventListener('click', () => {
      onScrollToTop?.();
    });
  }

  if (devicesBtn) {
    devicesBtn.addEventListener('click', () => {
      onExploreCatalog?.();
    });
  }

  function setPastHero(pastHero) {
    if (!hudEl) return;
    hudEl.classList.toggle('is-past-hero', Boolean(pastHero));
  }

  return {
    setPastHero,
    destroy() {},
  };
}
