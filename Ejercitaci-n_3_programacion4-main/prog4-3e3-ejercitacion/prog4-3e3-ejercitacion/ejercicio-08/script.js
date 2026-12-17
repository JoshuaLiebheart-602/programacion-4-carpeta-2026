const buscador = document.getElementById("buscador");
const items = document.querySelectorAll("#lista-tecnologias li");

buscador.addEventListener("input", () => {
  const consulta = buscador.value.toLowerCase().trim();

  items.forEach((item) => {
    const texto = item.textContent.toLowerCase();
    item.style.display = texto.includes(consulta) ? "block" : "none";
  });
});
