export type Currency = 'USD' | 'MXN';

export type AppView =
  | 'landing'
  | 'catalog'
  | 'detail'
  | 'configurator'
  | 'approval'
  | 'agency';

export type ActivationCategory = 'estructura' | 'digital' | 'degustacion';

export type QuoteStatus = 'review' | 'approved';

export interface ActivationModule {
  id: string;
  code: string;
  name: string;
  shortName: string;
  agency: string;
  category: ActivationCategory;
  categoryLabel: string;
  dims: string;
  fullDims: string;
  area: string;
  price: number;
  description: string;
  shortDescription: string;
  photo: string;
  gridW: number; // % of 10m floorplan width
  gridH: number; // % of 8m floorplan height
  electrico: string;
  powerTag: string;
  peso: string;
  montaje: string;
  red: string;
  estructura: string;
  iluminacion: string;
  branding: string;
  status: 'Publicado' | 'Borrador';
  modelFile?: string;
}

export interface PlacedModule {
  instanceId: number;
  moduleId: string;
  code: string;
  name: string;
  agency: string;
  dims: string;
  price: number;
  x: number; // percentage 0-85
  y: number; // percentage 0-85
  w: number; // percentage
  h: number; // percentage
  rot: number; // 0, 90, 180, 270
}

export interface ProductionNote {
  id: string;
  author: string;
  time: string;
  text: string;
}

export const MXN_RATE = 18.5;
export const LOGISTICS_RATE = 0.12;

export const BRAND_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrD4irVo96WabQzBu-h4a01zo4EdthapgJ8s6-KmHYLQBMHL-HcCOcdfXoe-Om0QFaRrYqQDaWqSwahe5gSYh99XsL_OgU1QgngaGMKJjDYnhQx31DdTQI9EFhnX0mKaHDO7REMVaiNNXwCVDa8hcrfX2Wu6Avk7reK9osnYUk3rHbO4AwiB5ph9p6sFqbvyX2HvA1QkdZ4oRFluSSd3Xrj-Ldk1YyTEh4X8TYhxf3m2v4k3kivwy9m-37j3';

export const HERO_ACTIVATION_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrCK-JN6XjPds21HOlKTjnzSpKBWq4IeTV_b8yuxbegf3DaP8biaM14RER5BBm74WpjjjrH9rS-xuX3UWGN4RH-1OCs7TyBkNp-GpC3_Kmzo7-P9KBjGLH49ONjpf5sOC0zdREweo4ilipxu6627AItWQDSsnk8xpleqM7PUYToGzBDrCXtNUiBpqKf1JXmp0MybX0Vq15D89LYj6B19T2FX9usxxYAeBrxy_FHaVNoDTa46i9azk-j_VmlcfDc';

export const DEFAULT_MODULES: ActivationModule[] = [
  {
    id: 'stand-isla',
    code: 'MOD-01',
    name: 'Stand Isla 6×4m',
    shortName: 'Stand Isla',
    agency: 'Vértice BTL',
    category: 'estructura',
    categoryLabel: 'Estructura',
    dims: '6.0m × 4.0m',
    fullDims: '6.0m × 4.0m × 3.2m',
    area: '24.0 m²',
    price: 2450,
    shortDescription: 'Aluminio anodizado negro, iluminación LED perimetral y bodega integrada.',
    description:
      'Pabellón central abierto a 4 frentes con bodega oculta, barra de atención frontal e iluminación arquitectónica integrada.',
    photo:
      'https://lh3.googleusercontent.com/aida/ALJJyrA_Z3bboHhjsYHdOLQc9wqXZPelqs1UZ0hOw7W_6mYOzEINJZP5BEg9tYF5kyiI3s-Q477aXN3H1xMb2LR-grBlyuIi6xACPreWk-86of9d0_EKK0C9OzYVhThm57yl_T3YCRuN2yFeGFNhJQldNb7txsIGqZZwrz82vp7rIblVm1kjT-9bD8XS8lDApo5eNUH6DOtukY_6qOOOfm6r4Gb723dw8YoMUPuy89DQqzMqP0eQ4MMukrry1g',
    gridW: 42,
    gridH: 36,
    electrico: '220V Bifásico • 3.2 kW',
    powerTag: '220V',
    peso: '480 kg (45 kg/m²)',
    montaje: '6 hrs montaje / 3 hrs desm.',
    red: '1× RJ45 dedicado',
    estructura: 'Aluminio anodizado negro mate con niveladores de piso.',
    iluminacion: 'Tira LED perimetral 4000K + 4 reflectores dirigibles.',
    branding: 'Paneles intercambiables en lona tensada o vinil mate.',
    status: 'Publicado',
    modelFile: 'stand_isla_6x4.glb',
  },
  {
    id: 'photobooth-360',
    code: 'MOD-02',
    name: 'Photobooth 360°',
    shortName: 'Photo 360°',
    agency: 'Naranja Lab',
    category: 'digital',
    categoryLabel: 'Digital',
    dims: '3.0m × 3.0m',
    fullDims: '3.0m × 3.0m × 2.5m',
    area: '9.0 m²',
    price: 980,
    shortDescription: 'Plataforma motorizada con brazo 4K, aro LED y descarga inmediata por QR.',
    description:
      'Plataforma giratoria motorizada para 4 personas con brazo orbital de cámara lenta, aro LED RGB y tótem de descarga QR.',
    photo:
      'https://lh3.googleusercontent.com/aida/ALJJyrA2RsAJljiryyA-Pe3ZUjJMKqS0FWQIUzN-7pcA7aMh4cBUl4b5Ky4MrGZ1JLuKAAybtxarNkhM2NG65CUyY2i7t9FV9vN1dLQ5UsbiAXbgRLN1JQadlF9O73FbDkQAwGq_SV9g2S7rjXQEiize7Wy4Y4PEj5Z0frMNdvLybOxBzNwaRoGSE2VANIIl6kegbNXius_uN_9DcMden6u5tX1YI0hxMB58Xi2g4MqnFnLiP_gm57rnYkPK9Dg0CoA',
    gridW: 24,
    gridH: 24,
    electrico: '110V Regulado • 1.2 kW',
    powerTag: '110V',
    peso: '145 kg',
    montaje: '2 hrs montaje / 1 hr desm.',
    red: 'Wi-Fi 5GHz o 1× RJ45',
    estructura: 'Tarima de acero templado con LED perimetral y poste.',
    iluminacion: 'Aro LED RGBW + 2 torres de luz continua.',
    branding: 'Vinil laminado antiderrapante en base y marco digital.',
    status: 'Publicado',
    modelFile: 'photobooth_360.glb',
  },
  {
    id: 'barra-degustacion',
    code: 'MOD-03',
    name: 'Barra de Degustación',
    shortName: 'Barra',
    agency: 'Pulso Retail',
    category: 'degustacion',
    categoryLabel: 'Degustación',
    dims: '3.5m × 1.2m',
    fullDims: '3.5m × 1.2m × 2.4m',
    area: '4.2 m²',
    price: 740,
    shortDescription: 'Frente retroiluminado personalizable, hielera oculta y repisa de servicio.',
    description:
      'Módulo de servicio para mixología o sampling con tarja portátil, enfriador bajo cubierta y frente retroiluminado.',
    photo:
      'https://lh3.googleusercontent.com/aida/ALJJyrAiRCepLAVxQX6cpHincXj6wB0E7Vw-VbOIOhse1b2CvWweuEGp9uiLz7RiIaUDXI-tccBRtuwkqZ9cZ9NgQUoTJ-WdfDeU8zJwpLrKoSFf-vJbvB4AvO2vOyZ00l8jYBH5uleNoHlIF-Kn8wFD_Z2XBgXnYUws6mnktVlWAWD6l26y4GlnXYSwZm-ZUuhzq2Pdnvy-HIrMSrxn2g71eZ8WvnpLoZte0TOnFaAI9ANAFw9WINr-1ywnHAiKT9FjkQ',
    gridW: 32,
    gridH: 16,
    electrico: '110V • 1.8 kW (2 tomas)',
    powerTag: '110V',
    peso: '160 kg',
    montaje: '2.5 hrs montaje / 1 hr desm.',
    red: 'No requerida',
    estructura: 'Madera fenólica negra con cubierta de cuarzo sintético.',
    iluminacion: 'Backlight LED frontal con dimmer regulable.',
    branding: 'Frente acrílico intercambiable con logo iluminado.',
    status: 'Publicado',
    modelFile: 'barra_degustacion.glb',
  },
  {
    id: 'totem-led',
    code: 'MOD-04',
    name: 'Tótem LED Interactivo',
    shortName: 'Tótem LED',
    agency: 'Naranja Lab',
    category: 'digital',
    categoryLabel: 'Digital',
    dims: '1.0m × 0.8m',
    fullDims: '1.0m × 0.8m × 2.6m',
    area: '1.5 m²',
    price: 620,
    shortDescription: 'Pantalla táctil vertical de 55 pulgadas para trivias, registro y cupones.',
    description:
      'Columna vertical de alta luminosidad con pantalla táctil capacitiva de 55 pulgadas para registro, trivias o mapas.',
    photo:
      'https://lh3.googleusercontent.com/aida/ALJJyrBlkSTdUG8gX2_41r1-OYzFNeUGxgYDand1uHsVOEMkrC4MrWbELFMLH_aIpqrVGhJ4RmMxQ954-uizD_Ln8uNF7G5OoBI5H3Tta4ue9aDibzmzZOsUNYpzAqvhauIm-YkRMHzN1mMZ9yJkIeikUUoHdRZFikJ42VU4BBMgxdZuUNJ9uUN9fy8yBfOkRm2dfRJ2i8GJ_0x4MrxoDxZwG4xlqutuTf-5nAk0IQOoDCJRmFSgN1-GG8QL',
    gridW: 12,
    gridH: 12,
    electrico: '110V • 0.8 kW',
    powerTag: '110V',
    peso: '95 kg',
    montaje: '1 hr montaje / 0.5 hrs desm.',
    red: '1× RJ45 o Wi-Fi',
    estructura: 'Chasis metálico con base lastrada antivuelco.',
    iluminacion: 'Panel 4K de 700 nits para interiores o carpa.',
    branding: 'Envolvente lateral en vinil corte de precisión.',
    status: 'Publicado',
    modelFile: 'totem_led_55.glb',
  },
  {
    id: 'zona-gamer',
    code: 'MOD-05',
    name: 'Zona Gamer Neon',
    shortName: 'Gamer',
    agency: 'Vértice BTL',
    category: 'digital',
    categoryLabel: 'Digital',
    dims: '4.0m × 3.0m',
    fullDims: '4.0m × 3.0m × 2.8m',
    area: '12.0 m²',
    price: 1580,
    shortDescription: 'Estación doble con monitores curvos, butaca pro y truss con luz lineal.',
    description:
      'Arena competitiva con 4 estaciones PC/Consola, sillas ergonómicas, pantallas de 43" y arco superior LED.',
    photo:
      'https://lh3.googleusercontent.com/aida/ALJJyrDEolSNgeDkoX6j4T2rRZ2l8UpmI4sNkDAgzs9Pekr2i8ebbjy1WyPpYyW_3QFaLD3VuTcgVb3aSJiXk9dvBKi2luh7QU2wzK5y_l46PN1xEDQsofsHcVeh1zT_KHyOSzfkU6LnLKOhu2PFpXX4-tDvL5VwUBKBIvtROfs3WpwA84A-B-S12PbiIAThfEgls3G3lH2sPz2zcwGnbjnKT3S3b8hzmjDoQYvo3S2xU2yu3nwBx75AqCEsog',
    gridW: 32,
    gridH: 24,
    electrico: '220V Regulado • 3.5 kW',
    powerTag: '220V',
    peso: '340 kg',
    montaje: '4 hrs montaje / 2 hrs desm.',
    red: '1× RJ45 baja latencia',
    estructura: 'Truss negro ligero con escritorio modular de 4 plazas.',
    iluminacion: 'Neón LED programable DMX en arco superior.',
    branding: 'Backwall gráfico y tapetes personalizados.',
    status: 'Publicado',
    modelFile: 'zona_gamer_neon.glb',
  },
  {
    id: 'pabellon-festival',
    code: 'MOD-06',
    name: 'Pabellón Festival 8×6m',
    shortName: 'Pabellón 8×6',
    agency: 'Forma Eventos',
    category: 'estructura',
    categoryLabel: 'Estructura',
    dims: '8.0m × 6.0m',
    fullDims: '8.0m × 6.0m × 4.5m',
    area: '48.0 m²',
    price: 4200,
    shortDescription: 'Estructura exterior para conciertos con techo tensado y barras de sonido.',
    description:
      'Pabellón monumental para festivales al aire libre con cubierta tensada impermeable, rig de audio y zona VIP elevada.',
    photo: HERO_ACTIVATION_URL,
    gridW: 52,
    gridH: 42,
    electrico: '220V Trifásico • 6.5 kW',
    powerTag: '220V',
    peso: '960 kg (65 kg/m²)',
    montaje: '10 hrs montaje / 5 hrs desm.',
    red: '2× RJ45 redundante',
    estructura: 'Truss de aluminio de alta carga con anclajes eólicos.',
    iluminacion: 'Wash LED IP65 + barras cenitales programables.',
    branding: 'Lona microperforada perimetral de gran formato.',
    status: 'Publicado',
    modelFile: 'pabellon_festival_8x6.glb',
  },
];

export const DEFAULT_PLACED: PlacedModule[] = [
  {
    instanceId: 1,
    moduleId: 'stand-isla',
    code: 'MOD-01',
    name: 'Stand Isla 6×4m',
    agency: 'Vértice BTL',
    dims: '6.0m × 4.0m',
    price: 2450,
    x: 8,
    y: 12,
    w: 42,
    h: 36,
    rot: 0,
  },
  {
    instanceId: 2,
    moduleId: 'photobooth-360',
    code: 'MOD-02',
    name: 'Photobooth 360°',
    agency: 'Naranja Lab',
    dims: '3.0m × 3.0m',
    price: 980,
    x: 60,
    y: 16,
    w: 24,
    h: 24,
    rot: 0,
  },
  {
    instanceId: 3,
    moduleId: 'barra-degustacion',
    code: 'MOD-03',
    name: 'Barra de Degustación',
    agency: 'Pulso Retail',
    dims: '3.5m × 1.2m',
    price: 740,
    x: 14,
    y: 64,
    w: 32,
    h: 16,
    rot: 0,
  },
];

export const DEFAULT_NOTES: ProductionNote[] = [
  {
    id: 'note-1',
    author: 'Vértice BTL',
    time: 'Hace 12 min',
    text: 'Validamos acomodo de Stand Isla y toma eléctrica de 220V en zona norte.',
  },
];

export function formatMoney(usdAmount: number, currency: Currency, includeCode = false): string {
  const value = currency === 'MXN' ? Math.round(usdAmount * MXN_RATE) : Math.round(usdAmount);
  const formatted = `$${value.toLocaleString('en-US')}`;
  return includeCode ? `${formatted} ${currency}` : formatted;
}

export function computeQuoteTotals(placed: PlacedModule[]) {
  const subtotal = placed.reduce((acc, item) => acc + item.price, 0);
  const logistics = Math.round(subtotal * LOGISTICS_RATE);
  const total = subtotal + logistics;
  return { subtotal, logistics, total };
}

export function parseDimsToGridSize(dims: string): { w: number; h: number } {
  const nums = dims.match(/\d+(\.\d+)?/g);
  if (!nums || nums.length < 2) {
    return { w: 24, h: 18 };
  }
  const lengthM = Math.max(1, Math.min(8, parseFloat(nums[0])));
  const widthM = Math.max(1, Math.min(6, parseFloat(nums[1])));
  return {
    w: Math.max(10, Math.min(54, Math.round((lengthM / 10) * 80))),
    h: Math.max(10, Math.min(44, Math.round((widthM / 8) * 72))),
  };
}
