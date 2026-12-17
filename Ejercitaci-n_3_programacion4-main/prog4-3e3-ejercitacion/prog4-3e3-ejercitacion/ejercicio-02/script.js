const indicadorCarga = document.getElementById("indicador-carga");
const mensajeError = document.getElementById("mensaje-error");
const tablaUsuarios = document.getElementById("tabla-usuarios");
const cuerpoTabla = document.getElementById("cuerpo-tabla");

async function cargarUsuarios() {
  try {
    const respuesta = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!respuesta.ok) {
      throw new Error(`Error HTTP: ${respuesta.status}`);
    }

    const usuarios = await respuesta.json();
    cuerpoTabla.replaceChildren();

    usuarios.forEach((usuario) => {
      const fila = document.createElement("tr");

      const celdaId = document.createElement("td");
      celdaId.textContent = usuario.id;

      const celdaNombre = document.createElement("td");
      celdaNombre.textContent = usuario.name;

      const celdaUsername = document.createElement("td");
      celdaUsername.textContent = usuario.username;

      const celdaEmail = document.createElement("td");
      celdaEmail.textContent = usuario.email;

      const celdaCiudad = document.createElement("td");
      celdaCiudad.textContent = usuario.address.city;

      fila.append(celdaId, celdaNombre, celdaUsername, celdaEmail, celdaCiudad);
      cuerpoTabla.appendChild(fila);
    });

    tablaUsuarios.hidden = false;
  } catch (error) {
    mensajeError.textContent = `No se pudieron cargar los usuarios: ${error.message}`;
    mensajeError.hidden = false;
  } finally {
    indicadorCarga.style.display = "none";
  }
}

cargarUsuarios();
