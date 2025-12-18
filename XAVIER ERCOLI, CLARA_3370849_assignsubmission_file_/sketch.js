

// sonido
let popSound;

// confetti
let confettis = [];

// Paleta de colores
const colores = ["#e63946", "#f1fa8c", "#ffa82eff", "#4be3baff", "#4562d3ff", "#8836ebff"];

// Lista de globos activos
let globos = [];

// Cantidad inicial
const TOTAL = 14;

// Globo = objeto con posición, tamaño, velocidad, color y estado
class Globo {
  constructor() {
    this.x = random(width);
    this.y = random(height);
    this.tam = random(40, 110);
    this.col = random(colores);

    // velocidad leve y suave
    this.dx = random(-1.2, 1.2);
    this.dy = random(-1.2, 1.2);

    this.alpha = 255;  // para desvanecer al tocar
    this.desapareciendo = false;
  }

  // dibuja el globo
  mostrar() {
    // globo
    noStroke();
    fill(color(red(this.col), green(this.col), blue(this.col), this.alpha));
    ellipse(this.x, this.y, this.tam, this.tam * 1.25);

    // ---- brillo del globo ----
    fill(255, 180);
    noStroke();
    ellipse(
      this.x - this.tam * 0.18,
      this.y - this.tam * 0.25,
      this.tam * 0.25,
      this.tam * 0.18
    );

    // ---- nudito del globo ----
    fill(color(red(this.col), green(this.col), blue(this.col), this.alpha));
    noStroke();
    triangle(
      this.x - 5,
      this.y + (this.tam * 1.25) / 2 - 2,
      this.x + 5,
      this.y + (this.tam * 1.25) / 2 - 2,
      this.x,
      this.y + (this.tam * 1.25) / 2 + 6
    );

    // ---- piolita del globo ----
    stroke(120, this.alpha);
    strokeWeight(2);
    line(
      this.x,
      this.y + (this.tam * 1.25) / 2 + 6,
      this.x,
      this.y + (this.tam * 1.25) / 2 + 40
    );
    noStroke();
  }

  // movimiento con rebote
  mover() {
    this.x += this.dx;
    this.y += this.dy;

    // rebotes en bordes
    if (this.x < this.tam/2 || this.x > width - this.tam/2) this.dx *= -1;
    if (this.y < this.tam/2 || this.y > height - this.tam/2) this.dy *= -1;

    // desvanecer si fue tocado
    if (this.desapareciendo) {
      this.alpha -= 6;
    }
  }

  // detecta toque
  tocado(mx, my) {
    // distancia al centro
    let d = dist(mx, my, this.x, this.y);
    return d < this.tam * 0.6;
  }
}

/* ---------------- CONFETTI ---------------- */

class Confetti {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.dx = random(-2, 2);
    this.dy = random(-2, -5);
    this.size = random(5, 10);
    this.color = random(colores);
    this.alpha = 255;
  }

  update() {
    this.x += this.dx;
    this.y += this.dy;
    this.dy += 0.1; // gravedad
    this.alpha -= 4;
  }

  show() {
    noStroke();
    fill(color(red(this.color), green(this.color), blue(this.color), this.alpha));
    rect(this.x, this.y, this.size, this.size);
  }

  finished() {
    return this.alpha <= 0;
  }
}

/* ---------------- SETUP ---------------- */

function preload() {
  popSound = loadSound("sonido/popglobo.mp3");
}

function setup() {
  createCanvas(windowWidth, windowHeight);

  // crear globos iniciales
  for (let i = 0; i < TOTAL; i++) {
    globos.push(new Globo());
  }
}

/* ---------------- DRAW ---------------- */

function draw() {
  clear();

  // actualizar globos
  for (let i = globos.length - 1; i >= 0; i--) {
    let g = globos[i];
    g.mover();
    g.mostrar();

    // si se desvaneció del todo, se elimina y se crea uno nuevo
    if (g.alpha <= 0) {
      globos.splice(i, 1);
      globos.push(new Globo());
    }
  }

  // actualizar confetti
  for (let i = confettis.length - 1; i >= 0; i--) {
    let c = confettis[i];
    c.update();
    c.show();
    if (c.finished()) confettis.splice(i, 1);
  }
}

/* ---------------- CLICK ---------------- */

function mousePressed() {
  // ver si tocaste un globo
  for (let i = globos.length - 1; i >= 0; i--) {
    let g = globos[i];
    if (g.tocado(mouseX, mouseY)) {

      // marcar para desvanecer (queda por si querés volver atrás)
      g.desapareciendo = true;

      // reproducir sonido más fuerte o suave según tamaño
      let vol = map(g.tam, 40, 110, 0.2, 1);
      popSound.setVolume(vol);
      popSound.play();

      // ---- CONFETTI SEGÚN TAMAÑO DEL GLOBO ----
      // tam 40 → ~10 confettis
      // tam 110 → ~45 confettis
      let cantConfetti = floor(map(g.tam, 40, 110, 10, 100));

      for (let c = 0; c < cantConfetti; c++) {
        confettis.push(new Confetti(g.x, g.y));
      }

      // *** POP INSTANTÁNEO: eliminar YA el globo ***
      globos.splice(i, 1);
      globos.push(new Globo());

      break; // solo uno por toque
    }
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
