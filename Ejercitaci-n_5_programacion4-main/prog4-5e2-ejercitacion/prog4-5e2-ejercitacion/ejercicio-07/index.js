const args = process.argv.slice(2);
const nombre = args[0];
const edad = args[1];

if (!nombre || !edad) {
  console.log("Uso incorrecto. Debés ingresar nombre y edad como argumentos.");
  console.log("Ejemplo: node index.js Valentin 20");
  process.exit(1);
}

console.log(`¡Hola, ${nombre}! Tenés ${edad} años. Argumentos recibidos correctamente.`);
