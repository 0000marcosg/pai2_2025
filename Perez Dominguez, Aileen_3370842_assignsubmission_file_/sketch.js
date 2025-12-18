let sonido;
let pares = [
  ["imagenes/img1.png", "imagenes/img2.png"],
  ["imagenes/img3.png", "imagenes/img4.png"],
  ["imagenes/img5.png", "imagenes/img6.png"],
  ["imagenes/img7.png", "imagenes/img8.png"]
];

let indice = 0;
let intervaloActivo = true;
let timerId = null;

function preload() {
  sonido = loadSound("sonidos/game.mp3");
}

function setup() {
  cambiarParCada15s();

  try {
    if (sonido && !sonido.isPlaying()) {
      sonido.loop();
    }
  } catch (e) {}
}

function cambiarParCada15s() {
  if (!intervaloActivo) return;

  let imgFija = select('#img-fija');
  let imgMovil = select('#img-movil');

  imgFija.attribute("src", pares[indice][0]);
  imgMovil.attribute("src", pares[indice][1]);

  indice++;

  if (indice === pares.length) {
    intervaloActivo = false;

    if (timerId) {
      clearTimeout(timerId);
      timerId = null;
    }

    setTimeout(() => {
      mostrarImagenFinal();
      try {
        if (sonido && !sonido.isPlaying()) sonido.play();
      } catch (e) {}
    }, 2000);

    return;
  }

  timerId = setTimeout(cambiarParCada15s, 15000);
}

function mostrarImagenFinal() {
  let imgFija = select('#img-fija');
  let imgMovil = select('#img-movil');

  if (imgMovil) imgMovil.style("display", "none");

  if (imgFija) {
    imgFija.attribute("src", "imagenes/img9.png");
    imgFija.style("display", "block");
    imgFija.style("margin", "0 auto");
    imgFija.style("position", "relative");
    imgFija.style("z-index", "5");
  }
}

function keyPressed() {
  if (keyCode === ENTER) {
    let imgMovil = select('#img-movil');
    if (imgMovil) imgMovil.toggleClass('pausa');

    if (intervaloActivo) {
      intervaloActivo = false;
      if (timerId) {
        clearTimeout(timerId);
        timerId = null;
      }
    } else {
      intervaloActivo = true;
      cambiarParCada15s();
    }
  }
}

function mousePressed() {
  try {
    userStartAudio();
  } catch (e) {}

  try {
    if (sonido && !sonido.isPlaying()) {
      sonido.loop();
    }
  } catch (e) {}
}
