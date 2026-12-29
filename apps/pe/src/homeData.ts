// Textos y enlaces de la portada (oleadatvplus.com).
//
// La portada es INTERNACIONAL: aunque el proyecto se llame apps/pe, recibe
// clientes de varios países. Perú tiene su bloque propio (Yape y Plin) y al resto
// se le indica que consulte los métodos de pago. No escribir acá que el servicio
// es solo para Perú.
//
// Precios, pantallas, códigos, versiones y APK no se escriben en este archivo:
// vienen de stella.config.ts y shared/data/stella.ts.
//
// No prometer: activación inmediata, soporte 24/7, tiempos de respuesta, todos
// los partidos, estrenos ni catálogos concretos. La activación depende de
// confirmar el pago a mano.
import { CHANNELS_LABEL, DOWNLOADS, SCREENS, USD_PLANS, totalMonths } from '@shared/data/stella';
import { waHref, waTag } from '@shared/lib/wa';
import { PE_INSTALL_PATH } from './site';
import { STELLA, type StellaPlan } from './stella.config';

const TAG = waTag('PE', 'HOME');
const wa = (text: string) => waHref(STELLA.whatsapp, text, TAG);

const { tv, mobile, legacyCodes } = DOWNLOADS;
const usd = (price: string) => `${STELLA.currency}${price}`;
const [p1, p3, p6, p12] = STELLA.plans;

export const PRICE_FROM = usd(p1.price);

/** Mensajes de WhatsApp: cada uno deja claro qué quiere el visitante. */
export const WA = {
  info: wa(`Hola, quiero información sobre ${STELLA.brand}.`),
  contratar: wa(`Hola, quiero contratar ${STELLA.brand}.`),
  prueba: wa(`Hola, quiero solicitar la prueba gratuita de 2 horas de ${STELLA.brand} en mi televisor.`),
  compatibilidad: wa(`Hola, quiero saber si mi equipo es compatible con ${STELLA.brand}.`),
  noSeMiTv: wa(`Hola, no sé qué sistema tiene mi televisor. ¿Me ayudan a saber si es compatible con ${STELLA.brand}?`),
  pagos: wa(`Hola, no estoy en Perú y quiero saber qué métodos de pago tienen para ${STELLA.brand}.`),
  antesDePagar: wa(`Hola, antes de contratar ${STELLA.brand} quiero confirmar si mi equipo es compatible.`),
  consulta: wa(`Hola, tengo una consulta sobre ${STELLA.brand}.`),
};

export const waPlan = (plan: StellaPlan) =>
  wa(`Hola, quiero el plan ${plan.label} de ${STELLA.brand} (${usd(plan.price)}).`);

// ── Instalación: equipos, videos y pasos breves ──
//
// Acá va el resumen de cada equipo; el detalle está en la guía (/instalar-stella-tv/).
//
// Videos: son propios de Stella TV y están alojados en Wistia; en este proyecto solo se guarda
// su identificador. Revisados completos el 28 dic 2026: el procedimiento sigue vigente, pero los
// dos se grabaron con un código anterior, y por eso la portada muestra el vigente antes del video.
// No hay video de Fire Stick, TV Box ni celular: no anunciarlo hasta que exista.
// Cuando se graben de nuevo con el código vigente, quitar `codigoAnterior` y `nota`.
export interface VideoTutorial {
  id: string;
  duracion: string;
  /** Código que se ve en la grabación, si ya no es el vigente. */
  codigoAnterior?: string;
  nota?: string;
}

export interface Paso {
  html: string;
  /** Qué se muestra debajo del texto: el código Downloader o el botón del APK para celular. */
  con?: 'codigo' | 'apk';
}

export interface Equipo {
  id: string;
  nombre: string;
  desc: string;
  /** Cómo se nombra dentro de una frase: "Instalar Stella TV en …". */
  en: string;
  /** Bloque de la guía detallada. */
  guia: string;
  video?: VideoTutorial;
  pasos: Paso[];
  /** Problema típico de este equipo. */
  duda?: { titulo: string; html: string; apkTv?: boolean };
  ayuda: string;
}

const waInstalar = (equipo: string) => wa(`Hola, necesito ayuda para instalar ${STELLA.brand} en mi ${equipo}.`);

const escribirCodigo: Paso = { html: 'Abre Downloader, escribe este código y pulsa <strong>Go</strong> o <strong>Load</strong>:', con: 'codigo' };
const permitir: Paso = { html: 'Si aparece un aviso de seguridad, entra en <strong>Ajustes</strong>, permite <strong>Downloader</strong> y vuelve atrás.' };
const instalarYAbrir: Paso = { html: `Elige <strong>Instalar</strong> y, cuando termine, abre <strong>${STELLA.brand}</strong>.` };
const entrar: Paso = { html: 'Entra con el usuario y la contraseña que te enviamos por WhatsApp.' };

const sinActualizar = 'Con el código actual es posible que no te aparezca la parte de «Actualizar».';

export const EQUIPOS: Equipo[] = [
  {
    id: 'android-tv',
    nombre: 'Android\u00a0TV',
    desc: 'Televisores Sony, TCL, Xiaomi y otros con Android\u00a0TV',
    en: 'Android\u00a0TV',
    guia: '#android-tv',
    video: {
      id: 'xqsy2g7cxp',
      duracion: '1 min 28 s',
      codigoAnterior: '8821026',
      nota: `Grabado en octubre de 2026. Al comienzo, abre Google Play Store: la flecha señala otro ícono. ${sinActualizar}`,
    },
    pasos: [
      { html: 'En tu televisor abre <strong>Google Play Store</strong>, busca la aplicación <strong>Downloader</strong> e instálala.' },
      escribirCodigo,
      permitir,
      instalarYAbrir,
      entrar,
    ],
    ayuda: waInstalar('Android TV'),
  },
  {
    id: 'google-tv',
    nombre: 'Google\u00a0TV',
    desc: 'Televisor o Chromecast que en el inicio dice «Google\u00a0TV»',
    en: 'Google\u00a0TV',
    guia: '#google-tv',
    video: {
      id: 'zmyyndhv81',
      duracion: '1 min 28 s',
      codigoAnterior: '8821026',
      nota: `Grabado en octubre de 2026. ${sinActualizar}`,
    },
    pasos: [
      { html: 'En tu televisor entra en <strong>Apps</strong>, busca la aplicación <strong>Downloader</strong> e instálala.' },
      escribirCodigo,
      permitir,
      instalarYAbrir,
      entrar,
    ],
    ayuda: waInstalar('Google TV'),
  },
  {
    id: 'fire-tv',
    nombre: 'Amazon Fire Stick',
    desc: 'También Fire\u00a0TV\u00a0Cube',
    en: 'Amazon Fire Stick',
    guia: '#fire-tv',
    pasos: [
      { html: 'En la pantalla de inicio busca la aplicación <strong>Downloader</strong> e instálala.' },
      { html: 'Entra en <strong>Configuración › Mi Fire TV › Opciones para desarrolladores › Instalar apps desconocidas</strong> y activa <strong>Downloader</strong>.' },
      escribirCodigo,
      instalarYAbrir,
      entrar,
    ],
    duda: {
      titulo: '¿No ves «Opciones para desarrolladores»?',
      html: 'Entra en <strong>Mi Fire TV › Acerca de</strong> y pulsa 7 veces sobre el nombre del dispositivo. Después vuelve atrás y búscala de nuevo.',
    },
    ayuda: waInstalar('Fire Stick'),
  },
  {
    id: 'tv-box',
    nombre: 'TV Box Android',
    desc: 'Cajita conectada por HDMI, o Xiaomi\u00a0Stick',
    en: 'TV Box Android',
    guia: '#android-tv',
    pasos: [
      { html: 'Abre <strong>Google Play Store</strong>, o la tienda que traiga tu TV Box, busca la aplicación <strong>Downloader</strong> e instálala.' },
      escribirCodigo,
      { html: 'Si aparece un aviso de seguridad, entra en <strong>Ajustes</strong>, permite <strong>Downloader</strong> (o «Fuentes desconocidas») y vuelve atrás.' },
      instalarYAbrir,
      entrar,
    ],
    duda: {
      titulo: '¿No encuentras Downloader?',
      html: `También puedes instalar ${STELLA.brand} con una memoria USB: descarga el APK para TV en una computadora, cópialo a la memoria y ábrelo en el TV Box desde el explorador de archivos.`,
      apkTv: true,
    },
    ayuda: waInstalar('TV Box'),
  },
  {
    id: 'celular',
    nombre: 'Celular o tablet Android',
    desc: 'Se descarga directo, sin códigos',
    en: 'celular o tablet Android',
    guia: '#celular',
    pasos: [
      { html: 'Abre esta página en tu celular o tablet y toca este botón:', con: 'apk' },
      { html: 'Abre el archivo descargado. Si Android lo pide, permite instalar aplicaciones desde tu navegador.' },
      { html: `Toca <strong>Instalar</strong> y, cuando termine, abre <strong>${STELLA.brand}</strong>.` },
      entrar,
    ],
    duda: {
      titulo: '¿Prefieres usar Downloader?',
      html: `El código para celular es <strong>${mobile.downloaderCode}</strong>. Es opcional: con el botón de descarga basta.`,
    },
    ayuda: waInstalar('celular o tablet Android'),
  },
];

export interface FaqItem {
  q: string;
  a: string;
  /** Enlaces de apoyo que se muestran bajo la respuesta (no van al JSON-LD). */
  links?: { href: string; label: string }[];
}

export const faqGroups: { title: string; items: FaqItem[] }[] = [
  {
    title: 'Sobre el servicio',
    items: [
      {
        q: '¿Qué es Oleada TV y qué es Stella TV?',
        a: 'Oleada TV es la marca que te atiende: con nosotros contratas, pagas y recibes soporte por WhatsApp. Stella TV es la aplicación que instalas para usar el servicio de streaming por internet, con más de 1,000 canales, deportes en vivo, cine y series en Full HD.',
      },
      {
        q: '¿Qué incluyen los planes?',
        a: `Los 4 planes incluyen ${CHANNELS_LABEL}, cine y series a demanda, calidad Full HD, soporte por WhatsApp y ayuda con la instalación. Los de ${SCREENS.minPlans} meses permiten ${SCREENS.min} pantallas a la vez. Los de ${SCREENS.maxPlans} meses permiten ${SCREENS.max} y además suman meses gratis: ${USD_PLANS.filter(p => p.bonusMonths).map(totalMonths).join(' y ')} meses en total.`,
      },
      {
        q: '¿Cuántas pantallas puedo usar?',
        a: `Depende del plan. Con los de ${SCREENS.minPlans} meses puedes usar ${SCREENS.min} dispositivos a la vez; con los de ${SCREENS.maxPlans} meses, ${SCREENS.max} dispositivos a la vez.`,
      },
      {
        q: '¿Puedo utilizar la cuenta en varios televisores?',
        a: `Sí. Puedes instalar ${STELLA.brand} en más de un equipo compatible y usar la misma cuenta en varios a la vez: hasta ${SCREENS.min} con los planes de ${SCREENS.minPlans} meses y hasta ${SCREENS.max} con los de ${SCREENS.maxPlans} meses.`,
      },
    ],
  },
  {
    title: 'Precio, pago y prueba',
    items: [
      {
        q: '¿Cuánto cuesta Stella TV en Perú?',
        a: `1 mes ${usd(p1.price)}, 3 meses ${usd(p3.price)}, 6 meses ${usd(p6.price)} (con 1 mes gratis) y 12 meses ${usd(p12.price)} (con 2 meses gratis). Los precios están en dólares; pagas con Yape o Plin y te confirmamos el monto exacto en soles antes de pagar.`,
      },
      {
        q: '¿Cómo pago con Yape o Plin?',
        a: 'Si estás en Perú pagas con Yape o Plin, sin tarjeta de crédito. Los precios se publican en dólares y antes de pagar te confirmamos por WhatsApp el monto exacto en soles. Después nos envías la captura del pago por el mismo chat.',
        links: [{ href: '/paga-con-yape/', label: 'Ver cómo pagar con Yape o Plin' }],
      },
      {
        q: '¿Cómo pago si estoy en otro país?',
        a: 'También atendemos a clientes de otros países. Escríbenos por WhatsApp y dinos dónde estás: puedes consultar opciones como PayPal, Visa, Mastercard y otros métodos de pago según tu ubicación. Te confirmamos el importe y las opciones disponibles antes de pagar.',
      },
      {
        q: '¿Cómo funciona la prueba gratuita?',
        a: 'Dura 2 horas y la pides por WhatsApp. Solo está disponible en televisores compatibles, como Android TV, Google TV y Fire Stick. No se ofrece para celulares, computadoras ni equipos incompatibles.',
      },
    ],
  },
  {
    title: 'Dispositivos e instalación',
    items: [
      {
        q: '¿Qué dispositivos son compatibles?',
        a: 'Android TV, Google TV, TV Box, Fire TV Stick, Fire TV Cube, celulares y tablets Android — es un servicio pensado para el ecosistema Android. No hay versión para iPhone ni iPad.',
      },
      {
        q: '¿Cómo instalo Stella TV?',
        a: `En celular o tablet Android descargas el APK directo (versión ${mobile.version}) desde la sección de descargas. En TV Box, Fire TV, Google TV o Android TV instalas la app Downloader y usas el código ${tv.downloaderCode}.`,
        links: [
          { href: '#dispositivos', label: 'Elegir mi equipo y ver video o pasos' },
          { href: PE_INSTALL_PATH, label: 'Ver la guía de instalación' },
        ],
      },
      {
        q: '¿Cómo uso Downloader?',
        a: `Downloader es una app gratuita que se descarga desde Google Play (o la Appstore de Amazon en Fire TV). Ábrela, escribe el código ${tv.downloaderCode} y se descarga Stella TV. En el celular no hace falta: basta con el APK directo.`,
      },
      {
        q: '¿Cuál es el código de instalación de Stella TV?',
        a: `Para televisores el código Downloader vigente es ${tv.downloaderCode}. El ${legacyCodes.join(' / ')} es un código anterior y ya no corresponde usarlo. Para celular hay un código alternativo, ${mobile.downloaderCode}, aunque basta con el APK directo. El código solo descarga la aplicación: no es tu usuario ni tu contraseña.`,
      },
      {
        q: '¿Funciona en Android TV o Google TV?',
        a: 'Sí, de forma nativa. Android TV y Google TV son el entorno para el que está pensado Stella TV, junto con Chromecast con Google TV y Smart TV con Google TV integrado (Sony BRAVIA, TCL, Hisense) — todos usan el mismo método de instalación.',
      },
      {
        q: '¿Funciona en Samsung?',
        a: 'Los Smart TV Samsung usan Tizen, que no permite instalar la app de forma nativa. Necesitas conectar un TV Box, Fire Stick o dispositivo con Google TV por HDMI — te asesoramos por WhatsApp cuál te conviene.',
      },
      {
        q: '¿Funciona en LG?',
        a: 'Igual que en Samsung: los Smart TV LG usan webOS y tampoco permiten instalación nativa. Puedes ver Stella TV en ese televisor si conectas un TV Box, Fire Stick o Google TV por HDMI.',
      },
    ],
  },
  {
    title: 'Acceso y soporte',
    items: [
      {
        q: '¿Cómo se activa?',
        a: 'Escríbenos por WhatsApp y elige tu plan. Te confirmamos el monto y el método de pago (en Perú, Yape o Plin, con el monto en soles). Cuando confirmamos tu pago, activamos la cuenta y te enviamos tus credenciales.',
      },
      {
        q: '¿Cómo recibo mi usuario y contraseña?',
        a: 'Te los enviamos por WhatsApp, en el mismo chat, cuando tu pago está confirmado y la cuenta activada. Son personales: con ellos entras a Stella TV. No los confundas con el código Downloader, que solo sirve para descargar la aplicación.',
      },
      {
        q: '¿Cómo recibo soporte?',
        a: 'Por WhatsApp. Te ayudamos con la instalación, la renovación, cambios de dispositivo o cualquier duda que tengas.',
      },
      {
        q: '¿Qué hago si tengo un inconveniente?',
        a: 'Primero comprueba que tu internet funcione, y cierra y vuelve a abrir la aplicación. Si sigue igual, escríbenos por WhatsApp: dinos qué equipo usas y, si puedes, envíanos una foto de lo que aparece en la pantalla.',
        links: [{ href: '/tv-sin-cortes-peru/', label: 'Consejos para evitar cortes' }],
      },
    ],
  },
];

export const faqItems = faqGroups.flatMap(g => g.items.map(({ q, a }) => ({ q, a })));
