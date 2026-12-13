// Cuenta atrás hasta que abre la venta (data-hasta de .cuenta-atras): horas, minutos y segundos, con pausa (cambia cada
// segundo en paralelo al resto de la página: WCAG 2.2.2). Sin JS, solo la fecha. Al llegar a cero pide recargar: la venta
// se abre con un despliegue. Es la de la web de Astro (scripts/entradas/cuenta-atras.ts): si cambia una, cambiar la otra.
// En un archivo aparte (no en línea) para que la política de seguridad (CSP) solo admita scripts de nuestro dominio.
const caja = document.querySelector(".cuenta-atras");
if (caja) {
  const hasta = Date.parse(caja.dataset.hasta);
  const reloj = caja.querySelector(".cuenta-reloj");
  const boton = caja.querySelector(".cuenta-pausa");
  const [h, m, s] = ["h", "m", "s"].map((u) => reloj.querySelector(`[data-u="${u}"]`));
  const dos = (n) => String(n).padStart(2, "0");
  let id;

  const pintar = () => {
    const quedan = Math.max(0, Math.ceil((hasta - Date.now()) / 1000));
    if (quedan === 0) {
      clearInterval(id);
      id = undefined;
      boton.hidden = true;
      reloj.textContent = "¡Ya es la hora! Recarga la página en unos minutos.";
      return false;
    }
    h.textContent = dos(Math.floor(quedan / 3600));
    m.textContent = dos(Math.floor(quedan / 60) % 60);
    s.textContent = dos(quedan % 60);
    return true;
  };
  const arrancar = () => { if (pintar()) id = setInterval(pintar, 1000); };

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
