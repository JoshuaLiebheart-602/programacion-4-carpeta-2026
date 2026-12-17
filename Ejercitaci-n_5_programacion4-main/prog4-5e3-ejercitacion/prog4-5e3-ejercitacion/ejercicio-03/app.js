const estadisticas = require('./estadisticas');

const muestra = [18, 25, 12, 40, 33, 9, 27];

console.log("Arreglo analizado:", muestra);
console.log("Promedio:", estadisticas.calcularPromedio(muestra).toFixed(2));
console.log("Valor máximo:", estadisticas.obtenerMaximo(muestra));
console.log("Valor mínimo:", estadisticas.obtenerMinimo(muestra));
