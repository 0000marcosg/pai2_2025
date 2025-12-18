let baldosas;
let sonido;
let indiceEspecial;
let juegoActivo = true;
let primeraVez = false;
let linternaX = 0;
let linternaY = 0;
let tamañoLinterna = 55;
let mostrarTexto = false;
let ocultarPantallaNegra = false;
let tiempoOculto = 2000;

let imagenesEspeciales = [
  "recursos/baldosa-dif1.png",
  "recursos/baldosa-dif2.png",
  "recursos/baldosa-dif3.png"
];

function preload() {
  sonido = loadSound("recursos/sonido.mp3");
}

function setup() {
  let c = createCanvas(windowWidth, windowHeight);
  c.position(0, 0);
  c.style("z-index", "10");
  c.style("pointer-events", "none");
  noStroke();

  baldosas = Array.from(document.querySelectorAll(".baldosa"));

  prepararBaldosas();

  if (windowWidth <= 768) {
  mostrarTexto = true;
}

}

function draw() {
  clear();
  
  // Ocultar pantalla negra en pantallas <= 768 por menos de 1 segundo
if (windowWidth <= 768 && ocultarPantallaNegra ) {
  if (millis() - tiempoOculto < 800) {
    return;
  } else {
    ocultarPantallaNegra  = false;
  }
}

  if (juegoActivo) {
    drawingContext.save();
    drawingContext.fillStyle = "rgba(0,0,0,1)";
    drawingContext.fillRect(0, 0, width, height);
    drawingContext.globalCompositeOperation = "destination-out";
    drawingContext.beginPath();
    drawingContext.arc(linternaX, linternaY, tamañoLinterna, 0, TWO_PI);
    drawingContext.fill();
    drawingContext.restore();
  }

  // Texto de ayuda para pantallas chicas porque el responsive se negó a colaborar
  if (mostrarTexto) {
    push();
    textFont('sans-serif'); 
    textSize(18);
    textAlign(CENTER, TOP);
    fill(255);               
    noStroke();
    text("Desliza y presiona", width / 2, 20);
    pop();
  }

}

function mouseMoved() {
  linternaX = mouseX;
  linternaY = mouseY;
}

function prepararBaldosas() {
  baldosas.forEach((b) => {
    b.querySelector(".contenido-baldosa").style.backgroundImage =
      "url('recursos/baldosa.png')";
    b.classList.remove("acierto", "vibrar");
    b.dataset.especial = "";
  });

  indiceEspecial = floor(random(baldosas.length));
  let especial = baldosas[indiceEspecial];
  especial.dataset.especial = "si";
  let imgElegida = random(imagenesEspeciales);
  especial.querySelector(".contenido-baldosa").style.backgroundImage =
    `url('${imgElegida}')`;

  agregarEventos();
}

function agregarEventos() {
  baldosas.forEach((baldosa, i) => {
    baldosa.onmouseenter = () => {
      if (i === indiceEspecial && !primeraVez) {
        baldosa.classList.add("vibrar");
        primeraVez = true;
      }
    };

    baldosa.onclick = () => {

            // Ocultar pantalla negra en pantallas <= 768 por menos de 1 segundo
      if (windowWidth <= 768) {
        ocultarPantallaNegra  = true;
        tiempoOculto = millis();
      }
      if (!juegoActivo) return;

      if (i === indiceEspecial) {
        baldosa.classList.add("acierto");
        baldosa.classList.remove("vibrar");
        juegoActivo = false;

        sonido.stop();
        sonido.play();

        sonido.onended(() => {
          juegoActivo = true;
          prepararBaldosas();
        });
      }
    };
  });
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  if (windowWidth <= 768) {
  mostrarTexto = true;
} else {
  mostrarTexto = false;
}
}
