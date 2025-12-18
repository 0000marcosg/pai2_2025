let burbujas = [];
let imgburbuja;
let imgburbujaMala;
let sonidoPop;
let sonidoPopMalo;
let puntaje = 0;
let velocidadBase = 2;
let imgFondo;
let contadorHTML;

function preload() {
  imgburbuja = loadImage("imagenes/burbuja.png");
  imgburbujaMala = loadImage("imagenes/burbujamala.png");  
  sonidoPop = loadSound("sonidos/pop.mp3");
  sonidoPopMalo = loadSound("sonidos/popmalo.mp3");        
  imgFondo = loadImage("imagenes/fondo.jpg");
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  imageMode(CENTER);
  crearBurbujas(10); // Inicio con 10 burbujas

  contadorHTML = select('#contador');
  setupBotonReintentar();
  setupBotonVolverInicio();
}

function draw() {
  image(imgFondo, width / 2, height / 2, width, height);

  for (let b of burbujas) {
    b.x += b.vx;
    b.y += b.vy;

    if (b.x < b.tam / 2 || b.x > width - b.tam / 2) b.vx *= -1;
    if (b.y < b.tam / 2 || b.y > height - b.tam / 2) b.vy *= -1;

    // Burbuja comun
    if (!b.mala) {
      image(imgburbuja, b.x, b.y, b.tam, b.tam);
    }

    //  Burbuja mala
    else {
      image(imgburbujaMala, b.x, b.y, b.tam, b.tam);
    }
  }

  contadorHTML.html("🫧 Burbujas explotadas: " + puntaje);
}

function crearBurbujas(cant) {
  for (let i = 0; i < cant; i++) {
    let b = {
      x: random(50, width - 50),
      y: random(50, height - 50),
      tam: random(60, 100),
      vx: random(-velocidadBase, velocidadBase),
      vy: random(-velocidadBase, velocidadBase),

      //  10% de probabilidad burbuja mala
      mala: random() < 0.1
    };
    burbujas.push(b);
  }
}

function mousePressed() {
  for (let i = burbujas.length - 1; i >= 0; i--) {
    let b = burbujas[i];
    let d = dist(mouseX, mouseY, b.x, b.y);

    if (d < b.tam / 2) {

      // Mala = reinicio + sonido feo
      if (b.mala) {
        if (sonidoPopMalo.isPlaying()) sonidoPopMalo.stop();
        sonidoPopMalo.play();

        reiniciarJuego();   
        return;             
      }

      // Comun = sonido pop + agregar 1 y aumentar velocidad
      if (sonidoPop.isPlaying()) sonidoPop.stop();
      sonidoPop.rate(random(0.5, 2.5));
      sonidoPop.play();

      burbujas.splice(i, 1);
      puntaje++;

      velocidadBase = 1 + puntaje * 0.25;
      crearBurbujas(1);
    }
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function reiniciarJuego() {
  puntaje = 0;
  velocidadBase = 2;
  burbujas = [];
  crearBurbujas(10);
}

function setupBotonReintentar() {
  let boton = select('#reintentar');
  if (boton) {
    boton.mousePressed(() => {
      reiniciarJuego();
    });
  }
}

function setupBotonVolverInicio() {
  let boton = select('#volverInicio');
  if (boton) {
    boton.mousePressed(() => {
      window.location.href = "index.html"; // vuelve al inicio
    });
  }
}