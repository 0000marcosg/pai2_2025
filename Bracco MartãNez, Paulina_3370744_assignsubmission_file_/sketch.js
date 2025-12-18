let pez = document.getElementById("pez");
let algaArriba = document.querySelector(".arriba");
let algaAbajo  = document.querySelector(".abajo");
let posPez = 200;
let gravedad = 2;
let velocidad = 3;
let gameOver = false;

//SONDIO FONDO
function setup() {
  createCanvas(600, 400);

  bgMusic = document.getElementById("sonidofondo");
  bgMusic.loop = true; 
}
document.addEventListener("keydown", () => {
  if (bgMusic.paused) bgMusic.play();
});
document.addEventListener("click", () => {
  if (bgMusic.paused) bgMusic.play();
});
document.addEventListener("keydown", (e) => {
  if (e.code === "Space") velocidad = -15;
});
document.addEventListener("click", () => velocidad = -15);

function mousePressed() {
  if (bgMusic.paused) {
    bgMusic.play();
  }
}

// SALTO
document.addEventListener("keydown", (e) => {
  if (e.code === "Space") velocidad = -15;
});
document.addEventListener("click", () => velocidad = -15);

// MOVER PEZ
function moverPez() {
  if (gameOver) return;

  velocidad += gravedad;
  posPez += velocidad;
  pez.style.top = posPez + "px";

  let altoJuego = contenedor.clientHeight;
  let altoPez = pez.offsetHeight;

  // LÍMITE INFERIOR
  if (posPez > altoJuego - altoPez) {
  gameOver = true;
  } 


  // LÍMITE SUPERIOR
  if (posPez < 0) {
    gameOver = true;
    setTimeout(() => {
      reiniciarpezkoisalta();
      gameOver = false;
    }, 300);
  }
}

// MOVER ALGAS
let posAlga = window.innerWidth;

function moverAlgas() {
  if (gameOver) return;

  posAlga -= 5;

  if (posAlga < -100) {
    posAlga = window.innerWidth;

    let gap = 200;
    let alturaArriba = Math.random() * 250 + 50;

    algaArriba.style.height = alturaArriba + "px";
    algaAbajo.style.height  = (window.innerHeight - alturaArriba - gap) + "px";

    puntaje++;
    puntajeTexto.textContent = puntaje + " MTS";
  }

  algaArriba.style.left = posAlga + "px";
  algaAbajo.style.left  = posAlga + "px";

  detectarColision();
}

// COLISIÓN
function detectarColision() {
  let pezRect = pez.getBoundingClientRect();
  let arrRect = algaArriba.getBoundingClientRect();
  let abRect  = algaAbajo.getBoundingClientRect();

  let golpeArriba =
    pezRect.right > arrRect.left &&
    pezRect.left < arrRect.right &&
    pezRect.top < arrRect.bottom;

  let golpeAbajo =
    pezRect.right > abRect.left &&
    pezRect.left < abRect.right &&
    pezRect.bottom > abRect.top;
   //SONDIO CHOQUE
  if (golpeArriba || golpeAbajo) {
    gameOver = true;
    sonidoChoque.play("sondioChoque");

    setTimeout(() => {
      reiniciarpezkoisalta();
      gameOver = false;
    }, 300);
  }
}

// REINICIO
function reiniciarpezkoisalta() {
  posPez = 200;
  velocidad = 0;

  posAlga = window.innerWidth;
  pez.style.top = posPez + "px";

}

// LOOP PEZ Y ALGAS
setInterval(moverPez, 20);
setInterval(moverAlgas, 20);