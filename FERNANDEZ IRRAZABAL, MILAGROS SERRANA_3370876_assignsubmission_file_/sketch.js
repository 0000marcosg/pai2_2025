let splash; 
let ruidopedo; 
let personajecaca, inodorosucio, charco;
let colisionando = false;

function preload() {
  
  splash = loadSound('sonidos/splash.mp3');
  ruidopedo = loadSound('sonidos/ruidopedo.mp3');
}

function setup() {
  select('body').addClass('background');

  personajecaca = document.getElementById("personajecaca");
  inodorosucio = document.querySelector(".inodorosucio");
  charco = document.getElementById("charco");

  requestAnimationFrame(checkCollision);
}

function draw() {

}

function mousePressed() {
 
  personajecaca.classList.add("personajecacajump");
}

function mouseReleased() {
  personajecaca.classList.remove("personajecacajump");
}


function colision(a, b) {
  const A = a.getBoundingClientRect();
  const B = b.getBoundingClientRect();
  return !(A.right < B.left || A.left > B.right || A.bottom < B.top || A.top > B.bottom);
}


function checkCollision() {
  if (colision(personajecaca, inodorosucio)) {
    charco.style.opacity = 1;

   
    if (!colisionando && splash.isLoaded()) {
      splash.play();
      colisionando = true;
    }

  } else {
    charco.style.opacity = 0;
    colisionando = false; 
  }

  requestAnimationFrame(checkCollision);
}