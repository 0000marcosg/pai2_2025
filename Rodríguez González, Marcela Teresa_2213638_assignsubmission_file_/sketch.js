let start = false;
let targetX, targetY;
let found = false;
let maxD;
let datos = [];
let contenedor = null; 
let click;

// ---- FONDOS ----
let fondos = [];
let themeIndex = 0;

function preload() {
  fondos = [
    loadImage("fondos/login.jpg"),
    loadImage("fondos/fondo1.jpg"),
    loadImage("fondos/fondo2.jpg"),
    loadImage("fondos/fondo3.jpg"),
    loadImage("fondos/fondo4.jpg"),
    loadImage("fondos/fondo5.jpg"),
    loadImage("fondos/fondo6.jpg"),
    loadImage("fondos/fondo7.jpg"),
    loadImage("fondos/fondo8.jpg"),
    loadImage("fondos/fondo9.jpg"),
    loadImage("fondos/fondo10.jpg"),
    loadImage("fondos/fondo11.jpg"),
    loadImage("fondos/fondo12.jpg"),
    loadImage("fondos/fondo13.jpg"),
    loadImage("fondos/fondo14.jpg"),
    loadImage("fondos/fondo15.jpg"),
  ];

  datos = [
    loadImage("datos/dato1.jpg"),
    loadImage("datos/dato2.jpg"),
    loadImage("datos/dato3.jpg"),
    loadImage("datos/dato4.jpg"),
    loadImage("datos/dato5.jpg"),
    loadImage("datos/dato6.jpg"),
    loadImage("datos/dato7.jpg"),
    loadImage("datos/dato8.jpg"),
    loadImage("datos/dato9.jpg"),
    loadImage("datos/dato10.jpg"),
    loadImage("datos/dato11.jpg"),
    loadImage("datos/dato12.jpg"),
    loadImage("datos/dato13.jpg"),
    loadImage("datos/dato14.jpg"),
    loadImage("datos/dato15.jpg")
  ];

  // Cargar sonido
  click = loadSound("Sonidos/ClickSound.mp3");
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  noCursor();
  noLoop();

  maxD = dist(0, 0, width, height);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  maxD = dist(0, 0, width, height);
}

function mousePressed() {
  if (!start) {
    start = true;

    // Iniciar sonido cuando el usuario hace el primer clic
    userStartAudio(); // Activar contexto de audio
    
    if (click && click.isLoaded()) {
      click.loop();
      click.setVolume(0);
    }

    let inicio = document.getElementById("inicio");
    if (inicio) inicio.style.display = "none";

    targetX = random(width);
    targetY = random(height);
    loop();
  } else if (found) {
    found = false;
    contenedor = null; 
    targetX = random(width);
    targetY = random(height);
  }

  // cambiar fondo
  themeIndex++;
  if (themeIndex >= fondos.length) {
    themeIndex = fondos.length - 1;
  }
}

function draw() {
  // ---- Fondo ----
  imageMode(CORNER);
  if (fondos[themeIndex]) {
    image(fondos[themeIndex], 0, 0, width, height);
  } else {
    background(0);
  }

  if (!start) return;

  // distancia al objetivo
  let d = dist(mouseX, mouseY, targetX, targetY);
  let level = 1 - constrain(d / maxD, 0, 1);

  // ajustar volumen según cercanía
  if (click && click.isLoaded() && click.isPlaying()) {
    click.setVolume(level);
  }

  // rango para encontrar el objetivo
  let catchRadius = maxD * 0.03;

  if (!found && d < catchRadius) {
    found = true;
    // Elegir un dato aleatorio solo cuando se encuentra por primera vez
    let index = floor(random(datos.length));
    contenedor = datos[index];
  }

  // Mostrar dato si fue encontrado
  if (found && contenedor) {
    // Mostrar el dato elegido en su tamaño original sin redimensionar
    imageMode(CENTER);
    image(contenedor, width / 2, height / 2);
  } else {
    // Solo mostrar cursor y barra si no fue encontrado
    fill(255);
    noStroke();
    ellipse(mouseX, mouseY, 10);
    drawBar(level);
  }
}

// ---- BARRA ----
function drawBar(level) {
  let barWidthMax = width * 0.25;
  let barHeight = 8;
  let barX = width / 2 - barWidthMax / 2;
  let barY = height - 40;

  // borde
  stroke(255);
  noFill();
  rect(barX, barY, barWidthMax, barHeight);

  // relleno
  let currentWidth = barWidthMax * level;

  noStroke();
  fill(0, 200, 0);
  rect(barX, barY, currentWidth, barHeight);
}