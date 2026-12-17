const operaciones = require('./operaciones');

const num1 = 12;
const num2 = 4;

console.log(`Suma (${num1} + ${num2}):`, operaciones.sumar(num1, num2));
console.log(`Resta (${num1} - ${num2}):`, operaciones.restar(num1, num2));
console.log(`Multiplicación (${num1} * ${num2}):`, operaciones.multiplicar(num1, num2));
