/**
 * Prime Mobiles - 8-Piece Flagship & Hardware Catalog + Bespoke Per-Product Choreography Data
 */

import imgTitaniumPro from '../assets/images/mobile_titanium_pro_1796705197061.jpg';
import imgUltraStylus from '../assets/images/mobile_ultra_stylus_1796705196027.jpg';
import imgPixelVisor from '../assets/images/mobile_pixel_visor_1796705196453.jpg';
import imgEarbudsAnc from '../assets/images/mobile_earbuds_anc_1796705196936.jpg';
import imgWatchUltra from '../assets/images/mobile_watch_ultra_1796705196976.jpg';
import imgMagsafeCharger from '../assets/images/mobile_magsafe_charger_1796705198130.jpg';

const PHOTO_MAP = {
  titanium_pro: imgTitaniumPro,
  ultra_stylus: imgUltraStylus,
  pixel_visor: imgPixelVisor,
  earbuds_anc: imgEarbudsAnc,
  watch_ultra: imgWatchUltra,
  magsafe_charger: imgMagsafeCharger,
};

export function webPhoto(stem) {
  return PHOTO_MAP[stem] || imgTitaniumPro;
}

export function hiResPhoto(stem) {
  return PHOTO_MAP[stem] || imgTitaniumPro;
}

export function formatInr(amountRupees) {
  const safe = Math.max(0, Math.round(Number(amountRupees) || 0));
  return `₹${safe.toLocaleString('en-IN')}`;
}

export const PRODUCTS = [
  {
    id: '01',
    category: 'Flagships',
    title: 'Galaxy S25 Ultra',
    priceValue: 129999,
    priceFormatted: formatInr(129999),
    sizes: ['256GB', '512GB', '1TB'],
    defaultSize: '256GB',
    spec: 'Grade 5 Titanium Frame. Integrated S-Pen. 200MP Quad Telephoto Camera Array.',
    specGrid: [
      { key: 'DISPLAY', value: '6.9" QHD+ AMOLED 120Hz' },
      { key: 'CHIPSET', value: 'Snapdragon 8 Elite (3nm)' },
      { key: 'STYLUS', value: 'Built-In Low-Latency S-Pen' },
      { key: 'BATTERY', value: '5,000 mAh · 45W Fast Charge' },
    ],
    cardPrimaryShot: 'ultra_stylus',
    cardHoverShot: 'titanium_pro',
    stageShots: [
      { stem: 'ultra_stylus', label: 'Slate & Stylus', aspect: 3 / 4, objectPosition: '50% 48%' },
      { stem: 'titanium_pro', label: 'Titanium Profile', aspect: 3 / 4, objectPosition: '50% 42%' },
      { stem: 'pixel_visor', label: 'Edge Finish', aspect: 3 / 4, objectPosition: '50% 55%' },
    ],
  },
  {
    id: '02',
    category: 'Flagships',
    title: 'iPhone 16 Pro',
    priceValue: 119900,
    priceFormatted: formatInr(119900),
    sizes: ['128GB', '256GB', '512GB', '1TB'],
    defaultSize: '256GB',
    spec: 'Natural Titanium Chassis. 120Hz ProMotion XDR OLED. Triple 48MP Fusion Camera.',
    specGrid: [
      { key: 'DISPLAY', value: '6.3" LTPO Super Retina XDR' },
      { key: 'CHIPSET', value: 'A18 Pro 3nm Hexa-Core' },
      { key: 'CAMERA', value: '48MP Triple · 5x Telephoto' },
      { key: 'WARRANTY', value: '1 Year Official Brand Warranty' },
    ],
    cardPrimaryShot: 'titanium_pro',
    cardHoverShot: 'magsafe_charger',
    stageShots: [
      { stem: 'titanium_pro', label: 'Natural Titanium', aspect: 3 / 4, objectPosition: '50% 42%' },
      { stem: 'magsafe_charger', label: 'MagSafe Ecosystem', aspect: 3 / 4, objectPosition: '50% 55%' },
      { stem: 'ultra_stylus', label: 'OLED Contrast', aspect: 3 / 4, objectPosition: '50% 50%' },
    ],
  },
  {
    id: '03',
    category: 'Accessories',
    title: 'AirPods Pro (USB-C)',
    priceValue: 24900,
    priceFormatted: formatInr(24900),
    sizes: ['USB-C MAGSAFE', 'WITH CARE+'],
    defaultSize: 'USB-C MAGSAFE',
    spec: 'H2 Acoustic Chip. 2x Active Noise Cancellation. Precision Charging Case with UWB.',
    specGrid: [
      { key: 'ACOUSTICS', value: 'Custom High-Excursion Driver' },
      { key: 'ISOLATION', value: '2x Active Noise Cancellation' },
      { key: 'BATTERY', value: '30 Hrs Total · USB-C & MagSafe' },
      { key: 'PROTECTION', value: 'IP54 Dust & Sweat Resistant' },
    ],
    cardPrimaryShot: 'earbuds_anc',
    cardHoverShot: 'magsafe_charger',
    stageShots: [
      { stem: 'earbuds_anc', label: 'Acoustic Case', aspect: 3 / 4, objectPosition: '50% 50%' },
      { stem: 'magsafe_charger', label: 'Wireless Dock', aspect: 3 / 4, objectPosition: '32% 45%' },
      { stem: 'watch_ultra', label: 'Wearable Sync', aspect: 3 / 4, objectPosition: '50% 45%' },
    ],
  },
  {
    id: '04',
    category: 'Flagships',
    title: 'OnePlus 13 5G',
    priceValue: 69999,
    priceFormatted: formatInr(69999),
    sizes: ['256GB · 12GB', '512GB · 16GB', '1TB · 24GB'],
    defaultSize: '256GB · 12GB',
    spec: 'Micro-Quad Curved 2K OLED. 6,000 mAh Silicon-Carbon Cell. 100W SUPERVOOC.',
    specGrid: [
      { key: 'DISPLAY', value: '6.82" 2K ProXDR 120Hz' },
      { key: 'CHIPSET', value: 'Snapdragon 8 Elite (3nm)' },
      { key: 'CHARGING', value: '100W Wired · 50W Magnetic' },
      { key: 'OPTICS', value: 'Hasselblad 50MP Triple Array' },
    ],
    cardPrimaryShot: 'pixel_visor',
    cardHoverShot: 'ultra_stylus',
    stageShots: [
      { stem: 'pixel_visor', label: 'Obsidian Chassis', aspect: 3 / 4, objectPosition: '50% 52%' },
      { stem: 'ultra_stylus', label: 'Front Glass', aspect: 3 / 4, objectPosition: '46% 48%' },
      { stem: 'titanium_pro', label: 'Camera Bevel', aspect: 3 / 4, objectPosition: '44% 36%' },
    ],
  },
  {
    id: '05',
    category: 'Accessories',
    title: '65W GaN MagSafe Dock',
    priceValue: 5499,
    priceFormatted: formatInr(5499),
    sizes: ['65W DOCK KIT', '100W PRO KIT'],
    defaultSize: '65W DOCK KIT',
    spec: 'CNC Anodized Aluminum Stand. 15W Qi2 Magnetic Snap + 65W GaN Dual-Port Adapter.',
    specGrid: [
      { key: 'OUTPUT', value: '65W USB-C PD + 15W Qi2' },
      { key: 'CHASSIS', value: 'CNC Machined Aluminum' },
      { key: 'CABLE', value: '2m Braided Kevlar USB-C' },
      { key: 'SAFETY', value: 'Thermal & Surge Protection' },
    ],
    cardPrimaryShot: 'magsafe_charger',
    cardHoverShot: 'titanium_pro',
    stageShots: [
      { stem: 'magsafe_charger', label: 'Full Power Kit', aspect: 3 / 4, objectPosition: '50% 52%' },
      { stem: 'titanium_pro', label: 'MagSafe Pair', aspect: 3 / 4, objectPosition: '50% 40%' },
      { stem: 'earbuds_anc', label: 'Case Charging', aspect: 3 / 4, objectPosition: '50% 45%' },
    ],
  },
  {
    id: '06',
    category: 'Flagships',
    title: 'Pixel 9 Pro XL',
    priceValue: 114999,
    priceFormatted: formatInr(114999),
    sizes: ['128GB', '256GB', '512GB'],
    defaultSize: '256GB',
    spec: 'Sculpted Aluminum Camera Visor. Tensor G4 Silicon. 50MP Triple Rear Optics.',
    specGrid: [
      { key: 'DISPLAY', value: '6.8" Super Actua LTPO OLED' },
      { key: 'CHIPSET', value: 'Google Tensor G4 + Titan M2' },
      { key: 'CAMERA', value: '50MP Wide + 48MP 5x Periscope' },
      { key: 'PROTECTION', value: 'Gorilla Glass Victus 2 · IP68' },
    ],
    cardPrimaryShot: 'pixel_visor',
    cardHoverShot: 'titanium_pro',
    stageShots: [
      { stem: 'pixel_visor', label: 'Camera Visor', aspect: 3 / 4, objectPosition: '50% 55%' },
      { stem: 'titanium_pro', label: 'Brushed Side', aspect: 3 / 4, objectPosition: '50% 35%' },
      { stem: 'ultra_stylus', label: 'Actua Display', aspect: 3 / 4, objectPosition: '50% 45%' },
      { stem: 'magsafe_charger', label: 'Desk Stand', aspect: 3 / 4, objectPosition: '36% 48%' },
    ],
  },
  {
    id: '07',
    category: 'Accessories',
    title: 'Watch Ultra 2',
    priceValue: 89900,
    priceFormatted: formatInr(89900),
    sizes: ['49MM TITANIUM', '49MM TRAIL LOOP'],
    defaultSize: '49MM TITANIUM',
    spec: '49mm Aerospace Titanium Case. Sapphire Front Crystal. Dual-Frequency L1 + L5 GPS.',
    specGrid: [
      { key: 'CASE', value: '49mm Grade 5 Titanium' },
      { key: 'CRYSTAL', value: 'Flat Sapphire Front Glass' },
      { key: 'ENDURANCE', value: '36 Hrs Normal · 72 Hrs Low' },
      { key: 'RATING', value: '100m Water · EN13319 Dive' },
    ],
    cardPrimaryShot: 'watch_ultra',
    cardHoverShot: 'earbuds_anc',
    stageShots: [
      { stem: 'watch_ultra', label: 'Sapphire Face', aspect: 3 / 4, objectPosition: '50% 45%' },
      { stem: 'earbuds_anc', label: 'Audio Pairing', aspect: 3 / 4, objectPosition: '50% 50%' },
      { stem: 'magsafe_charger', label: 'Desk Charge', aspect: 3 / 4, objectPosition: '50% 50%' },
    ],
  },
  {
    id: '08',
    category: 'Accessories',
    title: 'Aramid Carbon Case',
    priceValue: 3499,
    priceFormatted: formatInr(3499),
    sizes: ['iPhone 16 Pro', 'S25 Ultra', 'Pixel 9 Pro'],
    defaultSize: 'iPhone 16 Pro',
    spec: '600D Aerospace Aramid Weave. N52 MagSafe Magnetic Ring. 0.95mm Ultra-Slim Shell.',
    specGrid: [
      { key: 'WEAVE', value: '600D Aerospace Aramid Fiber' },
      { key: 'MAGNETS', value: 'N52 MagSafe Ring Array' },
      { key: 'PROFILE', value: '0.95mm Featherweight Fit' },
      { key: 'CAMERA LIP', value: 'CNC Anodized Bezel Guard' },
    ],
    cardPrimaryShot: 'magsafe_charger',
    cardHoverShot: 'pixel_visor',
    stageShots: [
      { stem: 'magsafe_charger', label: 'Aramid Weave', aspect: 3 / 4, objectPosition: '72% 62%' },
      { stem: 'titanium_pro', label: 'Titanium Fit', aspect: 3 / 4, objectPosition: '50% 42%' },
      { stem: 'pixel_visor', label: 'Slim Profile', aspect: 3 / 4, objectPosition: '50% 50%' },
      { stem: 'earbuds_anc', label: 'Matte Finish', aspect: 3 / 4, objectPosition: '40% 60%' },
    ],
  },
];

export const PRODUCTS_BY_ID = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));

// Row 1 = 4 Flagships (02, 01, 06, 04), Row 2 = 4 Accessories (03, 07, 05, 08)
export const CATALOG_DISPLAY_ORDER = ['02', '01', '06', '04', '03', '07', '05', '08'];

// 1. Hero Showcase (02 iPhone 16 Pro): Emerging from 3D Cobalt Prism Spark
export const ACT1_HERO_PRODUCT_ID = '02';
export const ACT1_HERO_FRAMES = [
  {
    stem: 'titanium_pro',
    aspect: 3 / 4,
    focalX: 0.50,
    focalY: 0.44,
  },
  {
    stem: 'ultra_stylus',
    aspect: 3 / 4,
    focalX: 0.50,
    focalY: 0.48,
  },
  {
    stem: 'pixel_visor',
    aspect: 3 / 4,
    focalX: 0.46,
    focalY: 0.52,
  },
];

// 2. Galaxy S25 Ultra Showcase (01): #1F34FF Cobalt 62/38 Architectural Shutter Monolith
export const SWEATSHIRT_SHOWCASE = {
  productId: '01',
  anchorStem: 'ultra_stylus',
  shutterStems: [
    'ultra_stylus',
    'titanium_pro',
    'pixel_visor',
  ],
  shutterPositions: [
    '50% 48%',
    '48% 36%',
    '42% 54%',
  ],
};

// 3. Pixel 9 Pro XL Showcase (06): #08080A 4-Blade Kinetic Architectural Accordion
export const BLACK_TEE_FRAMES = [
  { stem: 'pixel_visor', objectPosition: '50% 56%' },
  { stem: 'titanium_pro', objectPosition: '46% 36%' },
  { stem: 'ultra_stylus', objectPosition: '50% 48%' },
  { stem: 'magsafe_charger', objectPosition: '36% 48%' },
];

// 4. OnePlus 13 5G Showcase (04): #131418 Slate Stepped Diagonal Triptych
export const SOCKS_TRIPTYCH = [
  { stem: 'pixel_visor', alt: 'OnePlus 13 5G sculpted rear optics' },
  { stem: 'ultra_stylus', alt: 'OnePlus 13 5G OLED glass profile' },
  { stem: 'titanium_pro', alt: 'OnePlus 13 5G triple camera macro' },
];

// 5. AirPods Pro Showcase (03): #08080A 180-Deg 3D Dual-Sided Hardware Flip
export const TOTE_SHOWCASE = {
  productId: '03',
  frontStem: 'earbuds_anc',
  backStem: 'magsafe_charger',
  flankLeftStem: 'watch_ultra',
  flankRightStem: 'titanium_pro',
};

// 6. Watch Ultra 2 Showcase (07): #08080A High-Velocity Pan Arrest
export const BOTTLE_FRAMES = [
  { stem: 'watch_ultra', alt: 'Watch Ultra 2 titanium chassis', objectPosition: '50% 35%' },
  { stem: 'watch_ultra', alt: 'Watch Ultra 2 sapphire dial', objectPosition: '50% 50%' },
  { stem: 'watch_ultra', alt: 'Watch Ultra 2 on dark basalt', objectPosition: '50% 60%' },
];

// 7. 65W GaN MagSafe Dock Showcase (05): #1F34FF Cobalt Continuous Focal Macro Zoom
export const PIN_ZOOM_STAGES = [
  { stem: 'magsafe_charger', originX: '50.0%', originY: '52.0%' },
  { stem: 'magsafe_charger', originX: '44.0%', originY: '58.0%' },
  { stem: 'magsafe_charger', originX: '28.0%', originY: '38.0%' },
];

// 8. Aramid Carbon Case Showcase (08): #08080A Horizontal 4-Surface Ecosystem Rail
export const STICKER_SURFACES = [
  { stem: 'magsafe_charger', alt: 'Aramid Carbon Case & 65W GaN charging kit' },
  { stem: 'titanium_pro', alt: 'Titanium chassis protection profile' },
  { stem: 'pixel_visor', alt: 'Precision anodized camera bezel protection' },
  { stem: 'earbuds_anc', alt: 'Matte slate companion hardware finish' },
];

// Signature 4-Piece Hardware Pairing (#131418 Slate Asymmetric Spread)
export const ACT4_SPREAD_ITEMS = [
  {
    marker: '(a)',
    productId: '02',
    shortName: 'iPhone 16 Pro (256GB)',
    priceFormatted: formatInr(119900),
    priceValue: 119900,
    primaryStem: 'titanium_pro',
    hoverStem: 'ultra_stylus',
    aspect: '3 / 4',
    parallaxY: -28,
    slotClass: 'spread-frame-a',
  },
  {
    marker: '(b)',
    productId: '03',
    shortName: 'AirPods Pro (USB-C)',
    priceFormatted: formatInr(24900),
    priceValue: 24900,
    primaryStem: 'earbuds_anc',
    hoverStem: 'magsafe_charger',
    aspect: '4 / 5',
    parallaxY: 22,
    slotClass: 'spread-frame-b',
  },
  {
    marker: '(c)',
    productId: '05',
    shortName: '65W GaN MagSafe Dock',
    priceFormatted: formatInr(5499),
    priceValue: 5499,
    primaryStem: 'magsafe_charger',
    hoverStem: 'pixel_visor',
    aspect: '4 / 5',
    parallaxY: -18,
    slotClass: 'spread-frame-c',
  },
  {
    marker: '(d)',
    productId: '08',
    shortName: 'Aramid Carbon Case',
    priceFormatted: formatInr(3499),
    priceValue: 3499,
    primaryStem: 'pixel_visor',
    hoverStem: 'magsafe_charger',
    aspect: '1 / 1',
    parallaxY: 16,
    slotClass: 'spread-frame-d',
  },
];

export const SHOP_DETAILS = {
  brandName: 'Prime Mobiles',
  tagline: 'Authorized Flagship & Audio Experience Studio',
  phoneDisplay: '+91 98400 72110',
  location: 'Anna Nagar · Chennai · Hardware Experience Studio',
};
