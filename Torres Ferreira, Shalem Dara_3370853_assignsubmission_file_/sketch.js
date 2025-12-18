let personajesPaths = [
  'img/personaje1.png',
  'img/personaje2.png',
  'img/personaje3.png'
];
let personajesCerradosPaths = [
  'img/personaje1cerrarojos.png',
  'img/personaje2cerrarojos.png',
  'img/personaje3cerrarojos.png'  
];
let frutasEmoji = ['🍓','🍌','🫐'];

let imgsAbiertos = []; 
let imgsCerrados = []; 
let currentIndex = 0; 

// Variables para el control del parpadeo //
let estadoParpadeo = 'ABIERTO';
let tiempoUltimoParpadeo = 0;
const INTERVALO_PARPADEO = 4000; // Parpadea cada 4 segundos 
const DURACION_CERRADO = 120; 


let personaje = {
  x: 0,
  y: 0,
  size: 200,
  inicialSize: 200,
  saltoActivo: true,
  saltoInicio: 0,
  saltoDuracion: 2000 // 2 segundos
};

let fruta = {
  visible: false,
  x: 0,
  y: 0,
  emoji: '',
  shownCount: 0,     
  collectedCount: 0, 
  evadiendo: false,
  moviendoAChar: false,
  moveStart: 0,
  moveDur: 400
};

let growthPerClick = 60; 
let explotarThresholdFactor = 0.8; // porcentaje ancho para explotar
let canvas;

let sonidocomer

function preload() {
  for (let p of personajesPaths) {
    imgsAbiertos.push(loadImage(p));
  }
  for (let p of personajesCerradosPaths) {
    imgsCerrados.push(loadImage(p));
  }
  sonidocomer = loadSound('sonidos/comiendo.mp3');
}

function setup() {
  canvas = createCanvas(windowWidth, windowHeight);
  canvas.elt.oncontextmenu = () => false; 
  imageMode(CENTER);
  textAlign(CENTER, CENTER);
  textSize(80);
  noStroke();

  // inicializar personaje centrado
  personaje.x = width / 2;
  personaje.y = height / 2;
  personaje.inicialSize = (width < 768) ? 120 : 200;
  personaje.size = personaje.inicialSize;
  personaje.saltoInicio = millis();

  // calcular crecimiento por click para que en ~7 clicks explote//
  let target = width * explotarThresholdFactor;
  growthPerClick = Math.max(20, (target - personaje.inicialSize) / 7);

  // mostrar fruta después de 3s //
  setTimeout(() => {
    personaje.saltoActivo = false;
    mostrarFruta();
  }, personaje.saltoDuracion);
  
  window.addEventListener('resize', () => {
    resizeCanvas(window.innerWidth, window.innerHeight);
    personaje.x = width / 2;
    personaje.y = height / 2;
    // recalcular crecimiento si cambia el ancho significativamente//
    let targetW = width * explotarThresholdFactor;
    growthPerClick = Math.max(20, (targetW - personaje.inicialSize) / 7);
  });
  
  //Iniciar el ciclo de parpadeo //
  tiempoUltimoParpadeo = millis();
}

function draw() {
  clear(); 
  
  //  Lógica de parpadeo //
  manejarParpadeo(); 

  push();
  translate(personaje.x, personaje.y);

  // Selecciona la imagen correcta según el estado de parpadeo //
  let imgActual;
  if (estadoParpadeo === 'CERRADO') {
    imgActual = imgsCerrados[currentIndex];
  } else {
    imgActual = imgsAbiertos[currentIndex];
  }

  // Animación de salto si está activo // 
  if (personaje.saltoActivo) {
    let t = (millis() - personaje.saltoInicio) / 1000;
    let offset = sin(t * TWO_PI * 1.2) * 20; 
    image(imgActual, 0, offset, personaje.size, personaje.size); 
  } else {
    image(imgActual, 0, 0, personaje.size, personaje.size); 
  }
  pop();

  // Dibujar fruta si está visible//
  if (fruta.visible) {
    push();
    textSize((width < 768) ? 48 : 80);
    text(fruta.emoji, fruta.x, fruta.y);
    pop();

    // si la fruta está moviéndose hacia el personaje animar interpolación
    if (fruta.moviendoAChar) {
      let t = (millis() - fruta.moveStart) / fruta.moveDur;
      if (t >= 1) {
        fruta.moviendoAChar = false;
        fruta.visible = false;
        fruta.collectedCount++;
        personaje.size += growthPerClick;

        // comprobar explosión
        if (personaje.size >= width * explotarThresholdFactor) {
          explotarYSiguiente();
        } 
        else {
          // reiniciar salto y mostrar próxima fruta tras 1s
          personaje.saltoActivo = true;
          personaje.saltoInicio = millis();

          // El sonido se detiene  justo antes de mostrar la fruta.
          setTimeout(() => {
            if (sonidocomer && sonidocomer.isPlaying()) {
                sonidocomer.stop();
            }

           personaje.saltoActivo = false;
            mostrarFruta();
          }, personaje.saltoDuracion);
        }
      } 
      else {
        // interpolación
        fruta.x = lerp(fruta.startX, personaje.x, easeOutQuad(t));
        fruta.y = lerp(fruta.startY, personaje.y, easeOutQuad(t));
      }

    } else if (fruta.evadiendo) {
      // movimiento evasivo: cambiar posición cada cierto tiempo
      if (!fruta._nextMove || millis() > fruta._nextMove) {
        fruta.x = random(50, width - 50);
        fruta.y = random(50, height - 50);
        fruta._nextMove = millis() + 600; 
      }
    }
  }
}

// Función para manejar el parpadeo //
function manejarParpadeo() {
  let ahora = millis();
  
  if (estadoParpadeo === 'ABIERTO' && ahora - tiempoUltimoParpadeo > INTERVALO_PARPADEO) {
    // Es hora de parpadear (cerrar ojos)
    estadoParpadeo = 'CERRADO';
    tiempoUltimoParpadeo = ahora; 
    
    // Configurar un temporizador para volver a abrir
    setTimeout(() => {
      estadoParpadeo = 'ABIERTO';
      tiempoUltimoParpadeo = millis(); 
    }, DURACION_CERRADO);
    
  } else if (estadoParpadeo === 'CERRADO') {
  }
}

//  mostrar fruta en posición aleatoria
function mostrarFruta() {
  fruta.visible = true;
  fruta.emoji = frutasEmoji[currentIndex];
  fruta.x = random(50, width - 50);
  fruta.y = random(50, height - 50);
  fruta.shownCount++;

  // si ya fue mostrada >=3 veces, empieza a evadir
  fruta.evadiendo = (fruta.shownCount >= 3);
  fruta.moviendoAChar = false;
  fruta._nextMove = 0;
}

// detectar click / toque sobre fruta 
function mousePressed() {
  // si no hay fruta visible no hacer nada
  if (!fruta.visible) return;

  // comprobar si clic/tap está sobre la fruta (rango de 40-50px)
  let d = dist(mouseX, mouseY, fruta.x, fruta.y);
  if (d < ((width < 768) ? 40 : 60)) {
    // iniciar movimiento hacia personaje
    fruta.moviendoAChar = true;
    fruta.moveStart = millis();
    fruta.moveDur = 600;
    fruta.startX = fruta.x;
    fruta.startY = fruta.y;
    fruta.evadiendo = false;
     // El sonido de comer inicia y se repite mientras el personaje salta/explota.
    if (sonidocomer && !sonidocomer.isPlaying()) {
        sonidocomer.loop(); 
    }
  }  
  }

// Explosión y cambio de personaje
function explotarYSiguiente() {
 
  fruta.visible = false;
  fruta.evadiendo = false;
  
  let t0 = millis();
  let dur = 400;

  // escala y luego cambiar personaje//
  let interval = setInterval(() => {
    let t = (millis() - t0) / dur;
    if (t >= 1) {
      clearInterval(interval);
      
      // Cambiar personaje //
      currentIndex = (currentIndex + 1) % imgsAbiertos.length; 
      personaje.inicialSize = (width < 768) ? 120 : 200;
      personaje.size = personaje.inicialSize;
      personaje.saltoActivo = true;
      personaje.saltoInicio = millis();
      fruta.shownCount = 0;
      fruta.collectedCount = 0;
      // Mostrar fruta tras 3s //
      setTimeout(() => {
        // Detener el sonido de comer //
        if (sonidocomer && sonidocomer.isPlaying()) {
            sonidocomer.stop();
        }
      
        personaje.saltoActivo = false;
        mostrarFruta();
      }, personaje.saltoDuracion);
    } else {
      // Lógica de explosión //
      personaje.size = lerp(personaje.size, 0, 0.2); 
    }
  }, 16);
}

function easeOutQuad(t) {
  return t * (2 - t);
}

// Ajustar canvas cuando gira //
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  personaje.x = width / 2;
  personaje.y = height / 2;
}