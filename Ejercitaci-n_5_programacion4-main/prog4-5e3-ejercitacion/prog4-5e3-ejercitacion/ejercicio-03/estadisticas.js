function calcularPromedio(numeros) {
  if (numeros.length === 0) return 0;
  const suma = numeros.reduce((acc, n) => acc + n, 0);
  return suma / numeros.length;
}

function obtenerMaximo(numeros) {
  return Math.max(...numeros);
}

function obtenerMinimo(numeros) {
  return Math.min(...numeros);
}

module.exports = {
  calcularPromedio,
  obtenerMaximo,
  obtenerMinimo
};
