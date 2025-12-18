let estadoTexto;
let contadorTexto;
let equilibrio = 0;
let canvas
let sonidoFondo

// control del salto
let saltoVelocidad = 13; // cuánto sube
let alturaSaltoFactor = 0.30; // hasta qué parte de la pantalla puede subir 

// imágenes
let imgSurfista;
let imgSurfistaCae;
let imgSplash;
let imgOla;
let imgPez;
let imgPelota;
let imgTiburon;
let imgOlaOscura;
let imgFondo;

// escala de los obstáculos 
const escalaPelota = 0.14;  
const escalaPez = 0.04;
const escalaTiburon = 0.05;

// control de inicio
let juegoIniciado = false;
let jugadorPierde = false;

// animación de caída
let tiempoCaidaInicio = 0;
const duracionSurfistaCae = 1000;  // tiempo que se muestra la imagen de surfista cayendo
const duracionSplash = 1000;       // tiempo que se muestra la imagen de splash

// surfista
let surfista = {
  x: 200,
  y: 400,
  r: 90,        
  ancho: 230,   
  alto: 300,    
  cayendo: false,
  saltando: false
};

// constantes  
let obstaculos = [];
const velocidadobjetos = 6;
const radioobstaculos = 40;
const aparecenenx = 1400;
let tiempoUltimoObstaculo = 0;
const tiempoobstaculos = 1800;
let offsetOla = 0;
let velocidadOla = 0.7;

function preload() {
  imgSurfista = loadImage("img/surfista.png");
  imgSurfistaCae = loadImage("img/surfistacae.png");
  imgSplash = loadImage("img/splash.png");

  imgOla = loadImage("img/olas.png");
  imgOlaOscura = loadImage("img/olas.png");
  imgFondo = loadImage("img/fondoAgua.jpg");

  imgPez = loadImage("img/pez.png");
  imgPelota = loadImage("img/pelota.png");
  imgTiburon = loadImage("img/tiburon.png");

  sonidoFondo = loadSound("sonidos/playa.mp3");
}

function setup() {
  let medidas = calcularMedidasCanvas();
  canvas = createCanvas(medidas.ancho, medidas.alto);
  canvas.parent("olas");

  estadoTexto = select("#estado");
  contadorTexto = select("#contador");

  // pantalla de inicio y botón
  const pantallaInicio = document.getElementById('pantallaInicio');
  const btnPelota = document.getElementById('btnPelota');

  // apretar comenzar: oculta pantalla y arranca el juego
btnPelota.addEventListener("click", () => {
  // activa animación 
btnPelota.classList.add("pelota-animar");
  // al terminar la animación: ocultar pantalla y comenzar el juego
  btnPelota.addEventListener("animationend", () => {

    pantallaInicio.style.display = "none";
    juegoIniciado = true;
   
   
if (!sonidoFondo.isPlaying()) {
  sonidoFondo.loop();
  sonidoFondo.setVolume(0.4);
}
   reiniciarJuego();
  }, { once: true });
});

  juegoIniciado = false;
  reiniciarJuego(); // para colocar al surfista en su posición inicial
}

function calcularMedidasCanvas() {
  let ancho = Math.min(windowWidth * 0.9, 1000);
  let alto = windowHeight * 0.65;

  return { ancho, alto };
}

// obstáculos y fondo
function draw() {
  background(37, 91, 230);

  image(imgFondo, 0, 0, width, height);

  offsetOla += velocidadOla;
  let olaAncho = width * 1.2;
  let olaAlto = height * 1.1;
  let olaY = height * -0.05;

  tint(0, 100, 255);
  image(imgOlaOscura, -offsetOla + 1200, olaY, olaAncho, olaAlto);
  noTint();
  image(imgOla, -offsetOla + 800, olaY, olaAncho, olaAlto);
  tint(0, 100, 255);
  image(imgOlaOscura, -offsetOla + 400, olaY, olaAncho, olaAlto);
  noTint();
  image(imgOla, -offsetOla, olaY, olaAncho, olaAlto);
  tint(0, 100, 255);
  image(imgOlaOscura, -offsetOla - 400, olaY, olaAncho, olaAlto);
  noTint();

  // cuando no comienza el juego
  if (!juegoIniciado) {
    // surfista quieto en la pantalla de inicio
    image(
      imgSurfista,
      surfista.x - surfista.ancho / 2,
      surfista.y - surfista.alto / 2,
      surfista.ancho,
      surfista.alto
    );

    contadorTexto.html("Tiempo en equilibrio: 0");
    return; // no se ejecuta el resto
  }

  if (!jugadorPierde) {
    offsetOla += velocidadOla;
    if (offsetOla > width) offsetOla = 0;
    manejarMovimientoSurfista();
  }

  // dibujo del surfista 
  dibujarSurfista();

  manejarObstaculos();
  revisarColisiones();
  manejarEstadoJuego();
}

// dibuja el surfista con la imagen correspondiente 
function dibujarSurfista() {
  let imgActual = imgSurfista;

  if (surfista.cayendo) {
    let t = millis() - tiempoCaidaInicio;

    if (t < duracionSurfistaCae) {
      // primera parte de la animación: surfista cayendo
      imgActual = imgSurfistaCae;
    } else if (t < duracionSurfistaCae + duracionSplash) {
      // segunda parte de la animación: splash
      imgActual = imgSplash;
    } else {
      // terminó la animación: se reinicia el juego
      surfista.cayendo = false;
      jugadorPierde = false;
      reiniciarJuego();
      return;
    }
  }

  image(
    imgActual,
    surfista.x - surfista.ancho / 2,
    surfista.y - surfista.alto / 2,
    surfista.ancho,
    surfista.alto
  );
}

// movimientos obstaculos y surfista 
function manejarMovimientoSurfista() {

  if (!surfista.cayendo && !surfista.saltando) {
    surfista.x = constrain(mouseX, surfista.r, width - surfista.r);
  }

  if (surfista.saltando) {
    surfista.y -= saltoVelocidad;

    // límite máximo de altura del salto
    let alturaMaxima = height * alturaSaltoFactor;
    if (surfista.y < alturaMaxima) {
      surfista.saltando = false;
    }

  } else if (!surfista.cayendo) {
    surfista.y = lerp(surfista.y, height * 0.63, 0.08);
  }
}

function mousePressed() {
  if (!surfista.cayendo) {
    surfista.saltando = true;
  }
}

function manejarObstaculos() {
  if (millis() > tiempoUltimoObstaculo + tiempoobstaculos) {
    agregarObstaculo();
    tiempoUltimoObstaculo = millis();
  }

  for (let i = obstaculos.length - 1; i >= 0; i--) {
    let o = obstaculos[i];
    o.x -= velocidadobjetos;

    // dibujar cada obstáculo con su proporción real
    if (o.tipo === "pelota") {
      let w = imgPelota.width * escalaPelota;
      let h = imgPelota.height * escalaPelota;
      image(imgPelota, o.x - w / 2, o.y - h / 2, w, h);

    } else if (o.tipo === "pez") {
      let w = imgPez.width * escalaPez;
      let h = imgPez.height * escalaPez;
      image(imgPez, o.x - w / 2, o.y - h / 2, w, h);

    } else if (o.tipo === "tiburon") {
      let w = imgTiburon.width * escalaTiburon;
      let h = imgTiburon.height * escalaTiburon;
      image(imgTiburon, o.x - w / 2, o.y - h / 2, w, h);
    }

    if (o.x < -o.r) {
      obstaculos.splice(i, 1);
    }
  }
}

function revisarColisiones() {
  if (surfista.cayendo) return;

  for (let o of obstaculos) {
    if (dist(surfista.x, surfista.y, o.x, o.y) < surfista.r + o.r - 15) {
      // cuando el surfista toca un obstáculo
      surfista.cayendo = true;
      jugadorPierde = true;
      tiempoCaidaInicio = millis();  // comienza la animación de caída
      estadoTexto.html("¡Caíste!");
    }
  }
}

// aparición de los obstáculos
function agregarObstaculo() {
  // espacio donde pueden aparecer los obstáculos 
  let minY = height * 0.70;  
  let maxY = height * 0.85;
  let tipo = random(["pelota", "pez", "tiburon"]);

  obstaculos.push({
    x: aparecenenx,
    y: random(minY, maxY),
    r: radioobstaculos,
    tipo: tipo
  });
}

// reinicio
const posicioninicialx = 200;
const posicioninicialy = 250;

function reiniciarJuego() {
  surfista.x = posicioninicialx;
  surfista.y = posicioninicialy;
  surfista.cayendo = false;
  surfista.saltando = false;
  jugadorPierde = false;

  equilibrio = 0;
  obstaculos = [];

  estadoTexto.html("Cargando...");
}

// textos indicativos
function manejarEstadoJuego() {
  if (surfista.cayendo) {
    estadoTexto.html("¡Caíste! Reiniciando...");
  } else {
    estadoTexto.html("Manteniendo el equilibrio");
    equilibrio++;
  }

  contadorTexto.html("Tiempo en equilibrio: " + equilibrio);
}
