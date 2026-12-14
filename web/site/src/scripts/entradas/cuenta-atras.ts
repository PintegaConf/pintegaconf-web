// Cuenta atrás de components/entradas/CuentaAtras.astro: horas, minutos y segundos hasta data-hasta, con pausa.
import { requerido } from "../lib/medios";

const caja = document.querySelector<HTMLElement>(".cuenta-atras");
if (caja) {
  const hasta = Date.parse(caja.dataset.hasta ?? "");
  const reloj = requerido<HTMLElement>(".cuenta-reloj", caja);
  const boton = requerido<HTMLButtonElement>(".cuenta-pausa", caja);
  const [h, m, s] = ["h", "m", "s"].map((u) => requerido<HTMLElement>(`[data-u="${u}"]`, reloj));
  const dos = (n: number) => String(n).padStart(2, "0");
  let id: number | undefined;

  const pintar = () => {
    const quedan = Math.max(0, Math.ceil((hasta - Date.now()) / 1000));
    if (quedan === 0) {
      clearInterval(id);
      id = undefined;
      document.documentElement.classList.add("venta-abierta");   // fuera la cuenta atrás, dentro las entradas (styles/base.css)
      return false;
    }
    h.textContent = dos(Math.floor(quedan / 3600));
    m.textContent = dos(Math.floor(quedan / 60) % 60);
    s.textContent = dos(quedan % 60);
    return true;
  };
  const arrancar = () => { if (pintar()) id = window.setInterval(pintar, 1000); };

  reloj.hidden = false;
  boton.hidden = false;
  arrancar();
  boton.addEventListener("click", () => {
    if (id === undefined) {
      arrancar();
      boton.textContent = "Pausar cuenta atrás";
    } else {
      clearInterval(id);
      id = undefined;
      boton.textContent = "Reanudar cuenta atrás";
    }
  });
}
