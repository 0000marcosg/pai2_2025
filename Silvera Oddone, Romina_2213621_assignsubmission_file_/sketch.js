let secuencia = [];
let jugador = [];
let colores = ["verde", "rojo", "azul", "amarillo"];
let sonidos = {};
let turnoJugador = false;
let indexJugador = 0;
let nivel = 0;
let tiempoLimite;
let tiempoMax = 6000; 
let botonPlay;

function preload() {
  sonidos["verde"] = loadSound("sonidos/verde.mp3");
  sonidos["rojo"] = loadSound("sonidos/rojo.mp3");
  sonidos["azul"] = loadSound("sonidos/azul.mp3");
  sonidos["amarillo"] = loadSound("sonidos/amarillo.mp3");
  sonidos["error"] = loadSound("sonidos/error.mp3");
}

function setup() {
  createCanvas(1, 1); 
  noCanvas();

  botonPlay = select("#playBtn");
  botonPlay.mousePressed(() => {
    botonPlay.addClass("oculto");
    iniciarJuego();
  });

  colores.forEach(color => {
    select(`#${color}`).mousePressed(() => {
      if (turnoJugador) {
        jugador.push(color);
        reproducirColor(color);
        verificar();
      }
    });
  });
}

function iniciarJuego() {
  secuencia = [];
  jugador = [];
  nivel = 0;
  randomSeed(millis());
  nuevaRonda();
}

function nuevaRonda() {
  turnoJugador = false;
  jugador = [];
  nivel++;
  const nuevoColor = random(colores);
  secuencia.push(nuevoColor);
  mostrarSecuencia(0);
}

function mostrarSecuencia(i) {
  if (i < secuencia.length) {
    const color = secuencia[i];
    const div = select(`#${color}`);
    reproducirColor(color);
    div.addClass("activo");
    setTimeout(() => {
      div.removeClass("activo");
      setTimeout(() => mostrarSecuencia(i + 1), 400);
    }, 600);
  } else {
    turnoJugador = true;
    indexJugador = 0;
    iniciarTimer();
  }
}

function reproducirColor(color) {
  sonidos[color].play();
}

function verificar() {
  clearTimeout(tiempoLimite);

  const ultimo = jugador[jugador.length - 1];
  if (ultimo !== secuencia[jugador.length - 1]) {
    perder();
    return;
  }

  if (jugador.length === secuencia.length) {
    turnoJugador = false;
    setTimeout(() => nuevaRonda(), 1000);
  } else {
    iniciarTimer();
  }
}

function iniciarTimer() {
  clearTimeout(tiempoLimite);
  tiempoLimite = setTimeout(() => {
    perder();
  }, tiempoMax);
}

function perder() {
  sonidos["error"].play();
  turnoJugador = false;
  alert(`❌ ¡Fallaste! Llegaste al nivel ${nivel}`);
  botonPlay.removeClass("oculto"); 
}
