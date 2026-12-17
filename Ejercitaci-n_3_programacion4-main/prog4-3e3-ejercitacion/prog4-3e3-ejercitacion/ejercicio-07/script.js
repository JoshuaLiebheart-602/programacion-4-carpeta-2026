const formLogin = document.getElementById("form-login");
const usuarioInput = document.getElementById("usuario");
const claveInput = document.getElementById("clave");
const estadoLogin = document.getElementById("estado-login");

function autenticarUsuario(usuario, contrasena) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (usuario === "admin" && contrasena === "1234") {
        resolve({ usuario, rol: "Administrador", mensaje: "Bienvenido al sistema, admin." });
      } else {
        reject(new Error("Credenciales incorrectas. Verificá usuario y contraseña."));
      }
    }, 2000);
  });
}

formLogin.addEventListener("submit", async (e) => {
  e.preventDefault();
  estadoLogin.className = "mensaje cargando";
  estadoLogin.textContent = "Verificando credenciales...";

  try {
    const resultado = await autenticarUsuario(usuarioInput.value.trim(), claveInput.value);
    estadoLogin.className = "mensaje exito";
    estadoLogin.textContent = `${resultado.mensaje} (Rol: ${resultado.rol})`;
  } catch (error) {
    estadoLogin.className = "mensaje error";
    estadoLogin.textContent = error.message;
  }
});
