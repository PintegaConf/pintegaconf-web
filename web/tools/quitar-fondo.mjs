// Quita el fondo blanco de un dibujo de ponente y lo deja en PNG con transparencia.
// Rellena desde los bordes solo el blanco que toca el exterior (el blanco de ojos y dientes, encerrado por el
// contorno negro, se queda) y suaviza el borde: los píxeles grises del antialiasing pasan a negro
// semitransparente para que no quede un halo blanco sobre el fondo oscuro. Después recorta el margen vacío.
// Uso (desde web/site, que tiene sharp): node ../tools/quitar-fondo.mjs dibujo.png src/assets/ponentes/x-dibujo.png
import { createRequire } from "node:module";
const sharp = createRequire(process.cwd() + "/")("sharp");

const [entrada, salida] = process.argv.slice(2);
const { data, info } = await sharp(entrada).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: w, height: h } = info;
const luz = (i) => (data[i * 4] + data[i * 4 + 1] + data[i * 4 + 2]) / 3;
const BLANCO = 235;

// Relleno desde los bordes por los píxeles casi blancos
const fuera = new Uint8Array(w * h);
const pila = [];
for (let x = 0; x < w; x++) pila.push(x, (h - 1) * w + x);
for (let y = 0; y < h; y++) pila.push(y * w, y * w + w - 1);
while (pila.length) {
  const i = pila.pop();
  if (fuera[i] || luz(i) < BLANCO) continue;
  fuera[i] = 1;
  const x = i % w;
  if (x > 0) pila.push(i - 1);
  if (x < w - 1) pila.push(i + 1);
  if (i >= w) pila.push(i - w);
  if (i < w * (h - 1)) pila.push(i + w);
}

for (let i = 0; i < w * h; i++) {
  if (fuera[i]) { data[i * 4 + 3] = 0; continue; }
  // Borde: vecino de lo quitado y claro → negro con la opacidad que le daba el gris
  const x = i % w;
  const vecino = (x > 0 && fuera[i - 1]) || (x < w - 1 && fuera[i + 1]) || (i >= w && fuera[i - w]) || (i < w * (h - 1) && fuera[i + w]);
  if (vecino && luz(i) > 60) {
    data[i * 4 + 3] = Math.round(255 * (1 - luz(i) / 255));
    data[i * 4] = data[i * 4 + 1] = data[i * 4 + 2] = 0;
  }
}

// Fuera el margen vacío (deja 12 px arriba para el brillo del borde): así la cabeza ocupa lo mismo que las capuchas
const png = await sharp(data, { raw: info }).png().toBuffer();
const r = await sharp(png).trim().extend({ top: 12, background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile(salida);
console.log(`${salida}: ${r.width}×${r.height}`);
