// --- GRILLA ---
let grid = []; // matriz de celdas
let gridCols = 40; // columnas
let gridRows = 16; // filas
let cellSize = 30; // tamaño de celda

// --- COLORES ---
let colores = [ // paleta disponible
  [0,0,0], [255,255,255], [255,0,0],
  [0,255,0], [0,0,255], [255,255,0],
  [255,0,255], [0,255,255]
];
let colorActual = [0,0,0]; // color seleccionado
let mostrarPaleta = false; // mostrar u ocultar

// --- CONSIGNAS ---
let consignas = [ // instrucciones a dibujar
  "Dibuja un sol gritando",
  "Dibuja una casa de terror",
  "Dibuja un gato sentado",
  "Dibuja a un profesor durmiendo",
  "Dibuja a tu mejor amigo bailando plena",
  "Dibuja tu objeto favorito pero del color contrario",
  "Dibuja un flogger comiendo papa",
  "Dibuja tu canción favorita con colores abstractos"
];
let consignaActual = 0; // índice actual
let consignaEl; // referencia al DOM

// --- SETUP ---
function setup() { // inicialización
  createCanvas(windowWidth, windowHeight); // crear lienzo
  textSize(24); // tamaño de texto
  textAlign(CENTER); // centrado
  inicializarGrid(); // llenar grilla de blanco

  consignaEl = document.getElementById('consignaText'); // DOM consigna
  mostrarConsignaAnimada(); // animar consigna inicial
}

// --- INICIALIZAR GRILLA ---
function inicializarGrid() { // reset de grilla
  grid = Array.from({ length: gridRows }, () =>
    Array.from({ length: gridCols }, () => [255,255,255])
  );
}

// --- DIBUJAR ---
function draw() { // render
  background(220); // fondo gris
  dibujarGrid(); // mostrar celdas
  dibujarControles(); // botones
  if (mostrarPaleta) dibujarPaleta(); // mostrar colores
}

// --- DIBUJAR GRILLA ---
function dibujarGrid() { // pintar cada celda
  let startX = width / 2 - (gridCols * cellSize) / 2;
  let startY = 80;

  for (let y = 0; y < gridRows; y++) {
    for (let x = 0; x < gridCols; x++) {
      fill(grid[y][x]);
      rect(startX + x * cellSize, startY + y * cellSize, cellSize, cellSize);
    }
  }
}

// --- BOTONES ---
function dibujarControles() { // interfaz
  let y = height - 60;
  let baseSize = 50;
  let hoverSize = 60;  
  let centroX = width / 2;

  let botones = [
    { x: centroX - 190, accion: "reset" }, 
    { x: centroX - 60,  accion: "goma" },
    { x: centroX + 70,  accion: "selector" },
    { x: centroX + 190, accion: "siguiente" }
  ];

  for (let b of botones) {
    let s = mouseDentro(b.x, y, baseSize) ? hoverSize : baseSize; // efecto hover
    let offset = (s - baseSize) / 2;

    fill(255); 
    rect(b.x - offset, y - offset, s, s, 8); // fondo botón

    push();
    translate(b.x - offset + s/2, y - offset + s/2); // centro dibujo

    if (b.accion === "reset") { // cruz
      stroke(0); strokeWeight(4);
      line(-12, -12, 12, 12);
      line(-12, 12, 12, -12);
    }

    if (b.accion === "goma") { // borrador
      push();
      rotate(-0.5);
      fill(240); stroke(0); strokeWeight(1.5);
      rect(-18, -10, 36, 20, 4);
      pop();
    }

    if (b.accion === "selector") { // color actual
      noStroke();
      fill(colorActual);
      circle(0,0,20);
      stroke(0); noFill();
      circle(0,0,22);
    }

    if (b.accion === "siguiente") { // flecha
      stroke(0); strokeWeight(2);
      line(-12, 0, 12, 0);
      line(6, -6, 12, 0);
      line(6, 6, 12, 0);
    }

    pop();
  }
}

// --- DETECTAR MOUSE DENTRO ---
function mouseDentro(x, y, size) { // colisión
  return mouseX > x && mouseX < x + size &&
         mouseY > y && mouseY < y + size;
}

// --- PALETA ---
function dibujarPaleta() { // colores
  let base = 40;
  let grande = 48;
  let espacio = 45;
  let y = height - 130;
  let x = width / 2 - (colores.length * espacio) / 2;

  for (let i = 0; i < colores.length; i++) {
    let hover = mouseX > x + espacio * i &&
                mouseX < x + espacio * i + base &&
                mouseY > y && mouseY < y + base;

    let tam = hover ? grande : base;
    let offset = (tam - base) / 2;

    fill(colores[i]);
    rect(x + espacio * i - offset, y - offset, tam, tam, 6);
  }
}

// --- MOUSE PRESSED ---
function mousePressed() { // input
  let startX = width / 2 - (gridCols * cellSize) / 2;
  let startY = 80;

  for (let y = 0; y < gridRows; y++) {
    for (let x = 0; x < gridCols; x++) {
      if (
        mouseX > startX + x * cellSize &&
        mouseX < startX + x * cellSize + cellSize &&
        mouseY > startY + y * cellSize &&
        mouseY < startY + y * cellSize + cellSize
      ) {
        grid[y][x] = colorActual; // pintar celda
      }
    }
  }

  let controlY = height - 60;
  let size = 50;
  let centroX = width / 2;

  if (mouseDentro(centroX - 190, controlY, size)) inicializarGrid(); // reset
  if (mouseDentro(centroX - 60, controlY, size)) colorActual = [255,255,255]; // borrar
  if (mouseDentro(centroX + 70, controlY, size)) mostrarPaleta = !mostrarPaleta; // toggle
  if (mouseDentro(centroX + 190, controlY, size)) { // siguiente consigna
    consignaActual++;
    if (consignaActual >= consignas.length) consignaActual = 0;
    inicializarGrid();
    mostrarConsignaAnimada();
  }

  if (mostrarPaleta) { // elegir color
    let base = 40;
    let espacio = 45;
    let y = height - 130;
    let x = width / 2 - (colores.length * espacio) / 2;

    for (let i = 0; i < colores.length; i++) {
      if (
        mouseX > x + espacio * i &&
        mouseX < x + espacio * i + base &&
        mouseY > y && mouseY < y + base
      ) {
        colorActual = colores[i];
        mostrarPaleta = false;
      }
    }
  }
}

// --- CONSIGNA ANIMADA ---
function mostrarConsignaAnimada() { // DOM
  if (!consignaEl) return;
  const texto = consignas[consignaActual].toUpperCase();

  consignaEl.style.animation = 'none'; // reiniciar animación
  consignaEl.style.borderRight = '2px solid rgba(0,0,0,0.8)'; // caret

  void consignaEl.offsetWidth; // reflow

  const chars = Math.max(1, texto.length);
  const segPorChar = 0.06;
  const duration = Math.max(0.6, chars * segPorChar);

  consignaEl.textContent = texto; // set texto
  consignaEl.style.animation = `typing ${duration}s steps(${chars}) forwards, blink 0.7s step-end infinite`; // animar

  addTypingKeyframesOnce(); // keyframes
}

// --- KEYFRAMES ---
let typingKeyframesInjected = false; // flag
function addTypingKeyframesOnce() { // CSS
  if (typingKeyframesInjected) return;
  typingKeyframesInjected = true;
  const style = document.createElement('style');
  style.innerHTML = `
    @keyframes typing {
      from { width: 0; }
      to   { width: 100%; }
    }
  `;
  document.head.appendChild(style);
}

// --- AJUSTE VENTANA ---
function windowResized() { // responsive
  resizeCanvas(windowWidth, windowHeight);
}
