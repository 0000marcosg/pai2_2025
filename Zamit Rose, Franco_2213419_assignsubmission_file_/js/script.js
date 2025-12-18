let sonidoOn;
let sonidoOff;
let sonidoMate;
let sonidoCebar;
let sonidoGuitarra;
let sonidoOrinar;

let sonidoPuertaAbre;
let sonidoPuertaCierra;

let isOn = false;
let contador = 500000;
let timerDiv;

let imagenesGaucho = [];       // verde idle (Recurso 1..13)
let imagenesGauchoRojo = [];   // rojo idle (Recurso 1 red..13 red)
let indiceActual = 0;

/*let posicionGauchoLeft = 50;
let posicionGauchoBottom = 60.5; // altura inicial correcta
let anchoGaucho = 10;*/
let posicionGauchoLeft = -5;
let posicionGauchoBottom = 15; // altura inicial correcta
let anchoGaucho = 10;
/*let posInicialLeft = 0;
let posInicialBottom = 0;
let anchoGaucho = 0;

window.onload = () => {
    const gaucho = document.getElementById("gaucho-container");
    const estilos = window.getComputedStyle(gaucho);

    posInicialLeft = parseFloat(estilos.left);
    posInicialBottom = parseFloat(estilos.bottom);
    anchoGaucho = parseFloat(estilos.width);

    console.log("POSICIÓN INICIAL:");
    console.log("LEFT:", posInicialLeft);
    console.log("BOTTOM:", posInicialBottom);
    console.log("ANCHO:", anchoGaucho);
};*/

let gauchoCaminando = false;

let colorAhora = 'green';



/* frames caminar */
const framesCaminarVerde = [
  "img/Recurso 33.png",
  "img/Recurso 34.png",
  "img/Recurso 35.png",
  "img/Recurso 36.png",
  "img/Recurso 37.png"
];

const framesCaminarRojo = [
  "img/Recurso 33 red.png",
  "img/Recurso 34 red.png",
  "img/Recurso 35 red.png",
  "img/Recurso 36 red.png",
  "img/Recurso 37 red.png"
];

/* frames volver (verde) */
const framesVolver = [
  "img/Recurso 29.png",
  "img/Recurso 30.png",
  "img/Recurso 31.png",
  "img/Recurso 32.png"
];

/* frames volver (rojo) */
const framesVolverRed = [
  "img/Recurso 28 red ARREGLADO.png",
  "img/Recurso 29 red ARREGLADO.png",
  "img/Recurso 30 red ARREGLADO.png",
  "img/Recurso 31 red ARREGLADO.png",
  "img/Recurso 32 red ARREGLADO.png"
];

/* frames puerta (abriendo/cerrando) */
const puertaFrames = [
  "img/Recurso 20.png",
  "img/Recurso 21.png",
  "img/Recurso 22.png",
  "img/Recurso 23.png"
];

function preload() {
  sonidoOn = loadSound('sounds/Switch on-off.mp3');
  sonidoOff = loadSound('sounds/Switch off-on.mp3');
  sonidoMate = loadSound('sounds/Sonido mate.mp3');
  sonidoCebar = loadSound('sounds/Cebar mate.mp3');
  sonidoGuitarra = loadSound('sounds/Riff guitarra.mp3');
  sonidoOrinar = loadSound('sounds/Sonido orinar.mp3');

  sonidoPuertaAbre = loadSound('sounds/Sonido puerta abierta.mp3');
  sonidoPuertaCierra = loadSound('sounds/Sonido puerta cerrada.mp3');
}

function setup() {
  let boton = select('#switch');
  let gaucho = select('#gaucho');
  let guitarra = select('#guitarra');
  let puerta = select('#puerta');
  let cuadro = select('#cuadro');
  let cont = select('#gaucho-container');
  let ventana = select('#ventana');
  

  boton.mousePressed(cambiarEstado);
  timerDiv = select('#timer');

  sonidoPuertaAbre.playMode("restart");
  sonidoPuertaCierra.playMode("restart");

  for (let i = 1; i <= 13; i++) {
    imagenesGaucho.push(`img/Recurso ${i}.png`);
    imagenesGauchoRojo.push(`img/Recurso ${i} red.png`);
  }

  /* CLICK EN EL GAUCHO (ciclar modelos) */
  gaucho.mousePressed(() => {
    if (gauchoCaminando) return;

    indiceActual = (indiceActual + 1) % imagenesGaucho.length;

    if (colorAhora === 'red') {
      gaucho.attribute('src', imagenesGauchoRojo[indiceActual]);
    } else {
      gaucho.attribute('src', imagenesGaucho[indiceActual]);
    }

       /* if (indiceActual === 2 || indiceActual === 5 || indiceActual === 8) {
        posicionGauchoLeft += 0.3;  
        cont.style('left', `${posicionGauchoLeft}vw`);
    } */ /* para arreglar le movimiento no sirve */

    if ((indiceActual + 2) % 3 === 0) sonidoCebar?.play();
    if ((indiceActual + 1) % 3 === 0) sonidoMate?.play();

    if (indiceActual === 12) iniciarCaminar(cont, gaucho, puerta);
  });

    guitarra.mousePressed(() => {
      if (sonidoGuitarra && !sonidoGuitarra.isPlaying()) sonidoGuitarra.play();

      guitarra.addClass('tocar');

      // los sacots cuando termina la animación 
      setTimeout(() => guitarra.removeClass('tocar'), 3500);

      guitarra.style('transition', 'transform 0.3s ease');
      guitarra.style('transform', 'translateX(2vw) rotate(5deg)');

      setTimeout(() => {
          guitarra.style('transform', 'translateX(0) rotate(0)');
      }, 300);
    });
  cuadro.mousePressed(() => {
    cuadro.addClass('tilt');
    setTimeout(() => cuadro.removeClass('tilt'), 150);

    cuadro.addClass('tambalear');
    setTimeout(() => cuadro.removeClass('tambalear'), 3000);
  });


  ventana.mousePressed(() => {
    ventana.addClass('animar');

    // que vuelva al estado normal
    setTimeout(() => ventana.removeClass('animar'), 1400);
  });
}

function draw() {
  if (contador > 0) contador--;
  else contador = 500000;

  if (timerDiv) timerDiv.html(contador);
}

function iniciarCaminar(cont, gaucho, puerta) {
  gauchoCaminando = true;

  let frameIndexCaminar = 0;
  let pasos = 0;

  const duracionFrame = 120;
  const avanceLeft = 0.75;
  const avanceBottom = 0.16;
  const achicar = 0.02;

  const framesCaminata = (colorAhora === 'red') ? framesCaminarRojo : framesCaminarVerde;

  let intervaloCaminar = setInterval(() => {
    gaucho.attribute("src", framesCaminata[frameIndexCaminar]);
    frameIndexCaminar = (frameIndexCaminar + 1) % framesCaminata.length;

    pasos++;

    posicionGauchoLeft += avanceLeft;
    if (pasos > 2) posicionGauchoBottom += avanceBottom;
    anchoGaucho -= achicar;

    cont.style('left', `${posicionGauchoLeft}vw`);
    cont.style('bottom', `${posicionGauchoBottom}vh`);
    cont.style('width', `${anchoGaucho}vw`);

    if (posicionGauchoLeft >= 30) {
      clearInterval(intervaloCaminar);
      abrirPuerta(puerta, cont, gaucho);
    }

  }, duracionFrame);
}

function abrirPuerta(puerta, cont, gaucho) {
  let index = 0;

  sonidoPuertaAbre?.play();

  let interval = setInterval(() => {
    puerta.attribute("src", puertaFrames[index]);
    index++;

    if (index === puertaFrames.length) {
      clearInterval(interval);
      entrarAlBanio(cont, gaucho, puerta);
    }
  }, 150);
}

function entrarAlBanio(cont, gaucho, puerta) {
  let frameIndexCaminar = 0;
  let pasos = 0;

  const duracionFrame = 120;
  const avanceLeft = 1.2;
  const avanceBottom = 0.3;
  const achicar = 0.06;

  const framesCaminata = (colorAhora === 'red') ? framesCaminarRojo : framesCaminarVerde;

  let intervaloEntrar = setInterval(() => {

    gaucho.attribute("src", framesCaminata[frameIndexCaminar]);
    frameIndexCaminar = (frameIndexCaminar + 1) % framesCaminata.length;

    pasos++;

    posicionGauchoLeft += avanceLeft;
    posicionGauchoBottom += avanceBottom;
    anchoGaucho -= achicar;

    cont.style('left', `${posicionGauchoLeft}vw`);
    cont.style('bottom', `${posicionGauchoBottom}vh`);
    cont.style('width', `${anchoGaucho}vw`);

    if (pasos >= 5) {
      clearInterval(intervaloEntrar);
      cerrarPuerta(puerta, cont, gaucho);
    }

  }, duracionFrame);
}

function cerrarPuerta(puerta, cont, gaucho) {

  let index = puertaFrames.length - 1;

  sonidoPuertaCierra?.play();

  let interval = setInterval(() => {
    puerta.attribute("src", puertaFrames[index]);
    index--;

    if (index < 0) {
      clearInterval(interval);

      if (sonidoOrinar) {
        sonidoOrinar.play();
        sonidoOrinar.onended(() => {
          abrirPuertaParaSalir(puerta, cont, gaucho);
        });
      } else {
        abrirPuertaParaSalir(puerta, cont, gaucho);
      }
    }

  }, 150);
}

function abrirPuertaParaSalir(puerta, cont, gaucho) {
  let index = 0;

  sonidoPuertaAbre?.play();

  let interval = setInterval(() => {
    puerta.attribute("src", puertaFrames[index]);
    index++;

    if (index === puertaFrames.length) {
      clearInterval(interval);
      salirDelBanio(cont, gaucho, puerta);
    }
  }, 150);
}

function salirDelBanio(cont, gaucho, puerta) {
  posicionGauchoBottom = 22;   
  cont.style('bottom', `22`);
  colorAhora = (colorAhora === 'green') ? 'red' : 'green';

  let frameIndex = 0;
  let pasos = 0;

  const duracionFrame = 120;
  const retrocesoLeft = -1.2;
  const descensoBottom = -0.15;
  const agrandar = 0.3;

  const volverFrames = (colorAhora === "red") ? framesVolverRed : framesVolver;
  const idleImagenes = (colorAhora === "red") ? imagenesGauchoRojo : imagenesGaucho;

  gaucho.attribute('src', idleImagenes[0]);

  let intervaloSalida = setInterval(() => {

    gaucho.attribute("src", volverFrames[frameIndex % volverFrames.length]);
    frameIndex++;
    pasos++;

    posicionGauchoLeft += retrocesoLeft;
    posicionGauchoBottom += descensoBottom;
    anchoGaucho += agrandar;

    cont.style('left', `${posicionGauchoLeft}vw`);
    cont.style('bottom', `${posicionGauchoBottom}vh`);
    cont.style('width', `${anchoGaucho}vw`);

    if (pasos === 2) cerrarPuertaMientrasSale(puerta);

    if (posicionGauchoLeft <= -5) {
      clearInterval(intervaloSalida);

      indiceActual = 0;
      posicionGauchoLeft = -5;
      posicionGauchoBottom = 15;
      anchoGaucho = 10;

      cont.style('left', `-5vw`);
      cont.style('bottom', `15vh`);
      cont.style('width', `10vw`);

      gaucho.attribute('src', idleImagenes[0]);

      gauchoCaminando = false;
    }

  }, duracionFrame);
}

function cerrarPuertaMientrasSale(puerta) {
  let index = puertaFrames.length - 1;

  sonidoPuertaCierra?.play();

  let interval = setInterval(() => {
    puerta.attribute("src", puertaFrames[index]);
    index--;
    if (index < 0) clearInterval(interval);
  }, 150);
}

function cambiarEstado() {
  let boton = select('#switch');
  let cont = select('#gaucho-container');
  let ojos = select('#ojos');
  let guitarra = select('#guitarra');
  let cuadro = select('#cuadro');
  let puerta = select('#puerta');
  let ventana = select('#ventana');

  if (!isOn) {
    document.body.style.backgroundColor = "black";
    document.body.style.backgroundImage = "none";
    select('#escena').style('backgroundImage', 'none');

    if(!gauchoCaminando){
      ojos.style('display', 'block');
    }
    else{
      ojos.style('display', 'none');
    }

    cont.style('display', 'none');
    // ojos.style('display', 'block');
    guitarra.style('display', 'none');
    puerta.style('display', 'none');
    cuadro.style('display', 'none');
    ventana.style('display', 'none');

    boton.attribute('src', 'img/Recurso 51.png');
    sonidoOff.play();
    
  } else {
    document.body.style.backgroundColor = "rgb(141, 233, 233)";
    document.body.style.backgroundImage = 'url("../img/FONDO FINAL.png")';
    select('#escena').style('backgroundImage', 'url("../img/FONDO FINAL.png")');
    select('#escena').style('backgroundSize', '100% 100%');

    cont.style('display', 'block');
    ojos.style('display', 'none');
    guitarra.style('display', 'block');
    puerta.style('display', 'block');
    cuadro.style('display', 'block');
    ventana.style('display', 'block');

    boton.attribute('src', 'img/Recurso 50.png');
    sonidoOn.play();

  }

  isOn = !isOn;
}

