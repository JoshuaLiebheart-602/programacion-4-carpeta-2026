const fs = require('fs');
const path = require('path');

const rutaArchivo = path.join(__dirname, 'datos.txt');

console.log("1. Inicio del programa.");

// Lectura síncrona (bloquea el hilo hasta terminar)
const contenidoSync = fs.readFileSync(rutaArchivo, 'utf8');
console.log("2. Resultado lectura síncrona:", contenidoSync.trim());

// Lectura asíncrona (no bloquea el hilo principal)
fs.readFile(rutaArchivo, 'utf8', (err, contenidoAsync) => {
  if (err) {
    console.error("Error en lectura asíncrona:", err.message);
    return;
  }
  console.log("4. Resultado lectura asíncrona (callback):", contenidoAsync.trim());
});

console.log("3. Esta línea se ejecuta ANTES de que termine la lectura asíncrona.");
