import type { ImageMetadata } from "astro";
import type { NombreRed } from "./iconos-redes";

export interface Ponente {
  nombre: string;
  /** Cargo y empresa, p. ej. «SRE en Empresa». */
  cargo?: string;
  /** Título de la charla. */
  charla: string;
  /** Resumen de la charla. Cargo, resumen y bio, siempre en español: si los mandan en otro idioma, se traducen
   *  (decisión de Matías, 17 y 20-12-2026). Solo el título de la charla se deja tal cual. */
  resumen?: string;
  bio?: string;
  /** Resumen y bio originales, si los mandan en gallego: la ventana muestra un botón ES/GL para cambiar de uno
   *  a otro. Sirven también para la futura web en gallego. */
  resumenGl?: string;
  bioGl?: string;
  /** Dibujo de la rejilla, con fondo transparente (src/assets/ponentes/; web/tools/quitar-fondo.mjs le quita el
   *  blanco). Sin él sale la silueta encapuchada. */
  dibujo?: ImageMetadata;
  /** Foto real de la ventana (src/assets/ponentes/). */
  foto?: ImageMetadata;
  /** Idioma del título de la charla si no es español, p. ej. "gl" (WCAG 3.1.2: los lectores de pantalla
   *  cambian de voz). */
  idioma?: string;
  redes?: { nombre: NombreRed; url: string }[];
}

// Line-up en el orden en que se muestra. Los huecos que falten hasta HUECOS_PONENTES salen como siluetas
// con el «?» dorado que abren la ventana «¿Quieres ser tú?».
export const ponentes: Ponente[] = [];
export const HUECOS_PONENTES = 12;
