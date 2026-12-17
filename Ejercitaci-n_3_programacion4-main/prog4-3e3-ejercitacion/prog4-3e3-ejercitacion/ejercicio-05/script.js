let centesimas = 0;
let timerId = null;

const display = document.getElementById("display");
const btnIniciar = document.getElementById("btn-iniciar");
const btnPausar = document.getElementById("btn-pausar");
const btnReiniciar = document.getElementById("btn-reiniciar");

function actualizarPantalla() {
  const minutos = Math.floor(centesimas / 6000);
  const segundos = Math.floor((centesimas % 6000) / 100);
  const ms = centesimas % 100;

  const minStr = String(minutos).padStart(2, "0");
  const segStr = String(segundos).padStart(2, "0");
  const msStr = String(ms).padStart(2, "0");

  display.textContent = `${minStr}:${segStr}:${msStr}`;
}

function iniciar() {
  if (timerId !== null) return;
  timerId = setInterval(() => {
    centesimas++;
    actualizarPantalla();
  }, 10);

  btnIniciar.disabled = true;
  btnPausar.disabled = false;
}

function pausar() {
  clearInterval(timerId);
  timerId = null;
  btnIniciar.disabled = false;
  btnPausar.disabled = true;
}

function reiniciar() {
  clearInterval(timerId);
  timerId = null;
  centesimas = 0;
  actualizarPantalla();
  btnIniciar.disabled = false;
  btnPausar.disabled = true;
}

btnIniciar.addEventListener("click", iniciar);
btnPausar.addEventListener("click", pausar);
btnReiniciar.addEventListener("click", reiniciar);
