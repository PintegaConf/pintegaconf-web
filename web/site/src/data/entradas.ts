// Tipos de entrada = tarifas de Weezevent. Precios finales: IVA y comisión de Weezevent incluidos.
// `tienda`: enlace al módulo filtrado de esa tarifa (Weezevent → Canales de venta → Módulos de venta de entradas →
// Nuevo widget filtrado; la URL que va entre data-src="…" y data-width): la tienda se abre con esa tarifa ya elegida.
// Si cambia algo, cambiarlo también en la web temporal (web/temporal/index.html, sección Entradas).

import { evento, fecha, mayuscula } from "./evento";

// Fases de la venta, en orden, con la hora (de Madrid) a la que empieza cada una. El HTML lleva lo de todas
// (data-venta="fase …") y se ve lo de la actual: data-fase en <html>, que un script en línea de layouts/Base.astro
// cambia solo a su hora, también con la página abierta (styles/base.css). Sin JS, la fase del momento de compilar.
// Va con el reloj del navegador de cada visitante; Weezevent es quien de verdad abre y cierra la venta.
export const fases = {
  agotada: "2026-12-16T00:00:00+01:00",   // la Chispa early bird, agotada: tarjeta «Sold out» (16-12-2026)
  pronto: "2026-12-18T17:00:00+01:00",    // las tres a su precio, sin enlace, con cuenta atrás hasta «abierta»
  abierta: "2026-12-21T17:00:00+01:00",   // a la venta: cada talón enlaza a su módulo de Weezevent
} as const;
export type Fase = keyof typeof fases;
export const faseAlCompilar: Fase =
  (Object.keys(fases) as Fase[]).filter((f) => Date.parse(fases[f]) <= Date.now()).at(-1) ?? "agotada";

// Cuándo abre la venta: «lunes 21 de diciembre a las 17:00», en hora de Madrid
export const aperturaVenta = fases.abierta;
const madrid = (o: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("es", { timeZone: "Europe/Madrid", ...o }).format(new Date(aperturaVenta));
export const cuandoAbre = `${madrid({ weekday: "long", day: "numeric", month: "long" }).replace(",", "")} a las ${madrid({ hour: "2-digit", minute: "2-digit" })}`;

const BASE = [
  { texto: `${mayuscula(fecha(evento.preEvento.fecha, "dia"))} · pre-evento`, incluido: true },
  { texto: `${mayuscula(fecha(evento.charlas.fecha, "dia"))} · charlas`, incluido: true },
];

export const entradas = [
  {
    nombre: "Chispa",
    precio: 25,
    resumen: "Sin post-evento",   // lo que la distingue: se ve con el desplegable cerrado (móvil)
    incluye: [...BASE, { texto: "Sin post-evento", incluido: false }],
    tienda: "https://widget.weezevent.com/ticket/3dc446fe-73e3-42d7-81bb-ea62f7945ecf?id_evenement=2561671&locale=es-ES&code=42734",
  },
  {
    nombre: "Llama",
    precio: 50,
    resumen: "Con post-evento",
    incluye: [...BASE, { texto: "Post-evento del sábado", incluido: true }],
    tienda: "https://widget.weezevent.com/ticket/f2d3c92d-3014-4ac0-bbba-a48f554f7780?id_evenement=2561671&locale=es-ES&code=42734",
  },
  {
    nombre: "Hoguera",
    precio: 70,
    resumen: "Con post-evento y regalo",
    incluye: [...BASE, { texto: "Post-evento del sábado", incluido: true }, { texto: "Regalo de Píntega Conf", incluido: true }],
    tienda: "https://widget.weezevent.com/ticket/79abd7ec-4040-4d6a-b9e9-31f136fc9728?id_evenement=2561671&locale=es-ES&code=42734",
  },
];

// La Chispa early bird (15 €, se agotó el 16-12-2026): solo sale en la fase «agotada», con el sello «Sold out»
export const earlyBird = { ...entradas[0], precio: 15, earlyBird: true, agotada: true };
