const libro = {
  titulo: "El Eternauta",
  autor: "Héctor Germán Oesterheld",
  anio: 1957,
  leido: false
};

console.log(`El libro '${libro.titulo}' fue escrito por ${libro.autor} en el año ${libro.anio}.`);

libro.leido = true;
console.log("Objeto actualizado:", libro);
