let jugadorX, bolitasY;
let comidas = [];
let velocidad = 3;
let puntos = 0;

let sonidoPunto;

let movX = 0;
let movY = 0;

function preload() {
  sonidoPunto = loadSound("sonidos/Punto.mp3");
}

function setup() {
  createCanvas(windowWidth, windowHeight - 20);
  select("body").addClass("colorFondo");

  jugadorX = width / 2;
  bolitasY = height / 2;
}

function colorPorVelocidad() {
  if (velocidad < 5) return "rgba(255,148,198,1)";
  if (velocidad < 7) return "rgba(255,200,120,1)";
  if (velocidad < 10) return "rgba(180,220,120,1)";
  if (velocidad < 15) return "rgba(120,200,255,1)";
  return "rgba(200,150,255,1)";
}

function draw() {
  background("rgb(245, 239, 232)");

  if (puntos >= 1000 && puntos < 2000) velocidad = 5;
  else if (puntos >= 2000 && puntos < 3000) velocidad = 6;
  else if (puntos >= 3000 && puntos < 4000) velocidad = 7;
  else if (puntos >= 4000 && puntos < 5000) velocidad = 8;
  else if (puntos >= 5000 && puntos < 6000) velocidad = 9;
  else if (puntos >= 6000 && puntos < 7000) velocidad = 10;
  else if (puntos >= 7000 && puntos < 8000) velocidad = 11;
  else if (puntos >= 8000 && puntos < 9000) velocidad = 12;
  else if (puntos >= 9000 && puntos < 10000) velocidad = 15;
  else if (puntos >= 10000) velocidad = 20;

  jugadorX += movX * 6;
  bolitasY += movY * 6;

  jugadorX = constrain(jugadorX, 50, width - 50);
  bolitasY = constrain(bolitasY, 50, height - 50);

  noStroke();
  fill("rgb(142,165,235)");
  ellipse(jugadorX, bolitasY, 100, 100);

  if (frameCount % 30 === 0) {
    let lado = random(["izq", "der"]);
    let tam = random(25, 45);

    comidas.push({
      tamaño: tam,
      y: random(40, height - 40),
      velY: random(-1.5, 1.5),
      lado: lado,
      x: lado === "izq" ? -50 : width + 50
    });
  }

  for (let i = comidas.length - 1; i >= 0; i--) {
    let c = comidas[i];

    c.x += c.lado === "izq" ? velocidad : -velocidad;

    c.y += c.velY;
    if (c.y < 30 || c.y > height - 30) c.velY *= -1;

    fill(colorPorVelocidad());
    ellipse(c.x, c.y, c.tamaño, c.tamaño);

    if (dist(c.x, c.y, jugadorX, bolitasY) < (50 + c.tamaño / 2)) {
      puntos += 100;
      if (sonidoPunto) sonidoPunto.play();
      comidas.splice(i, 1);
      continue;
    }

    if (c.x < -60 || c.x > width + 60) comidas.splice(i, 1);
  }
}

function keyPressed() {
  if (keyCode === LEFT_ARROW) movX = -1;
  if (keyCode === RIGHT_ARROW) movX = 1;
  if (keyCode === UP_ARROW) movY = -1;
  if (keyCode === DOWN_ARROW) movY = 1;
}

function keyReleased() {
  if (keyCode === LEFT_ARROW || keyCode === RIGHT_ARROW) movX = 0;
  if (keyCode === UP_ARROW || keyCode === DOWN_ARROW) movY = 0;
}

function touchStarted() {
  moverHaciaTouch();
  return false;
}

function touchMoved() {
  moverHaciaTouch();
  return false;
}

function touchEnded() {
  movX = 0;
  movY = 0;
  return false;
}

function moverHaciaTouch() {
  if (!touches.length) return;

  let t = touches[0];

  if (t.x < jugadorX - 20) movX = -1;
  else if (t.x > jugadorX + 20) movX = 1;
  else movX = 0;

  if (t.y < bolitasY - 20) movY = -1;
  else if (t.y > bolitasY + 20) movY = 1;
  else movY = 0;
}


function windowResized() {
  resizeCanvas(windowWidth, windowHeight - 20);
}
