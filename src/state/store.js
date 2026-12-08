/**
 * Prime Mobiles - Showroom Application State
 * Manages Full-Viewport Hardware Inspector Stage visibility
 * and deterministic ?screenshot=1 / prefers-reduced-motion flags.
 */

import { PRODUCTS_BY_ID } from '../data/catalog.js';

const searchParams = new URLSearchParams(window.location.search);

export const IS_SCREENSHOT_MODE = searchParams.get('screenshot') === '1';
export const SCREENSHOT_SECTION = searchParams.get('section') || searchParams.get('act');
export const SCREENSHOT_PRODUCT = searchParams.get('product'); // '01' .. '08' | null

export const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
export function prefersReducedMotion() {
  return reducedMotionQuery.matches;
}

let stageState = {
  open: false,
  productId: null,
  initialShotStem: null,
  instant: false,
};

const stageListeners = new Set();

export function openProductStage(productId, initialShotStem = null, instant = false) {
  if (!PRODUCTS_BY_ID[productId]) return;
  stageState = {
    open: true,
    productId,
    initialShotStem,
    instant: instant || IS_SCREENSHOT_MODE || prefersReducedMotion(),
  };
  stageListeners.forEach((fn) => fn({ ...stageState }));
}

export function closeProductStage(instant = false) {
  if (!stageState.open) return;
  stageState = {
    open: false,
    productId: stageState.productId,
    initialShotStem: null,
    instant: instant || IS_SCREENSHOT_MODE || prefersReducedMotion(),
  };
  stageListeners.forEach((fn) => fn({ ...stageState }));
}

export function getStageState() {
  return { ...stageState };
}

export function subscribeStage(fn) {
  stageListeners.add(fn);
  return () => stageListeners.delete(fn);
}
