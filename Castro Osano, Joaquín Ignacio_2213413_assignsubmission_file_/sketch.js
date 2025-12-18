
const NUM_GATOS = 6; 


let sonidos = []; 
let sonidoPerdedor; // Variable para el sonido de derrota

let secuencia = [];
let pasoActual = 0;
let jugando = false;
let ronda = 0;

// Elementos del DOM
let startButton;
let restartButton;
let modalGameOver;

function preload() {
  
  for (let i = 1; i <= NUM_GATOS; i++) {
    
    sonidos[i] = loadSound(`sonidos/meow${i}.mp3`, soundLoaded, soundError);
  }
  
  // sonido de derrota
  sonidoPerdedor = loadSound(`sonidos/meow perdedor.mp3`, soundLoaded, soundError);
}

function soundLoaded() {
    console.log("Un audio cargado correctamente.");
}

function soundError(err) {
    console.error("Error al cargar un sonido:", err);
}

function setup() {
  noCanvas(); 
  
  // Asignar elementos DOM
  startButton = select("#startButton");
  restartButton = select("#restartButton");
  modalGameOver = select("#modalGameOver");

  // Evento para el botón de inicio
  startButton.mousePressed(() => {
    if (!jugando) { 
        startButton.style('display', 'none'); 
        iniciarJuego();
    }
  });
  
  // Evento para el botón de otra vez
  restartButton.mousePressed(() => {
    modalGameOver.removeClass('modal-visible');
    iniciarJuego(); 
  });

  
  for (let i = 1; i <= NUM_GATOS; i++) { 
    select("#" + numeroAGato(i)).mousePressed(() => presionarGato(i));
  }
}

function iniciarJuego() {
  secuencia = [];
  pasoActual = 0;
  ronda = 0;
  jugando = true; 

  select("#indicacion").html("¡Segui los michis!");
  select("#ronda").html("Ronda: " + ronda + " 🐾");
  
  nuevaRonda();
}

function nuevaRonda() {
  ronda++;
  select("#ronda").html("Ronda: " + ronda + " 🐾");

  
  let nuevoPaso = int(random(1, NUM_GATOS + 1)); 
  secuencia.push(nuevoPaso);

  reproducirSecuencia();
}

function reproducirSecuencia() {
  let i = 0;
  select("#indicacion").html("¡Presta atención!");

  let intervalo = setInterval(() => {
    let paso = secuencia[i]; 
    let gatoElemento = select("#" + numeroAGato(paso));
    
    flashGato(gatoElemento, paso);

    i++;

    if (i >= secuencia.length) {
      clearInterval(intervalo);
      setTimeout(() => {
        select("#indicacion").html("¡Ahora vos!");
      }, 500); 
    }
  }, 800);
}

function flashGato(gatoElemento, numGato) {
    gatoElemento.addClass("meow-activo");
    
    // Reproduce el sonido específico (1 al 6)
    if (sonidos[numGato] && sonidos[numGato].isLoaded()) {
        sonidos[numGato].stop();
        sonidos[numGato].play();
    }

    setTimeout(() => gatoElemento.removeClass("meow-activo"), 300);
}

function presionarGato(num) {
  if (!jugando) return; 

  let gatoElemento = select("#" + numeroAGato(num));
  
  flashGato(gatoElemento, num);

  if (num === secuencia[pasoActual]) {
    
    pasoActual++;

    if (pasoActual === secuencia.length) {
      pasoActual = 0;
      select("#indicacion").html("¡Bien hecho! Nueva ronda...");
      setTimeout(() => nuevaRonda(), 1200);
    }
  } else {
    // Si se equivoca
    finDelJuego();
  }
}

function finDelJuego() {
    select("#indicacion").html("¡Fin del juego!");
    jugando = false;
    
    // Reproducir sonido perdedor
    if (sonidoPerdedor && sonidoPerdedor.isLoaded()) {
        sonidoPerdedor.stop();
        sonidoPerdedor.play();
    }
    
    modalGameOver.addClass('modal-visible');
    startButton.style('display', 'block'); 
}


function numeroAGato(n) {
  switch (n) {
    case 1: return "uno";
    case 2: return "dos";
    case 3: return "tres";
    case 4: return "cuatro";
    case 5: return "cinco";
    case 6: return "seis"; 
    default: return "";
  }
}