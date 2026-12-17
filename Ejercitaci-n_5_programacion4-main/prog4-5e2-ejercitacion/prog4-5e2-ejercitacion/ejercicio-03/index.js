const fs = require('fs/promises');
const path = require('path');

async function leerArchivo() {
  const ruta = path.join(__dirname, 'mensaje.txt');
  try {
    const contenido = await fs.readFile(ruta, 'utf8');
    console.log("Contenido leído exitosamente:");
    console.log(contenido);
  } catch (error) {
    console.error("Error al leer el archivo:", error.message);
  }
}

leerArchivo();
