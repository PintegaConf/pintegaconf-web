// Botón ES/GL de la ventana de un ponente (secciones/Ponentes.astro): cambia el resumen y la bio entre el
// español y el original en gallego. Sin JS se queda en español (el bloque gallego lleva `hidden`).
for (const grupo of document.querySelectorAll<HTMLElement>(".idiomas")) {
  const ventana = grupo.closest("dialog");
  const botones = grupo.querySelectorAll<HTMLButtonElement>("button[data-idioma]");
  for (const boton of botones) {
    boton.addEventListener("click", () => {
      for (const b of botones) b.setAttribute("aria-pressed", String(b === boton));
      for (const bloque of ventana?.querySelectorAll<HTMLElement>("[data-texto]") ?? []) {
        bloque.hidden = bloque.dataset.texto !== boton.dataset.idioma;
      }
    });
  }
}
