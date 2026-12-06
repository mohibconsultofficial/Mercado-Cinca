import { VIDEO_SLOTS, type VideoSlotAsset } from '../config/storeConfig';

export interface AisleEntry {
  id: string;
  name: string;
  description: string;
  alt: string;
  video: VideoSlotAsset;
}

export interface WhyUsStatement {
  index: string;
  headline: string;
  highlight: string;
}

/**
 * Centralized Spanish copy dictionary.
 */
export const CONTENT = {
  skipToContent: 'Saltar al contenido principal',
  header: {
    links: [
      { href: '#aisles', label: 'Pasillos' },
      { href: '#why-us', label: 'Por qué aquí' },
      { href: '#find-us', label: 'Encuéntranos' },
    ],
    ctaDirections: 'Cómo llegar',
    openMenu: 'Abrir menú de navegación',
    closeMenu: 'Cerrar menú de navegación',
  },
  hero: {
    locationLine: 'Avenida Aragón 12 · Fraga, Huesca',
    newlyOpenedTag: 'Recién abierto',
    headlineLines: ['Abierto cuando', 'nos necesitas.'],
    highlightWord: 'necesitas',
    subline:
      'Mercado Cinca. Tu supermercado de barrio en Fraga. De 08:00 a 22:00, los 7 días de la semana.',
    ctaDirections: 'Cómo llegar',
    ctaCall: 'Llámanos',
    openNow: 'Abierto ahora · Cierra a las 22:00',
    closedNow: 'Cerrado · Abre a las 08:00',
    timelineStart: '00:00',
    timelineWindow: '08:00 – 22:00 · Los 7 días',
    timelineEnd: '24:00',
    posterAlt: 'Fachada iluminada de Mercado Cinca de noche en Avenida Aragón 12, Fraga',
  },
  statement: {
    sectionIndex: '01',
    sectionLabel: 'Tu supermercado de barrio',
    words: [
      'Todo',
      'para',
      'tu',
      'compra',
      'diaria,',
      'bajo',
      'un',
      'mismo',
      'techo,',
      'a',
      'dos',
      'pasos',
      'de',
      'casa.',
    ],
    highlightWords: new Set(['diaria,', 'casa.']),
  },
  outlineBanner: 'ABIERTO LOS 7 DÍAS · DE 08:00 A 22:00 · AVENIDA ARAGÓN 12 · FRAGA · ',
  marqueeItems: [
    'Abierto de 08:00 a 22:00 · 7 días',
    'Bebidas',
    'Lácteos y frescos',
    'Congelados',
    'Despensa',
    'Especias',
    'Panadería',
    'Snacks',
    'Hogar y bebé',
    'Avenida Aragón 12 · Fraga',
  ],
  aisles: {
    sectionIndex: '02',
    eyebrow: 'Tus pasillos',
    introMobile: 'Ocho secciones completas bajo un mismo techo, listas cuando las necesites.',
    items: [
      {
        id: 'drinks',
        name: 'Bebidas',
        description: 'Siempre frías en nuestras neveras de puerta de cristal.',
        alt: 'Neveras con puertas de cristal surtidas de agua fría, zumos y refrescos',
        video: VIDEO_SLOTS.aisles.drinks,
      },
      {
        id: 'dairy',
        name: 'Lácteos y frescos',
        description: 'Leche, yogures, quesos, mantequilla y embutidos refrigerados.',
        alt: 'Neveras refrigeradas con lácteos, quesos y fiambres frescos',
        video: VIDEO_SLOTS.aisles.dairy,
      },
      {
        id: 'frozen',
        name: 'Congelados',
        description: 'Verduras, carnes, pizzas y básicos congelados para el día a día.',
        alt: 'Arcones congeladores con verduras, carnes y pizzas congeladas',
        video: VIDEO_SLOTS.aisles.frozen,
      },
      {
        id: 'pantry',
        name: 'Despensa',
        description: 'Atún en conserva, aceite de oliva, salsas, pasta, arroz y legumbres.',
        alt: 'Pasillo de despensa con conservas, aceite de oliva, salsas y tarros',
        video: VIDEO_SLOTS.aisles.pantry,
      },
      {
        id: 'spices',
        name: 'Especias',
        description: 'Cinco baldas completas de hierbas, especias y condimentos de cocina.',
        alt: 'Estantería de cinco baldas repleta de botes de especias y condimentos',
        video: VIDEO_SLOTS.aisles.spices,
      },
      {
        id: 'bakery',
        name: 'Panadería',
        description: 'Pan de molde, bollería envasada y dulces para el desayuno.',
        alt: 'Mueble de madera de panadería con bollería y pan de molde',
        video: VIDEO_SLOTS.aisles.bakery,
      },
      {
        id: 'snacks',
        name: 'Snacks',
        description: 'Patatas fritas, frutos secos, aperitivos y caprichos para picar.',
        alt: 'Estanterías de snacks con patatas fritas y frutos secos',
        video: VIDEO_SLOTS.aisles.snacks,
      },
      {
        id: 'home',
        name: 'Hogar y bebé',
        description: 'Detergentes, rollos de papel, pañales y cuidado personal.',
        alt: 'Pasillo de hogar y cuidado personal con papel y productos de higiene',
        video: VIDEO_SLOTS.aisles.home,
      },
    ] satisfies AisleEntry[],
  },
  whyUs: {
    sectionIndex: '03',
    eyebrow: 'Por qué Mercado Cinca',
    videoAlt: 'Fila iluminada de neveras con puertas de cristal dentro de Mercado Cinca',
    statements: [
      {
        index: '01',
        headline: 'De 08:00 a 22:00, los 7 días',
        highlight: '08:00 a 22:00',
      },
      {
        index: '02',
        headline: 'En pleno centro de Fraga',
        highlight: 'centro',
      },
      {
        index: '03',
        headline: 'Gente cercana que conoce a sus vecinos',
        highlight: 'Gente cercana',
      },
      {
        index: '04',
        headline: 'Todo lo necesario para tu compra semanal',
        highlight: 'compra semanal',
      },
    ] satisfies WhyUsStatement[],
  },
  findUs: {
    sectionIndex: '04',
    eyebrow: 'Encuéntranos',
    heading: 'Avenida Aragón 12, Fraga',
    mapTitle: 'Mapa de Google con la ubicación de Mercado Cinca en Avenida Aragón 12, Fraga',
    pinCardTitle: 'Mercado Cinca',
    pinCardAddress: 'Avenida Aragón 12, Fraga',
    btnDirections: 'Cómo llegar',
    addressLabel: 'Dirección',
    hoursLabel: 'Horario',
    hoursValue: 'De 08:00 a 22:00 · Los 7 días de la semana',
    phoneLabel: 'Teléfono',
    btnWhatsapp: 'Escríbenos por WhatsApp',
    btnCall: 'Llamar al 611 366 180',
    signCallout: 'Busca el gran rótulo rojo.',
    signSubline: 'Iluminado en Avenida Aragón 12 de 08:00 a 22:00, los 7 días de la semana.',
    storefrontAlt: 'Imagen nocturna entrando hacia la fachada de Mercado Cinca en Fraga',
  },
  finalCta: {
    sectionIndex: '05',
    eyebrow: 'Hoy en Fraga',
    headline: 'Tu próxima compra te espera.',
    highlightWord: 'espera.',
    subline: 'Abierto de 08:00 a 22:00, los 7 días de la semana en Avenida Aragón 12, Fraga.',
    btnDirections: 'Cómo llegar',
    btnCall: 'Llámanos',
  },
  footer: {
    tagline: 'Tu supermercado de barrio en Fraga. Abierto de 08:00 a 22:00, los 7 días de la semana.',
    addressLabel: 'Dirección',
    phoneLabel: 'Teléfono',
    emailLabel: 'Correo',
    hoursLabel: 'Horario',
    hoursValue: 'De 08:00 a 22:00 · Los 7 días de la semana',
    rights: 'Todos los derechos reservados.',
  },
  mobileBar: {
    call: 'Llamar',
    directions: 'Cómo llegar',
    whatsapp: 'WhatsApp',
  },
  notFound: {
    code: '404',
    title: 'Página no encontrada',
    message: 'Este pasillo no existe, pero nuestras puertas en Fraga están abiertas de 08:00 a 22:00, los 7 días de la semana.',
    backCta: 'Volver a Mercado Cinca',
  },
} as const;
