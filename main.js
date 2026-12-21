// Visor "Pantalla / Por dentro" de cada proyecto.
document.querySelectorAll("[data-viewer]").forEach((viewer) => {
  const buttons = viewer.querySelectorAll("[data-view]");
  const panels = viewer.querySelectorAll("[data-panel]");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const view = button.dataset.view;
      if (button.getAttribute("aria-pressed") === "true") return;

      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
      panels.forEach((panel) => {
        const active = panel.dataset.panel === view;
        panel.hidden = !active;
        panel.classList.toggle("is-active", active);
        panel.classList.remove("is-entering");
        if (active) {
          void panel.offsetWidth; // reinicia la animación
          panel.classList.add("is-entering");
        }
      });
    });
  });
});
