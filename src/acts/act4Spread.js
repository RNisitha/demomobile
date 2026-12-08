/**
 * Signature Lineup: #131418 Slate (a) (b) (c) (d) Asymmetric Editorial Spread
 * Pure showcase pairing — hover-syncs manifest rows & photography frames,
 * opens Hardware Inspector Stage on click, and scrolls smoothly to All Devices.
 */

import gsap from 'gsap';
import {
  ACT4_SPREAD_ITEMS,
  webPhoto,
} from '../data/catalog.js';
import {
  openProductStage,
  IS_SCREENSHOT_MODE,
  prefersReducedMotion,
} from '../state/store.js';

export function initAct4Spread({ createOdometer, onExploreCatalog } = {}) {
  const sectionEl = document.getElementById('act-4');
  const listEl = document.getElementById('spread-manifest-list');
  const galleryEl = document.getElementById('spread-gallery-mount');
  const countEl = document.getElementById('spread-total-odometer');
  const exploreBtn = document.getElementById('spread-explore-btn');

  const rowEls = [];
  const cardEls = [];

  const countLabel = `${String(ACT4_SPREAD_ITEMS.length).padStart(2, '0')} Devices`;
  if (countEl && createOdometer) {
    createOdometer(countEl, countLabel);
  } else if (countEl) {
    countEl.textContent = countLabel;
  }

  function setHighlightedIndex(idx) {
    rowEls.forEach((r, i) => r.classList.toggle('is-highlighted', i === idx));
    cardEls.forEach((c, i) => c.classList.toggle('is-highlighted', i === idx));
  }

  ACT4_SPREAD_ITEMS.forEach((item, idx) => {
    const li = document.createElement('li');
    li.className = 'act-spread__row';
    li.id = `spread-manifest-${item.productId}`;
    li.setAttribute('role', 'button');
    li.setAttribute('tabindex', '0');
    li.innerHTML = `
      <span class="act-spread__row-marker">${item.marker}</span>
      <span class="act-spread__row-name">${item.shortName}</span>
      <span class="act-spread__row-price">${item.priceFormatted}</span>
    `;

    li.addEventListener('pointerenter', (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      setHighlightedIndex(idx);
    });
    li.addEventListener('pointerleave', (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      setHighlightedIndex(-1);
    });
    li.addEventListener('click', () => openProductStage(item.productId, item.primaryStem));
    li.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProductStage(item.productId, item.primaryStem);
      }
    });
    listEl?.appendChild(li);
    rowEls.push(li);

    const card = document.createElement('article');
    card.className = `spread-card ${item.slotClass}`;
    card.id = `spread-card-${item.productId}`;
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `${item.marker} ${item.shortName}, ${item.priceFormatted}`);

    card.innerHTML = `
      <div class="spread-card__meta-top">
        <span class="spread-card__marker">${item.marker}</span>
        <span class="spread-card__price">${item.priceFormatted}</span>
      </div>
      <div class="spread-card__media" style="aspect-ratio: ${item.aspect};">
        <img
          class="spread-card__img spread-card__img--primary"
          src="${webPhoto(item.primaryStem)}"
          alt="${item.shortName}"
          decoding="async"
        />
        <img
          class="spread-card__img spread-card__img--hover"
          src="${webPhoto(item.hoverStem)}"
          alt="${item.shortName} alternate angle"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div class="spread-card__caption">${item.shortName}</div>
    `;

    card.addEventListener('pointerenter', (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      setHighlightedIndex(idx);
    });
    card.addEventListener('pointerleave', (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      setHighlightedIndex(-1);
    });
    card.addEventListener('click', () => openProductStage(item.productId, item.primaryStem));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProductStage(item.productId, item.primaryStem);
      }
    });

    galleryEl?.appendChild(card);
    cardEls.push(card);
  });

  if (exploreBtn) {
    exploreBtn.addEventListener('click', () => {
      onExploreCatalog?.();
    });
  }

  const mm = gsap.matchMedia();
  const triggers = [];
  if (!IS_SCREENSHOT_MODE && !prefersReducedMotion()) {
    if (sectionEl && rowEls.length > 0) {
      const stRows = gsap.from(rowEls, {
        y: 16,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top 78%',
          once: true,
        },
      });
      if (stRows.scrollTrigger) triggers.push(stRows.scrollTrigger);
    }

    mm.add('(min-width: 1024px)', () => {
      cardEls.forEach((card, idx) => {
        const yTravel = ACT4_SPREAD_ITEMS[idx].parallaxY;
        gsap.fromTo(
          card,
          { y: -yTravel },
          {
            y: yTravel,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionEl,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.55,
            },
          }
        );
      });
    });
  }

  return {
    getSectionElement: () => sectionEl,
    destroy() {
      triggers.forEach((t) => t.kill());
      mm.revert();
    },
  };
}
