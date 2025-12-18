
let nombreAnimal1 = "morsa";
let nombreAnimal2 = "panda";
let nombreAnimal3 = "vaca";
let nombreAnimal4 = "zebra";

let animalCorrecto = "";

let animalCuadro1 = "";
let animalCuadro2 = "";
let animalCuadro3 = "";
let animalCuadro4 = "";

let botonJugar;
let consigna;

let cuadro1, cuadro2, cuadro3, cuadro4;
let media1, media2, media3, media4;
let info1, info2, info3, info4;

let juegoActivo = false;
let contandoTiempo = false;
let contadorTiempo = 0; 

let sonidoCorrecto;
let sonidoIncorrecto;


function nombrePorIndice(indice) {
  if (indice === 0) {
    return nombreAnimal1;
  } else if (indice === 1) {
    return nombreAnimal2;
  } else if (indice === 2) {
    return nombreAnimal3;
  } else {
    return nombreAnimal4;
  }
}

function rutaImagen(nombre) {
  if (nombre === "morsa") {
    return "img/morsa.png";
  } else if (nombre === "panda") {
    return "img/panda.png";
  } else if (nombre === "vaca") {
    return "img/vaca.png";
  } else {
    return "img/zebra.png";
  }
}

function indiceRandom() {
  let r = random(0, 4);
  let indice = 0;

  if (r < 1) {
    indice = 0;
  } else if (r < 2) {
    indice = 1;
  } else if (r < 3) {
    indice = 2;
  } else {
    indice = 3;
  }

  return indice;
}


function setup() {

  botonJugar = select('#jugar');
  consigna   = select('#consigna');

  cuadro1 = select('#c1');
  cuadro2 = select('#c2');
  cuadro3 = select('#c3');
  cuadro4 = select('#c4');

  media1 = select('#m1');
  media2 = select('#m2');
  media3 = select('#m3');
  media4 = select('#m4');

  info1 = select('#i1');
  info2 = select('#i2');
  info3 = select('#i3');
  info4 = select('#i4');

  botonJugar.mousePressed(iniciarRonda);

  cuadro1.mousePressed(clickCuadro1);
  cuadro2.mousePressed(clickCuadro2);
  cuadro3.mousePressed(clickCuadro3);
  cuadro4.mousePressed(clickCuadro4);

  sonidoCorrecto   = loadSound('sonidos/correcto.mp3');
  sonidoIncorrecto = loadSound('sonidos/incorrecto.mp3');
}

function draw() {
  if (contandoTiempo === true) {
    contadorTiempo = contadorTiempo + 1;
  }
}

function iniciarRonda() {

  if (juegoActivo === true) {
    return;
  }

  juegoActivo = true;
  contandoTiempo = false; 
  contadorTiempo = 0;

  info1.html("");
  info2.html("");
  info3.html("");
  info4.html("");

  // 1) Elegir un orden aleatorio
  let i1 = indiceRandom();
  let i2 = indiceRandom();
  while (i2 === i1) {
    i2 = indiceRandom();
  }

  let i3 = indiceRandom();
  while (i3 === i1 || i3 === i2) {
    i3 = indiceRandom();
  }

  let sumaIndices = 0 + 1 + 2 + 3;
  let i4 = sumaIndices - i1 - i2 - i3;

  animalCuadro1 = nombrePorIndice(i1);
  animalCuadro2 = nombrePorIndice(i2);
  animalCuadro3 = nombrePorIndice(i3);
  animalCuadro4 = nombrePorIndice(i4);

  media1.html('<img src="' + rutaImagen(animalCuadro1) + '" alt="' + animalCuadro1 + '">');
  media2.html('<img src="' + rutaImagen(animalCuadro2) + '" alt="' + animalCuadro2 + '">');
  media3.html('<img src="' + rutaImagen(animalCuadro3) + '" alt="' + animalCuadro3 + '">');
  media4.html('<img src="' + rutaImagen(animalCuadro4) + '" alt="' + animalCuadro4 + '">');

  let rCorrecto = random(0, 4);
  let indiceCorrecto = 1;

  if (rCorrecto < 1) {
    indiceCorrecto = 1;
  } else if (rCorrecto < 2) {
    indiceCorrecto = 2;
  } else if (rCorrecto < 3) {
    indiceCorrecto = 3;
  } else {
    indiceCorrecto = 4;
  }

  if (indiceCorrecto === 1) {
    animalCorrecto = animalCuadro1;
  } else if (indiceCorrecto === 2) {
    animalCorrecto = animalCuadro2;
  } else if (indiceCorrecto === 3) {
    animalCorrecto = animalCuadro3;
  } else {
    animalCorrecto = animalCuadro4;
  }

  consigna.html('Encuentra : ' + animalCorrecto.toUpperCase());

  contandoTiempo = true;
}

function clickCuadro1() {
  manejarRespuesta(animalCuadro1, info1);
}

function clickCuadro2() {
  manejarRespuesta(animalCuadro2, info2);
}

function clickCuadro3() {
  manejarRespuesta(animalCuadro3, info3);
}

function clickCuadro4() {
  manejarRespuesta(animalCuadro4, info4);
}


function manejarRespuesta(nombreElegido, elementoInfo) {

  if (juegoActivo === false) {
    return;
  }

  juegoActivo = false;
  contandoTiempo = false;

  let tiempoSegundos = contadorTiempo / 60;

  elementoInfo.html(
    'Elegiste: ' + nombreElegido +
    '<br>Tiempo aprox: ' + tiempoSegundos + ' segundos'
  );

  if (nombreElegido === animalCorrecto) {
    consigna.html(
      '¡Correcto! Tardaste aproximadamente ' +
      tiempoSegundos + ' segundos.'
    );

    if (sonidoCorrecto && !sonidoCorrecto.isPlaying()) {
      sonidoCorrecto.play();
    }

  } else {
    consigna.html(
      'Incorrecto. El correcto era: ' + animalCorrecto + '.'
    );

    if (sonidoIncorrecto && !sonidoIncorrecto.isPlaying()) {
      sonidoIncorrecto.play();
    }
  }
}
