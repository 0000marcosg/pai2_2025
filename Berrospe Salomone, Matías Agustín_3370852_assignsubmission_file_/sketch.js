let fondo, mosca, mancha, sonidoGolpe, sonidoVuelo, matamoscas;
let x, y;
let dx, dy;
let volando = true;
let manchas = [];


function preload() {
  fondo = loadImage('elementos/pared.jpg');
  mosca = loadImage('elementos/mosca.png');
  mancha = loadImage('elementos/mancha.png');
  sonidoGolpe = loadSound('elementos/splat.mp3');
  sonidoVuelo = loadSound('elementos/bzz.mp3');
  matamoscas = loadImage('elementos/matamoscas.png'); 
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  nuevaMosca();
  noCursor(); 
  sonidoVuelo.setLoop(true);
  sonidoVuelo.setVolume(0.4);
  sonidoVuelo.play();
}

function draw() {
  background(255);
  image(fondo, 0, 0, width, height);


  
  for (let m of manchas) {
    image(mancha, m.x - 20, m.y - 20, 60, 60);
  }

 if (volando) {
  movimientoRealista();

  
  let mirandoIzquierda = dx < 0; 

  push();
  imageMode(CENTER);  
                
  translate(x, y);       
  if (mirandoIzquierda) {
    scale(-1, 1);        
  }

  image(mosca, 0, 0, 60, 60);
  pop();             
}


  let escala = 0.2; 
  let ancho = matamoscas.width * escala;
  let alto = matamoscas.height * escala;
  image(matamoscas, mouseX - ancho / 2, mouseY - alto / 2, ancho, alto);
}

function movimientoRealista() {
  let cambioDireccion = random(-0.3, 0.3);
  dx += cambioDireccion;
  dy += random(-0.3, 0.3);

  
  let velocidad = sqrt(dx * dx + dy * dy);
  if (velocidad > 3) {
    dx *= 0.95;
    dy *= 0.95;
  }


  let d = dist(mouseX, mouseY, x, y);
  if (d < 150) {
    let ang = atan2(y - mouseY, x - mouseX);
    dx += cos(ang) * 0.5;
    dy += sin(ang) * 0.5;
  }

  x += dx;
  y += dy;

  if (x < 20 || x > width - 20) dx *= -1;
  if (y < 20 || y > height - 20) dy *= -1;
}

function mousePressed() {


  let escala = 0.2;
  let ancho = matamoscas.width * escala;
  let alto = matamoscas.height * escala;

  let x1 = mouseX - ancho / 2;
  let y1 = mouseY - alto / 2;
  let x2 = mouseX + ancho / 2;
  let y2 = mouseY + alto / 2;

  
  if (volando && x > x1 && x < x2 && y > y1 && y < y2) {
    volando = false;
    manchas.push({ x: x, y: y });
    sonidoVuelo.stop();
    sonidoGolpe.play();

    setTimeout(() => {
      nuevaMosca();
      sonidoVuelo.play();
    }, 400);
  }
}
  
function nuevaMosca() {
  volando = true;
  x = random(width);
  y = random(height);
  dx = random(-2, 2);
  dy = random(-2, 2);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}