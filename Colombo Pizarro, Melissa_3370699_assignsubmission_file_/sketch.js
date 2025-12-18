let persona1, persona2, persona3, ducha;
let duchaX, duchaY;
let sonido;
let estado = 1;
let juegoActivo = false;
let duchaActiva = false;

function preload() {
  persona1 = loadImage('img/personamuysucia.png');
  persona2 = loadImage('img/personasucia.png');
  persona3 = loadImage('img/personalimpia.png');
  ducha = loadImage('img/ducha.png');
  sonido = loadSound('sound/ducha.mp3');
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  background(255);
  cursor(); 
  pixelDensity(2); 
  noSmooth();       
}
function draw() {
  background(255);

  if (!juegoActivo) {
    return;
  }


  let d = dist(mouseX, mouseY, duchaX, duchaY);

  if (d > 400) estado = 1;
  else if (d > 80) estado = 2;
  else estado = 3;

  if (estado === 3 || duchaActiva) {
    image(ducha, duchaX - 50, duchaY - 100, 100, 100);
  }

  if (estado === 3 && !duchaActiva) {
    duchaActiva = true;
    sonido.play();

    sonido.onended(() => {
      duchaX = random(100, width - 100);
      duchaY = random(100, height - 100);
      duchaActiva = false;
    });
  }

  let img = persona1;
  if (estado === 2) img = persona2;
  if (estado === 3) img = persona3;

  image(img, mouseX - 50, mouseY - 50, 100, 100);
}

function mousePressed() {
  if (!juegoActivo) {
    document.body.classList.add("juego-iniciado");
    userStartAudio();  
    juegoActivo = true;
    noCursor();

    duchaX = random(100, width - 100);
    duchaY = random(100, height - 100);
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
