const form = document.getElementById("form-registro");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirm-password");

const errorEmail = document.getElementById("error-email");
const errorPassword = document.getElementById("error-password");
const errorConfirm = document.getElementById("error-confirm");
const mensajeExito = document.getElementById("mensaje-exito");

const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const emailValido = regexEmail.test(emailInput.value.trim());
  const passValida = passwordInput.value.length >= 8;
  const passCoincide = confirmInput.value === passwordInput.value && confirmInput.value !== "";

  errorEmail.classList.toggle("visible", !emailValido);
  errorPassword.classList.toggle("visible", !passValida);
  errorConfirm.classList.toggle("visible", !passCoincide);

  if (emailValido && passValida && passCoincide) {
    mensajeExito.classList.add("visible");
    form.reset();
  } else {
    mensajeExito.classList.remove("visible");
  }
});
