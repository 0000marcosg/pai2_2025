let contador = 0;
let objetivo = 0;
let intervalo;
let esconderContador;
let sonidoComienzo;
let sonidoVictoria;
let sonidoDerrota;

const contadorDisplay = document.getElementById("contador");
const objetivoDisplay = document.getElementById("objetivo");
const mensajeOculto = document.getElementById("hidden");
const puntajeDisplay = document.getElementById("puntaje");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");

function preload() {
  sonidoComienzo = loadSound('sonidos/comienzo.mp3');
  sonidoVictoria = loadSound('sonidos/victoria.mp3');
  sonidoDerrota = loadSound('sonidos/derrota.mp3');
}

function setup() {
  startBtn.addEventListener("click", comenzarJuego);
  stopBtn.addEventListener("click", pararJuego); 
}

function comenzarJuego() {
  contador = 0;
  objetivo = floor(random(160, 700)); 
  esconderContador = floor(random(40, 150)); 
  contadorDisplay.classList.add("flame-anim");

  objetivoDisplay.textContent = objetivo; 
  contadorDisplay.textContent = "000";
  mensajeOculto.textContent = "";
  puntajeDisplay.textContent = "";
  startBtn.disabled = true;
  stopBtn.disabled = false;



  intervalo = setInterval(contarNumeros, 15); 

  sonidoComienzo.play();

}

function contarNumeros() {
  contador++;

  if (contadorDisplay.textContent !== "???") {
    contadorDisplay.textContent = contador;
  }

  if (contador === esconderContador) {
    contadorDisplay.classList.add("oculto");
  }

  if (contador > 1001) {
    clearInterval(intervalo);
    pararJuego(); 
  }
}

function pararJuego() {
  clearInterval(intervalo);
  startBtn.disabled = false;
  stopBtn.disabled = true;

  const diferencia = abs(contador - objetivo); 
  let puntaje = max(0, 1000 - diferencia * 5);  

  contadorDisplay.textContent = contador; 
  mensajeOculto.textContent = "";
  puntajeDisplay.textContent = `Tu puntaje: ${puntaje} (diferencia: ${diferencia})`; 
  contadorDisplay.classList.remove("oculto");
  contadorDisplay.classList.remove("gano");
  contadorDisplay.classList.remove("perdio");

  
  if (diferencia < 30) {
    contadorDisplay.classList.add("gano");
    sonidoVictoria.play();
  }
  
  else {
    contadorDisplay.classList.add("perdio");
    sonidoDerrota.play();
  }
}

if (diferencia < 31) {
  sonidoVictoria.play(); 
} else {
  sonidoDerrota.play(); 
}
