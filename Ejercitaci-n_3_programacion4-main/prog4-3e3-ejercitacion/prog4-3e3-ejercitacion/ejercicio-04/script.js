const galeria = document.getElementById("galeria");
const modal = document.getElementById("modal");
const imagenAmpliada = document.getElementById("imagen-ampliada");
const descripcionImagen = document.getElementById("descripcion-imagen");
const btnCerrar = document.getElementById("btn-cerrar");

galeria.addEventListener("click", (event) => {
  if (event.target.tagName === "IMG") {
    imagenAmpliada.src = event.target.src;
    imagenAmpliada.alt = event.target.alt;
    descripcionImagen.textContent = event.target.alt;
    modal.hidden = false;
  }
});

btnCerrar.addEventListener("click", () => {
  modal.hidden = true;
});

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.hidden = true;
  }
});
