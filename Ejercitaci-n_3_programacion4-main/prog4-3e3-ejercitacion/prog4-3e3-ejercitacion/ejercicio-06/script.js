const btnTema = document.getElementById("btn-tema");

function aplicarTema(tema) {
  const esOscuro = tema === "dark";
  document.body.classList.toggle("dark-theme", esOscuro);
  btnTema.textContent = esOscuro ? "Activar Modo Claro" : "Activar Modo Oscuro";
}

const temaGuardado = localStorage.getItem("tema") || "light";
aplicarTema(temaGuardado);

btnTema.addEventListener("click", () => {
  const nuevoTema = document.body.classList.contains("dark-theme") ? "light" : "dark";
  localStorage.setItem("tema", nuevoTema);
  aplicarTema(nuevoTema);
});
