// Tipos de entrada = tarifas de Weezevent. Precios finales: IVA y comisión de Weezevent incluidos.
// `tienda`: enlace al módulo filtrado de esa tarifa (Weezevent → Canales de venta → Módulos de venta de entradas →
// Nuevo widget filtrado; la URL que va entre data-src="…" y data-width): la tienda se abre con esa tarifa ya elegida.
// Si cambia algo, cambiarlo también en la web temporal (web/temporal/index.html, sección Entradas).

import { evento, fecha, mayuscula } from "./evento";

// Venta abierta en Weezevent. Mientras sea false, la web se abre sola en aperturaVenta (con el reloj del navegador de
// cada visitante): hasta entonces, la sección Entradas solo dice «Entradas, muy pronto a la venta» con una cuenta atrás y
// la FAQ no da precios; desde esa hora, las entradas a la venta, sin desplegar ni recargar (clase venta-abierta en <html>,
// ver layouts/Base.astro; sin JS se queda cerrada). Con true, abierta siempre, también sin JS.
// 14-12-2026: la Chispa early bird se abre sola a las 17:00 y Matías la activa a la vez en Weezevent desde el móvil.
export const ventaAbierta: boolean = false;

// Cuándo abre la venta (hora de Madrid).
export const aperturaVenta = "2026-12-14T17:00:00+01:00";

const BASE = [
  { texto: `${mayuscula(fecha(evento.preEvento.fecha, "dia"))} · pre-evento`, incluido: true },
  { texto: `${mayuscula(fecha(evento.charlas.fecha, "dia"))} · charlas`, incluido: true },
];

export const entradas = [
  {
    nombre: "Chispa",
    precio: 25,
    earlyBird: 15,   // mientras dure, es el precio que se enseña (y la tarifa que vende su módulo de Weezevent)
    agotada: true,   // 16-12-2026: early bird agotada. Sello «Sold out» y el talón sin enlace (ver SelectorEntradas)
    resumen: "Sin post-evento",   // lo que la distingue: se ve con el desplegable cerrado (móvil)
    incluye: [...BASE, { texto: "Sin post-evento", incluido: false }],
    tienda: "https://widget.weezevent.com/ticket/3dc446fe-73e3-42d7-81bb-ea62f7945ecf?id_evenement=2561671&locale=es-ES&code=42734",
  },
  {
    nombre: "Llama",
    precio: 50,
    oculta: true,
    resumen: "Con post-evento",
    incluye: [...BASE, { texto: "Post-evento del sábado", incluido: true }],
    tienda: "https://widget.weezevent.com/ticket/f2d3c92d-3014-4ac0-bbba-a48f554f7780?id_evenement=2561671&locale=es-ES&code=42734",
  },
  {
    nombre: "Hoguera",
    precio: 70,
    oculta: true,
    resumen: "Con post-evento y regalo",
    incluye: [...BASE, { texto: "Post-evento del sábado", incluido: true }, { texto: "Regalo de Píntega Conf", incluido: true }],
    tienda: "https://widget.weezevent.com/ticket/79abd7ec-4040-4d6a-b9e9-31f136fc9728?id_evenement=2561671&locale=es-ES&code=42734",
  },
];

// De momento (9-12-2026) solo se vende la Chispa early bird: Llama y Hoguera llevan `oculta: true`. Para volver a
// enseñarlas, quitar esa línea (y descomentarlas en la web temporal).
export const entradasALaVenta = entradas.filter((e) => !e.oculta);
// Todas las que se enseñan están agotadas: la portada y la FAQ lo dicen (16-12-2026, la Chispa early bird)
export const agotadas = entradasALaVenta.every((e) => e.agotada);
