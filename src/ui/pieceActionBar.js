/**
 * Reusable Zero-Clutter Showcase Action Bar
 * Shows strictly: Device Title | Price | Inspect →
 * Clicking anywhere on the title or Inspect opens the 100vw x 100dvh Hardware Inspector Stage.
 */

import { PRODUCTS_BY_ID } from '../data/catalog.js';
import { openProductStage } from '../state/store.js';

export function mountPieceActionBar(containerEl, productId, { getActiveStem = null } = {}) {
  if (!containerEl) return () => {};
  const product = PRODUCTS_BY_ID[productId];
  if (!product) return () => {};

  containerEl.classList.add('gs-piece-bar');
  containerEl.innerHTML = `
    <button
      type="button"
      class="gs-piece-bar__title-btn"
      aria-label="Inspect ${product.title}"
    >
      <span class="gs-piece-bar__title">${product.title}</span>
    </button>
    <div class="gs-piece-bar__right">
      <span class="gs-piece-bar__price">${product.priceFormatted}</span>
      <button
        type="button"
        class="gs-piece-bar__add gs-pressable"
        id="piece-inspect-${product.id}"
        aria-label="Inspect ${product.title} specifications"
      >
        <span class="gs-btn-label">Inspect →</span>
      </button>
    </div>
  `;

  const titleBtn = containerEl.querySelector('.gs-piece-bar__title-btn');
  const inspectBtn = containerEl.querySelector('.gs-piece-bar__add');

  const onInspect = (e) => {
    e?.stopPropagation?.();
    const stem = typeof getActiveStem === 'function' ? getActiveStem() : null;
    openProductStage(product.id, stem);
  };

  titleBtn?.addEventListener('click', onInspect);
  inspectBtn?.addEventListener('click', onInspect);

  return () => {
    titleBtn?.removeEventListener('click', onInspect);
    inspectBtn?.removeEventListener('click', onInspect);
  };
}
