// Selector de entradas: con una sola columna (móvil y tablet) cada entrada es un desplegable cerrado, para ver las tres
// de un vistazo sin tanto scroll (y que nadie se quede solo con la primera, la más barata). En escritorio van abiertas y
// la cabecera no despliega nada. Sin JS, todas abiertas: el HTML trae `open`. Si solo hay una a la venta, siempre abierta.
import { UNA_COLUMNA, requerido } from "../lib/medios";

const tarifas = document.querySelectorAll<HTMLDetailsElement>("details.tarifa");
// Las de una lista de una sola entrada (.una) no se pliegan
const plegable = (t: HTMLElement) => UNA_COLUMNA.matches && !t.closest(".una");

function ajustar() {
  for (const tarifa of tarifas) {
    tarifa.open = !plegable(tarifa);
    requerido<HTMLElement>("summary", tarifa).tabIndex = plegable(tarifa) ? 0 : -1;
  }
}

for (const tarifa of tarifas) {
  requerido<HTMLElement>("summary", tarifa).addEventListener("click", (e) => {
    if (!plegable(tarifa)) e.preventDefault();
  });
}
ajustar();
UNA_COLUMNA.addEventListener("change", ajustar);
