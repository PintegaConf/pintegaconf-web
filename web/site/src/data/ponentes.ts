import type { ImageMetadata } from "astro";
import type { NombreRed } from "./iconos-redes";
import ronaldDibujo from "../assets/ponentes/ronald-dibujo.png";
import ronaldFoto from "../assets/ponentes/ronald-foto.jpg";
import miaDibujo from "../assets/ponentes/mia-dibujo.png";
import miaFoto from "../assets/ponentes/mia-foto.jpg";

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
export const ponentes: Ponente[] = [
  {
    nombre: "Ronald Teijeira Fernández",
    cargo: "Arquitecto de Soluciones Sénior en Amazon Web Services",
    charla: "Habela, haina: a viaxe da IA no software, contada dende Galicia",
    resumen:
      "Con la IA pasa como con las meigas: puedes creer o no… pero haberlas, haylas. Seguiremos a Furancho Labs, una startup ficticia (o no tanto) con doce semanas para lanzar su app antes de San Juan, en su Camino por la IA en el software: de los primeros asistentes a los equipos de agentes, y de las meigas al método. Descubriremos el AI-DLC, un marco de trabajo abierto donde la IA conduce y las personas deciden. Y veremos cómo llegar a Compostela a tiempo, sin bases de datos borradas y sin que la factura de tokens llegue antes que el pulpo.",
    resumenGl:
      "Coa IA pasa coma coas meigas: podes crer ou non… mais habela, haina. Seguiremos a Furancho Labs, unha startup ficticia (ou non tanto) con doce semanas para lanzar a súa app antes do San Xoán, no seu Camiño pola IA no software: dos primeiros asistentes aos equipos de axentes, e das meigas ao método. Descubriremos o AI-DLC, unha marco de traballo aberto onde a IA conduce e as persoas deciden. E veremos como chegar a Compostela a tempo, sen bases de datos borradas e sen que a factura de tokens chegue antes ca o polbo.",
    bio: "Arquitecto de Soluciones Sénior en AWS, con experiencia previa como ingeniero de software. Además de apoyar a clientes en España diseñando arquitecturas y capacitándolos, estoy especializado en herramientas de desarrollo y seguridad. Ayudo a clientes de toda EMEA a adoptar prácticas modernas de ingeniería, incluida la integración de la IA generativa en sus flujos de desarrollo. Soy ponente en múltiples eventos, entre ellos los AWS Summits y AWS re:Invent. Además, tengo todas las certificaciones de AWS (poseo la AWS Golden Jacket), entre otras certificaciones técnicas.",
    bioGl:
      "Arquitecto de Solucións Sénior en AWS, con experiencia previa como enxeñeiro de software. Ademais de apoiar clientes en España deseñando arquitecturas e capacitándoos, estou especializado en ferramentas de desenvolvemento e seguridade. Axudo a clientes de toda EMEA a adoptar prácticas modernas de enxeñaría, incluída a integración da IA xenerativa nos seus fluxos de desenvolvemento. Son poñente en múltiples eventos, entre eles os AWS Summits e AWS re:Invent. Ademais, teño todas as certificacións de AWS (posúo a AWS Golden Jacket), entre outras certificacións técnicas.",
    dibujo: ronaldDibujo,
    foto: ronaldFoto,
    idioma: "gl",
    redes: [{ nombre: "LinkedIn", url: "https://www.linkedin.com/in/ronaldtfernandez/" }],
  },
  {
    nombre: "Mia Salazar",
    cargo: "Software Developer en Eclipse Foundation",
    charla: "Infinity War: Accesibilidad vs ciberseguridad",
    resumen:
      "La accesibilidad abre puertas y la ciberseguridad las cierra. En esta batalla constante, veremos cómo proteger tu web sin dejar a nadie fuera. Encuentra el equilibrio y logra que ambas luchen en el mismo equipo.",
    bio: "Desarrolladora especializándose en accesibilidad. Soy una persona inquieta, a la que le gusta meterse 'fregaos. Soy mentora en step4ward, escribo artículos y doy charlas. Friki e inquieta por naturaleza, fuera del teclado me gustan el cine, los juegos de mesa y ser dungeon master",
    dibujo: miaDibujo,
    foto: miaFoto,
  },
];
export const HUECOS_PONENTES = 12;
