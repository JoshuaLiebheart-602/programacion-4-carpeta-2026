// Ejecutar 'npm install' dentro de esta carpeta antes de correr 'node index.js'
const _ = require('lodash');

const numeros = [42, 7, 19, 3, 88, 15, 7];

const ordenados = _.sortBy(numeros);
const sinDuplicados = _.uniq(ordenados);
const aleatorio = _.random(1, 100);

console.log("Arreglo original:", numeros);
console.log("Ordenado con _.sortBy:", ordenados);
console.log("Sin duplicados con _.uniq:", sinDuplicados);
console.log("Número aleatorio entre 1 y 100 con _.random:", aleatorio);
