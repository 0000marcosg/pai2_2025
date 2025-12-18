let sonido, sonidoRebote, colorActual;
let x, y, dirX, dirY;
let tam;
let puntoX, puntoY;
let pegapelota = 0;
let velocidadFactor = 1;
let efectoColor = 0;

function preload() {
  sonido = new p5.Oscillator('sine');
  sonidoRebote = new p5.Oscillator('triangle');
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  colorActual = color(random(255), random(255), random(255));
  x = width / 2;
  y = height / 2;
  dirX = random(-3, 3);
  dirY = random(-3, 3);
  tam = 100;

  puntoX = random(width);
  puntoY = random(height);

  sonido.start();
  sonido.amp(0);
  sonidoRebote.start();
  sonidoRebote.amp(0);

  textAlign(CENTER, TOP);
  textSize(28);
}

function draw() {
  background(
    red(colorActual) * 0.1,
    green(colorActual) * 0.1,
    blue(colorActual) * 0.1,
  );

  noStroke();
  fill(255, 80, 80);
  ellipse(puntoX, puntoY, 30);

  fill(colorActual);
  ellipse(x, y, tam);

  //mov
  x += dirX * velocidadFactor;
  y += dirY * velocidadFactor;

  //rebote sonid
  let rebotado = false;
  if (x < tam / 2 || x > width - tam / 2) {
    dirX *= -1;
    rebotado = true;
  }
  if (y < tam / 2 || y > height - tam / 2) {
    dirY *= -1;
    rebotado = true;
  }

  if (rebotado) {
    sonidoRebote.freq(random(100, 200));
    sonidoRebote.amp(0.15, 0.05);
    sonidoRebote.amp(0, 0.3);
  }

  //pega punto
  let d = dist(x, y, puntoX, puntoY);
  if (d < tam / 2 + 15) {
    pegapelota++;
    puntoX = random(30, width - 30);
    puntoY = random(30, height - 30);
    sonido.amp(0.5, 0.05);
    sonido.amp(0, 0.3);
    colorActual = color(random(255), random(255), random(255));
    efectoColor = 180;0000
  }


}

function mousePressed() {
  userStartAudio();

  //direc contraria
  let dx = x - mouseX;
  let dy = y - mouseY;
  let mag = sqrt(dx * dx + dy * dy);
  if (mag > 0) {
    dx /= mag;
    dy /= mag;
  }

  //
  let velocidad = random(4, 7) * velocidadFactor;
  dirX = dx * velocidad;
  dirY = dy * velocidad;

  sonido.amp(0.4, 0.05);
  sonido.amp(0, 0.4);
}

function keyPressed() {
  tam = random(120, 250);
  let nota = random(200, 800);
  sonido.freq(nota);
  sonido.amp(0.3, 0.05);
  sonido.amp(0, 0.4);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
