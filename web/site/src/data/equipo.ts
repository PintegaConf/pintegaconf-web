import type { ImageMetadata } from "astro";
import type { NombreRed } from "./iconos-redes";

import yisusCapucha from "../assets/equipo/yisus-capucha.webp";
import yisusManos from "../assets/equipo/yisus-manos.webp";
import yisusRostro from "../assets/equipo/yisus-rostro.webp";
import yisusCuerpo from "../assets/equipo/yisus-cuerpo.webp";
import iriaCapucha from "../assets/equipo/iria-capucha.webp";
import iriaManos from "../assets/equipo/iria-manos.webp";
import iriaRostro from "../assets/equipo/iria-rostro.webp";
import iriaCuerpo from "../assets/equipo/iria-cuerpo.webp";
import matiasCapucha from "../assets/equipo/matias-capucha.webp";
import matiasManos from "../assets/equipo/matias-manos.webp";
import matiasRostro from "../assets/equipo/matias-rostro.webp";
import matiasCuerpo from "../assets/equipo/matias-cuerpo.webp";
import nachoCapucha from "../assets/equipo/nacho-capucha.webp";
import nachoManos from "../assets/equipo/nacho-manos.webp";
import nachoRostro from "../assets/equipo/nacho-rostro.webp";
import nachoCuerpo from "../assets/equipo/nacho-cuerpo.webp";
import tizianaCapucha from "../assets/equipo/tiziana-capucha.webp";
import tizianaManos from "../assets/equipo/tiziana-manos.webp";
import tizianaRostro from "../assets/equipo/tiziana-rostro.webp";
import tizianaCuerpo from "../assets/equipo/tiziana-cuerpo.webp";
import danielCapucha from "../assets/equipo/daniel-capucha.webp";
import danielManos from "../assets/equipo/daniel-manos.webp";
import danielRostro from "../assets/equipo/daniel-rostro.webp";
import danielCuerpo from "../assets/equipo/daniel-cuerpo.webp";
import carlosCapucha from "../assets/equipo/carlos-capucha.webp";
import carlosManos from "../assets/equipo/carlos-manos.webp";
import carlosRostro from "../assets/equipo/carlos-rostro.webp";
import carlosCuerpo from "../assets/equipo/carlos-cuerpo.webp";

/** Las tres capas del revelado: encapuchado → manos quitándose la capucha → rostro. */
export interface Ilustracion {
  capucha: ImageMetadata;
  manos: ImageMetadata;
  rostro: ImageMetadata;
  /** Encapuchado sin difuminar: lo usa la fila de atrás en reposo para no dejar huecos. */
  cuerpo: ImageMetadata;
}

export interface Miembro {
  nombre: string;
  rol: string;
  /** Fila del grupo en escritorio: "atras" (3 personas) o "delante" (4), intercaladas. */
  fila: "atras" | "delante";
  /** Sus ilustraciones. Si aún no las tiene, se usan las de Yisus. */
  ilustracion?: Ilustracion;
  /** Descripción corta: sale en su ventana (escritorio y tablet) y debajo de la persona en el carrusel del móvil. */
  bio?: string;
  redes?: { nombre: NombreRed; url: string }[];
}

// PROVISIONAL (1-11-2026): texto de relleno para quien aún no ha pasado su descripción y sus redes (Carlos).
// Quitar antes de publicar la web completa (ver «Pendiente» en claude/CLAUDE.md).
const RELLENO = {
  bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
  redes: [
    { nombre: "LinkedIn", url: "https://www.linkedin.com/" },
    { nombre: "GitHub", url: "https://github.com/" },
  ],
} satisfies Pick<Miembro, "bio" | "redes">;

// Para añadir las ilustraciones de alguien: procesarlas con web/tools/procesar-equipo.py,
// importarlas aquí arriba y ponerlas en su `ilustracion`.
const ilustraciones = {
  yisus: { capucha: yisusCapucha, manos: yisusManos, rostro: yisusRostro, cuerpo: yisusCuerpo },
  iria: { capucha: iriaCapucha, manos: iriaManos, rostro: iriaRostro, cuerpo: iriaCuerpo },
  matias: { capucha: matiasCapucha, manos: matiasManos, rostro: matiasRostro, cuerpo: matiasCuerpo },
  nacho: { capucha: nachoCapucha, manos: nachoManos, rostro: nachoRostro, cuerpo: nachoCuerpo },
  tiziana: { capucha: tizianaCapucha, manos: tizianaManos, rostro: tizianaRostro, cuerpo: tizianaCuerpo },
  daniel: { capucha: danielCapucha, manos: danielManos, rostro: danielRostro, cuerpo: danielCuerpo },
  carlos: { capucha: carlosCapucha, manos: carlosManos, rostro: carlosRostro, cuerpo: carlosCuerpo },
} satisfies Record<string, Ilustracion>;

export const ilustracionPorDefecto: Ilustracion = ilustraciones.yisus;

// Orden de la sección EQUIPO (también el del carrusel en móvil).
export const equipo: Miembro[] = [
  {
    nombre: "Yisus",
    rol: "Maestro Cervecero Errante",
    fila: "atras",
    ilustracion: ilustraciones.yisus,
    bio: "Profesor y un habitual de casi cualquier evento tech en Galicia. Le encanta aprender, compartir y charlar con calma… especialmente si hay una cerveza por medio.",
    redes: [{ nombre: "LinkedIn", url: "https://www.linkedin.com/in/jesusperezrocafernandez" }],
  },
  {
    nombre: "Iria",
    rol: "Programadora junior en Seidor",
    fila: "delante",
    ilustracion: ilustraciones.iria,
    bio: "Tras estudiar DAW, trabaja con sistemas legacy y le encanta ayudar a la gente. También tiene pasión por meterse en todos los saraos posibles, como ser organizadora de GDG Coruña. Si tienes dudas no dudes en preguntarle :)",
    redes: [
      { nombre: "LinkedIn", url: "https://www.linkedin.com/in/iria-hidalgo-novoa/" },
      { nombre: "GitHub", url: "https://github.com/Iriahn" },
      { nombre: "Instagram", url: "https://www.instagram.com/austin_astro/" },
    ],
  },
  {
    nombre: "Matías",
    rol: "DevOps Engineer en Allenta",
    fila: "atras",
    ilustracion: ilustraciones.matias,
    bio: "Poca vergüenza, habla hasta por los codos, perfeccionista exagerado y no sabe quedarse quieto, parecen cosas malas pero cuando las sumas creas a alguien que origina planes y apoya a comunidades. Ingeniero de sistemas avanzando hacia la nube y automatización.",
    redes: [
      { nombre: "LinkedIn", url: "https://www.linkedin.com/in/matias-garrid0/" },
      { nombre: "Instagram", url: "https://www.instagram.com/matiasgarrid0/" },
    ],
  },
  {
    nombre: "Nacho",
    rol: "Administrador de sistemas de monitorización",
    fila: "delante",
    ilustracion: ilustraciones.nacho,
    bio: "Trabaja con entornos productivos y le gusta simplificar. Organiza Sysarmy Galicia.",
    redes: [
      { nombre: "LinkedIn", url: "https://www.linkedin.com/in/ignacioespositobusto/" },
      { nombre: "Instagram", url: "https://www.instagram.com/esposito.ignacio/" },
    ],
  },
  {
    nombre: "Tiziana",
    rol: "Desarrolladora Full-Stack",
    fila: "delante",
    ilustracion: ilustraciones.tiziana,
    bio: "Amaña los fregados que asustan (a ella no parece asustarle >:D). Amante de la lectura, la música y del caos.",
    redes: [{ nombre: "LinkedIn", url: "https://www.linkedin.com/in/tizianaamica/" }],
  },
  {
    nombre: "Daniel",
    rol: "Desarrollador Full-Stack",
    fila: "atras",
    ilustracion: ilustraciones.daniel,
    bio: "Se deja liar para estas cosas y ayuda siempre que se necesite. Le gusta el rol así que adaptarse al papel de organizador no le cuesta nada.",
    redes: [{ nombre: "LinkedIn", url: "https://www.linkedin.com/in/daniel-isasi-pi%C3%B1eiro/" }],
  },
  { nombre: "Carlos", rol: "Organización", fila: "delante", ilustracion: ilustraciones.carlos, ...RELLENO },
];
