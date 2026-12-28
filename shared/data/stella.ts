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
}

export const USD_PLANS: UsdPlan[] = [
  { id: '1m', months: 1, bonusMonths: 0, price: 9 },
  { id: '3m', months: 3, bonusMonths: 0, price: 27 },
  { id: '6m', months: 6, bonusMonths: 1, price: 49 },
  { id: '12m', months: 12, bonusMonths: 2, price: 95 },
];

export const USD_SYMBOL = 'US$';

// Datos del producto que ya publicaban PE y AR, y que coinciden con lo que
// declara el producto oficial (hasta 3 pantallas en todos los países).
export const SCREENS = 3;
export const CHANNELS_LABEL = '+1,000 canales';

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
