export interface VideoSlotAsset {
  slotName: string;
  desktopMp4: string;
  mobileMp4: string;
  poster720: string;
  poster1280: string;
  width: number;
  height: number;
}

function makeVideoSlot(slotName: string, slug: string): VideoSlotAsset {
  return {
    slotName,
    desktopMp4: `/assets/video/${slug}.mp4`,
    mobileMp4: `/assets/video/${slug}-mobile.mp4`,
    poster720: `/assets/posters/${slug}-720.webp`,
    poster1280: `/assets/posters/${slug}-1280.webp`,
    width: 1280,
    height: 720,
  };
}

export const STORE_CONFIG = {
  name: 'Mercado Cinca',
  address: {
    street: 'Avenida Aragón 12',
    postalCode: '22520',
    city: 'Fraga',
    province: 'Huesca',
    country: 'Spain',
    full: 'Avenida Aragón 12, 22520 Fraga, Huesca',
  },
  phoneDisplay: '611 366 180',
  phoneHref: 'tel:+34611366180',
  // [CONFIRM IF THIS NUMBER HAS WHATSAPP]
  whatsappHref: 'https://wa.me/34611366180',
  email: 'tariqnaseem@hotmail.es',
  hours: {
    openHour: 8,
    closeHour: 22,
    timezone: 'Europe/Madrid',
  },
  newlyOpened: true,
  // Working Google Maps directions URL — replace with exact [GOOGLE MAPS SHARE LINK] if preferred
  googleMapsShareUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Avenida+de+Arag%C3%B3n+12,+22520+Fraga,+Huesca,+Spain',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Avenida+Arag%C3%B3n+12,+22520+Fraga,+Huesca,+Spain&t=&z=16&ie=UTF8&iwloc=&output=embed',
  copyrightYear: new Date().getFullYear(),
  analyticsId: '[ANALYTICS ID]',
  // New transparent PNG logo (use ONLY on red, navy, or charcoal surfaces)
  logo: {
    webp420: '/assets/webp/logo-transparent-420.webp',
    webp840: '/assets/webp/logo-transparent-840.webp',
    fallbackSrc: '/assets/aistudio/PNG_logo_9b0b0ba2.png',
    width: 1260,
    height: 703,
  },
} as const;

export const VIDEO_SLOTS = {
  // [HERO VIDEO: hero-montage.mp4 + hero-montage-mobile.mp4 + poster]
  hero: {
    ...makeVideoSlot('hero-montage', 'hero-montage'),
    width: 1920,
    height: 1080,
  },
  aisles: {
    // [VIDEO SLOT: aisles-drinks]
    drinks: makeVideoSlot('aisles-drinks', 'aisles-drinks'),
    // [VIDEO SLOT: aisles-dairy]
    dairy: makeVideoSlot('aisles-dairy', 'aisles-dairy'),
    // [VIDEO SLOT: aisles-frozen]
    frozen: makeVideoSlot('aisles-frozen', 'aisles-frozen'),
    // [VIDEO SLOT: aisles-pantry]
    pantry: makeVideoSlot('aisles-pantry', 'aisles-pantry'),
    // [VIDEO SLOT: aisles-spices]
    spices: makeVideoSlot('aisles-spices', 'aisles-spices'),
    // [VIDEO SLOT: aisles-bakery]
    bakery: makeVideoSlot('aisles-bakery', 'aisles-bakery'),
    // [VIDEO SLOT: aisles-snacks]
    snacks: makeVideoSlot('aisles-snacks', 'aisles-snacks'),
    // [VIDEO SLOT: aisles-home]
    home: makeVideoSlot('aisles-home', 'aisles-home'),
  },
  // [VIDEO SLOT: why-us]
  whyUs: makeVideoSlot('why-us', 'why-us'),
  // [VIDEO SLOT: find-us-storefront]
  findUsStorefront: makeVideoSlot('find-us-storefront', 'hero-montage'),
} as const;
