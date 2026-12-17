const botones = document.querySelectorAll(".tab-btn");
const paneles = document.querySelectorAll(".tab-panel");

botones.forEach((boton) => {
  boton.addEventListener("click", () => {
    botones.forEach((b) => b.classList.remove("active"));
    paneles.forEach((p) => p.classList.remove("active"));

    boton.classList.add("active");
    const panelDestino = document.getElementById(boton.dataset.tab);
    if (panelDestino) {
      panelDestino.classList.add("active");
    }
  });
});
