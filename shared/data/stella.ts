// Datos del producto Stella TV que comercializa Oleada TV.
//
// Fuente única de verdad compartida por apps/pe, apps/ar y apps/ec: precios,
// descargas y códigos. Cambiar un dato acá lo actualiza en los tres sitios.
//
// Separación de identidades (decisión del negocio, nov 2026):
//   - Oleada TV  = quien vende, atiende y da soporte (sitio, organización, WhatsApp).
//   - Stella TV  = el producto que se contrata.
// Los sitios de Oleada NO enlazan comercialmente a stellatvplus.com ni a sus
// subdominios. La única excepción son los APK oficiales (recurso técnico).

export const SELLER_NAME = 'Oleada TV';
export const PRODUCT_NAME = 'Stella TV';

// Precios oficiales en dólares estadounidenses, iguales en PE, AR y EC
// (confirmados por el negocio el 7 nov 2026). No convertir a moneda local acá:
// el importe en soles/pesos se confirma por WhatsApp antes de cada pago.
export interface UsdPlan {
  id: '1m' | '3m' | '6m' | '12m';
  months: number;
  bonusMonths: number;
  price: number;
  /** Pantallas (dispositivos) que se pueden usar a la vez con este plan. */
  screens: number;
}

export const USD_PLANS: UsdPlan[] = [
  { id: '1m', months: 1, bonusMonths: 0, price: 9, screens: 3 },
  { id: '3m', months: 3, bonusMonths: 0, price: 27, screens: 3 },
  { id: '6m', months: 6, bonusMonths: 1, price: 49, screens: 4 },
  { id: '12m', months: 12, bonusMonths: 2, price: 95, screens: 4 },
];

export const USD_SYMBOL = 'US$';

export const CHANNELS_LABEL = '+1,000 canales';

// Pantallas a la vez: 3 en los planes de 1 y 3 meses, 4 en los de 6 y 12 meses
// (confirmado por el negocio el 28 dic 2026). El número de cada plan está en USD_PLANS;
// SCREENS lo resume para los textos de los tres sitios. No escribirlo a mano ni decir
// que todos los planes permiten lo mismo.
const screenCounts = USD_PLANS.map(p => p.screens);
const minScreens = Math.min(...screenCounts);
const maxScreens = Math.max(...screenCounts);
const plansWith = (screens: number) =>
  USD_PLANS.filter(p => p.screens === screens).map(p => p.months).join(' y ');

export const SCREENS = {
  min: minScreens,
  max: maxScreens,
  /** Planes (en meses) que permiten el mínimo y el máximo: "1 y 3" y "6 y 12". */
  minPlans: plansWith(minScreens),
  maxPlans: plansWith(maxScreens),
};

/** Costo mensual efectivo contando los meses gratis (p. ej. 95 / 14 = 6.79). */
export function effectiveMonthly(plan: UsdPlan): string {
  const value = plan.price / (plan.months + plan.bonusMonths);
  return Number.isInteger(value) ? String(value) : value.toFixed(2);
}

export function totalMonths(plan: UsdPlan): number {
  return plan.months + plan.bonusMonths;
}

// ─── Descargas oficiales ────────────────────────────────────────────────
// Verificado el 28 dic 2026:
//   - bit.ly/stv011226 (en minúsculas; en mayúsculas da 404) → StellaTv_26.12.1.apk
//   - APK móvil: enlace directo a StellaTv_Mobile_26.12.2.apk (versión fija en la URL)
//   - Downloader 1155370 → StellaTv_26.12.1.apk
//   - Downloader 5588923 → StellaTv_Mobile_26.12.2.apk
//   - Downloader 8821026 → versión anterior; NO publicar como vigente
// Si cambia una versión o un enlace, actualizar SOLO este bloque y la fecha.
export const DOWNLOADS = {
  updated: '2026-12-28',
  updatedLabel: 'diciembre de 2026',
  tv: {
    version: '26.12.1',
    apkUrl: 'https://bit.ly/stv011226',
    downloaderCode: '1155370',
  },
  mobile: {
    version: '26.12.2',
    apkUrl: 'https://d.jqovfixorvpqsiqpjuxs.com/StellaTv_Mobile_26.12.2.apk',
    downloaderCode: '5588923',
  },
  // Códigos que la gente todavía busca en Google ("8821026" tiene impresiones
  // en Search Console). Se mencionan solo para aclarar que están reemplazados.
  legacyCodes: ['8821026'],
} as const;
