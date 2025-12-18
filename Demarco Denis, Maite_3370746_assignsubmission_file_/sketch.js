// sketch.js - EsquiPAI con carriles dinámicos + múltiples imágenes de obstáculos + sonidos

let jugadorImg; // imagen del personaje


let estado = 'menu'; // 'menu', 'jugando', 'gameover'

// parámetros de carriles dinámicos
let baseCarriles = 3;
let cantidadCarriles = baseCarriles;
let maxCarriles = 6;
let carriles = [];
let anchoCarril;

// jugador con emoji
let jugador = {
  carril: 1,
  tamaño: 64,
  offsetY: 6,
  xActual: 0,
  xObjetivo: 0,
  velocidadLerp: 0.22,
 
};

let obstaculos = [];
let timerObstaculo = 0;
let intervaloBase = 90;
let puntaje = 0;
let mejorPuntaje = 0;

// colores
const COLORES = {
  rosa: '#F27EDF',
  verde: '#2EA629',
  amarillo: '#F2E530',
  naranja: '#F29F05',
  rojo: '#F23005',
  azul: '#0F468C'
};

const umbralPorCarril = 18;

// Recursos
let obstacleImages = []; // array de imágenes
let sChoque, sMovimiento;
let sonidoActivado = false;

function preload() {
  // cargar las 4 imágenes desde carpeta "imagenes"
  for (let i = 1; i <= 9; i++) {
    obstacleImages.push(loadImage('imagenes/objeto' + i + '.png'));
  }
  
jugadorImg = loadImage('imagenes/personaje.png'); // imagen del persoanje

  // sonidos desde carpeta "sonidos"
  sChoque = loadSound('sonidos/boom1.mp3');
  sMovimiento = loadSound('sonidos/swish1.mp3');
}

function setup() {
  const juegoDiv = document.getElementById('juego');
  const w = juegoDiv.clientWidth;
  const h = juegoDiv.clientHeight;
  let cnv = createCanvas(w, h);
  cnv.parent('juego');

  cantidadCarriles = baseCarriles;
  calcularCarriles();

  jugador.xActual = carriles[jugador.carril];
  jugador.xObjetivo = jugador.xActual;

  noStroke();
  frameRate(60);
  textFont('Arial, "Apple Color Emoji", "Noto Color Emoji", "Segoe UI Emoji"');



  actualizarTextoPuntaje();
}

function windowResized() {
  const juegoDiv = document.getElementById('juego');
  const w = juegoDiv.clientWidth;
  const h = juegoDiv.clientHeight;
  resizeCanvas(w, h);
  calcularCarriles();
  jugador.carril = constrain(jugador.carril, 0, cantidadCarriles - 1);
  jugador.xActual = carriles[jugador.carril];
  jugador.xObjetivo = jugador.xActual;
}

function calcularCarriles() {
  carriles = [];
  anchoCarril = width / cantidadCarriles;
  for (let i = 0; i < cantidadCarriles; i++) {
    carriles.push(i * anchoCarril + anchoCarril / 2);
  }
  jugador.xObjetivo = carriles[jugador.carril];
}

function draw() {
  clear();
  if (estado === 'menu') {
    dibujarFondo();
    actualizarAnimacionJugador();
    dibujarJugador();

    dibujarHUD();
  } else if (estado === 'jugando') {
    pasoJuego();
  } else if (estado === 'gameover') {
    dibujarFondo();
    dibujarObstaculos();
    actualizarAnimacionJugador();
    dibujarJugador();

    dibujarHUD();
  
  }
}

function dibujarJugador() {
  push();
  imageMode(CENTER);
  image(
    jugadorImg,
    jugador.xActual,
    height - jugador.tamaño / 2 - jugador.offsetY,
    jugador.tamaño,
    jugador.tamaño
  );
  pop();
}


function dibujarFondo() {
  background(0, 0);
  push();
  strokeWeight(2);
  stroke(15, 70, 140, 40);
  for (let i = 1; i < cantidadCarriles; i++) {
    line(i * anchoCarril, 0, i * anchoCarril, height);
  }
  pop();
}

function actualizarAnimacionJugador() {
  jugador.xActual = lerp(jugador.xActual, jugador.xObjetivo, jugador.velocidadLerp);
}



function dibujarObstaculos() {
  for (let ob of obstaculos) {
    const x = carriles[ob.carril] - ob.tamaño / 2;
    if (ob.img) {
      image(ob.img, x, ob.y, ob.tamaño, ob.tamaño);
    } else {
      rect(x, ob.y, ob.tamaño, ob.tamaño, 8);
    }
    
  }
}

function pasoJuego() {
  dibujarFondo();
  actualizarDificultad();
  timerObstaculo++;

  const diffMult = constrain(1 + puntaje / 30, 1, 5);
  let intervalo = max(14, floor(intervaloBase - puntaje / 6));
  if (timerObstaculo >= intervalo) {
    generarObstaculo(diffMult);
    timerObstaculo = 0;
  }

  for (let i = obstaculos.length - 1; i >= 0; i--) {
    let ob = obstaculos[i];
    ob.y += ob.velocidad * diffMult;
    if (ob.y > height + ob.tamaño) {
      obstaculos.splice(i, 1);
      puntaje++; actualizarTextoPuntaje();
    } else if (colisionJugador(ob)) {
      terminarJuego();
    }
  }

  dibujarObstaculos();
  actualizarAnimacionJugador();
  dibujarJugador();


  ;
  dibujarHUD();
}

function generarObstaculo(diffMult = 1) {
  const tipo = floor(random(0, 4));
  const carril = floor(random(0, cantidadCarriles));
  const tamaño = 40;
  const velocidadBase = random(2.6, 4.6);

  let color = COLORES.rojo;
  let label = '';
  if (tipo === 0) { color = COLORES.naranja; label = 'OFERTA'; }
  else if (tipo === 1) { color = COLORES.amarillo; label = 'NUEVO'; }
  else if (tipo === 2) { color = COLORES.verde; label = 'ECO'; }
  else if (tipo === 3) { color = COLORES.azul; label = 'TOP'; }

  const img = random(obstacleImages);

  obstaculos.push({
    carril,
    tamaño,
    y: -tamaño - random(10,60),
    velocidad: velocidadBase,
    color,
    label,
    img
  });
}

function colisionJugador(ob) {
  const px = jugador.xActual;
  const py = height - jugador.tamaño / 2 - jugador.offsetY;
  const obx = carriles[ob.carril];
  const oby = ob.y + ob.tamaño / 2;
  const distX = abs(px - obx);
  const distY = abs(py - oby);
  const medio = (jugador.tamaño + ob.tamaño) / 2 * 0.78;
  return distX < medio && distY < medio;
}

function keyPressed() {
  activarAudioUsuario();
  if (keyCode === LEFT_ARROW || key === 'a' || key === 'A') {
    moverIzquierda();
    reproducirMovimiento();
  } else if (keyCode === RIGHT_ARROW || key === 'd' || key === 'D') {
    moverDerecha();
    reproducirMovimiento();
  } else if (keyCode === 32) { // ESPACIO
    if (estado === 'menu') iniciarJuego();
    else if (estado === 'gameover') reiniciarJuego();
  }
}



function moverIzquierda() {
  jugador.carril = constrain(jugador.carril - 1, 0, cantidadCarriles - 1);
  jugador.xObjetivo = carriles[jugador.carril];
}

function moverDerecha() {
  jugador.carril = constrain(jugador.carril + 1, 0, cantidadCarriles - 1);
  jugador.xObjetivo = carriles[jugador.carril];
}

function actualizarDificultad() {
  const carrilesDeseados = min(maxCarriles, baseCarriles + floor(puntaje / umbralPorCarril));
  if (carrilesDeseados !== cantidadCarriles) {
    cantidadCarriles = carrilesDeseados;
    jugador.carril = constrain(jugador.carril, 0, cantidadCarriles - 1);
    calcularCarriles();
  }
}
function iniciarJuego() {
  if (estado === 'jugando') return;
  estado = 'jugando';
  obstaculos = [];
  timerObstaculo = 0;
  puntaje = 0;
  cantidadCarriles = baseCarriles;
  calcularCarriles();
  jugador.carril = floor(cantidadCarriles / 2);
  jugador.xActual = carriles[jugador.carril];
  jugador.xObjetivo = jugador.xActual;

  activarAudioUsuario();
  actualizarTextoPuntaje();
}

function reiniciarJuego() {
  obstaculos = [];
  timerObstaculo = 0;
  puntaje = 0;
  cantidadCarriles = baseCarriles;
  calcularCarriles();
  jugador.carril = floor(cantidadCarriles / 2);
  jugador.xActual = carriles[jugador.carril];
  jugador.xObjetivo = jugador.xActual;
  estado = 'jugando';

  actualizarTextoPuntaje();
}

function terminarJuego() {
  estado = 'gameover';
  if (puntaje > mejorPuntaje) {
    mejorPuntaje = puntaje;
  }
reproducirChoque();
}

function actualizarTextoPuntaje() {
  const el = document.getElementById('puntaje');
  if (el) {
    el.textContent = 'Puntaje: ' + puntaje +
      (mejorPuntaje ? '   Mejor: ' + mejorPuntaje : '');
  }
}

function dibujarHUD() {
  push();
  fill(255);
  textAlign(LEFT, TOP);
  textSize(16);
  text('Puntaje: ' + puntaje, 10, 10);
  pop();
}



function activarAudioUsuario() {
  if (!sonidoActivado) {
    userStartAudio().then(() => { sonidoActivado = true; }).catch(() => {});
  }
}

function reproducirMovimiento() {
  if (sonidoActivado && sMovimiento && sMovimiento.isLoaded()) {
    sMovimiento.play();
  }
}

function reproducirChoque() {
  if (sonidoActivado && sChoque && sChoque.isLoaded()) {
    sChoque.play();
  }
}
