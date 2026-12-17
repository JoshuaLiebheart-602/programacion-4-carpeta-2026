const fs = require('fs/promises');
const path = require('path');

async function escribirYModificarArchivo() {
  const rutaSalida = path.join(__dirname, 'salida.txt');
  const textoInicial = "Primera línea escrita con fs.writeFile().\n";
  const textoAdicional = "Segunda línea agregada sin sobrescribir usando fs.appendFile().\n";

  try {
    await fs.writeFile(rutaSalida, textoInicial, 'utf8');
    console.log("Archivo salida.txt creado y guardado correctamente.");

    await fs.appendFile(rutaSalida, textoAdicional, 'utf8');
    console.log("Contenido adicional anexado correctamente en salida.txt.");

    const resultado = await fs.readFile(rutaSalida, 'utf8');
    console.log("\nContenido final de salida.txt:\n" + resultado);
  } catch (error) {
    console.error("Error operando con el archivo:", error.message);
  }
}

escribirYModificarArchivo();
