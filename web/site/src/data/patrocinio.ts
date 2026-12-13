import type { ImageMetadata } from "astro";

import dragon from "../assets/niveles/dragon.png";
import basilisco from "../assets/niveles/basilisco.png";
import triton from "../assets/niveles/triton.png";
import ajolote from "../assets/niveles/ajolote.png";

// Logos de los patrocinadores: los SVG de la web de Lareira Conf (github.com/Gallegarmy/LareiraConf-MainPage,
// src/img/sponsors/) y el de Allenta, que pasó Matías; revisados (sin scripts ni enlaces externos).
import raiola from "../assets/patrocinadores/raiola.svg";
// import denodo from "../assets/patrocinadores/denodo.svg";   // pendiente de firmar: ver Basilisco
import nextDigital from "../assets/patrocinadores/nextdigital.svg";
import teimas from "../assets/patrocinadores/teimas.svg";
import allenta from "../assets/patrocinadores/allenta.svg";
// Colaboradores: Diseñarte hizo el diseño (logo pasado por Matías, revisado: sin scripts ni enlaces externos; viewBox
// recortado a su contenido con 5 de margen, que traía mucho aire arriba y abajo y se veía pequeño).
import disenarte from "../assets/colaboradores/disenarte.svg";
// Comunidades: Sysarmy Galicia, el SVG de la web de Lareira Conf (src/img/crew/sysarmy.svg; revisado: sin scripts ni
// enlaces externos, solo PNG incrustados) con el viewBox recortado al mapa con 5 de margen (traía mucho aire alrededor).
// GDG Coruña: su logo oficial apaisado (torre y nombre al lado), pasado por Matías: con letras negras para el tema
// claro y con letras blancas para el oscuro (en color, el texto negro no se veía sobre el fondo oscuro).
import sysarmy from "../assets/comunidades/sysarmy-galicia.svg";
import gdg from "../assets/comunidades/gdg-coruna.png";
import gdgOscuro from "../assets/comunidades/gdg-coruna-oscuro.png";
// Python Coruña: su logo oficial sin letras (github.com/pythoncoruna/pythoncoruna.github.io, static/img/logo_python_coruna.svg;
// revisado: solo trazados, sin scripts ni enlaces externos) con el viewBox recortado a su contenido con 5 de margen.
import python from "../assets/comunidades/python-coruna.svg";
// AWS User Group Galicia: su logo (hexágono oscuro con el pulpo y el nombre), pasado por Matías. En silueta sería un
// hexágono macizo: va con `gris` para que se vean el pulpo y las letras. Enlace a su página en awscommunity.es (lo pasó Matías).
import aws from "../assets/comunidades/aws-galicia.png";

export interface Logo {
  src: ImageMetadata;
  alt: string;
  url?: string;
  /** Patrocinador firmado que aún no se ha anunciado: no sale en la web hasta quitarle esto (Patrocinadores.astro). */
  oculto?: boolean;
  /** Logo con letras dentro de una mancha: en reposo va en gris (y en oscuro invertido) en vez de en silueta. */
  gris?: boolean;
  /** Versión del logo para el tema oscuro (p. ej. con letras blancas); en claro se usa `src`. */
  srcOscuro?: ImageMetadata;
}

export interface Nivel {
  /** Identificador para los estilos (tamaños y columnas en Patrocinadores.astro). */
  id: "dragon" | "basilisco" | "triton" | "ajolote";
  nombre: string;
  rango: string;
  medallon: ImageMetadata;
  logos: Logo[];
}

// La importancia se marca con los logos POR FILA (Dragón 1, Basilisco 2, Tritón 3, Ajolote 4)
// y con medallones decrecientes. Dragón es exclusivo: una sola empresa.
// Solo se ven los niveles con logos y solo sus logos, sin huecos vacíos (Patrocinadores.astro).
// Para añadir un patrocinador: guardar su logo en src/assets/patrocinadores/, importarlo y
// añadirlo a `logos`, p. ej. { src: miLogo, alt: "Empresa S.L.", url: "https://empresa.com" }.
// Los patrocinadores se anuncian de uno en uno, por sorpresa (decisión de Matías, 13-12-2026): de momento todos llevan
// `oculto: true`. Para anunciar uno, quitarle `oculto: true` (una rama y una PR por patrocinador).
export const niveles: Nivel[] = [
  { id: "dragon", nombre: "Dragón", rango: "Patrocinio principal · exclusivo", medallon: dragon, logos: [] },
  { id: "basilisco", nombre: "Basilisco", rango: "Patrocinio oro", medallon: basilisco, logos: [
    { src: raiola, alt: "Raiola Networks", url: "https://raiolanetworks.com/", oculto: true },
    // Denodo: aún no ha firmado (1-11-2026). Cuando firme, descomentar esta línea y su import de arriba.
    // { src: denodo, alt: "Denodo", url: "https://www.denodo.com/" },
    { src: nextDigital, alt: "Next Digital", url: "https://www.nextdigital.es/", oculto: true },
    { src: allenta, alt: "Allenta", url: "https://allenta.com/", oculto: true },
  ] },
  { id: "triton", nombre: "Tritón", rango: "Patrocinio plata", medallon: triton, logos: [
    { src: teimas, alt: "Teimas", url: "https://www.teimas.com/", oculto: true },
  ] },
  { id: "ajolote", nombre: "Ajolote", rango: "Patrocinio bronce", medallon: ajolote, logos: [] },
];

// Colaboradores y comunidades: los que haya y huecos hasta completar tres (Logos.astro).
export const colaboradores: Logo[] = [
  { src: disenarte, alt: "Diseñarte", url: "https://diseniarte.com/" },
];
export const comunidades: Logo[] = [
  { src: sysarmy, alt: "Sysarmy Galicia", url: "https://sysarmy.galicia.dev/", gris: true },
  { src: gdg, srcOscuro: gdgOscuro, alt: "GDG Coruña", url: "https://linktr.ee/gdgacoruna" },
  { src: python, alt: "Python Coruña", url: "https://pythoncoruna.github.io/" },
  { src: aws, alt: "AWS User Group Galicia", url: "https://awscommunity.es/user-groups/galicia/", gris: true },
];
