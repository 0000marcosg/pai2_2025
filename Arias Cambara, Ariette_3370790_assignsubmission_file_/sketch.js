let cancion = 0;
let flecha;
let flechas;
let flechaIndex = 0;
let intervaloFlechas = null;
let ultimaFlecha = null;

function setup() {
  sonido1 = loadSound("sound/cancion1.mp3");
  sonido2 = loadSound("sound/cancion2.mp3");
  sonido3 = loadSound("sound/cancion3.mp3");

  select("body").addClass("colorFondo").mousePressed(fondoDisco);
  select("#pj").addClass("hide");
  select("#perchero").addClass("hide");
  select("#dj").addClass("hide").mousePressed(playSonido);
  select("#pasoW").addClass("hide");
  select("#pasoA").addClass("hide");
  select("#pasoD").addClass("hide");
  select("#pasoS").addClass("hide");
  select("#lucescanción1").addClass("hide");
  select("#lucescanción2").addClass("hide");
  select("#lucescanción3").addClass("hide");
  select("#bola-disco").mousePressed(aparecer);

  let personaje = select("#personaje");

  let perchero = select("#perchero");

  let skinsW = [
    "img/pasoW.png",
    "img/pasoWDaft.png",
    "img/paso_W_Michael.png",
    "img/paso_W_perreo.png",
  ];
  let skinsA = [
    "img/pasoA.png",
    "img/pasoADaft.png",
    "img/paso_A_Michael.png",
    "img/paso_A_perreo.png",
  ];
  let skinsS = [
    "img/pasoS.png",
    "img/pasoSDaft.png",
    "img/paso_S_Michael.png",
    "img/paso_S_perreo.png",
  ];
  let skinsD = [
    "img/pasoD.png",
    "img/pasoDDaft.png",
    "img/paso_D_Michael.png",
    "img/paso_D_perreo.png",
  ];
  let skinIndex = 0;

  perchero.mousePressed(() => {
    skinIndex = (skinIndex + 1) % skinsW.length;

    select("#pasoW").style("background-image", `url("${skinsW[skinIndex]}")`);
    select("#pasoA").style("background-image", `url("${skinsA[skinIndex]}")`);
    select("#pasoS").style("background-image", `url("${skinsS[skinIndex]}")`);
    select("#pasoD").style("background-image", `url("${skinsD[skinIndex]}")`);
    select("#pj").style("background-image", `url("${skinsW[skinIndex]}")`);
  });

  createCanvas(windowWidth, windowHeight);

  flecha = document.getElementById("flecha");
  flechas = [
    "img/flechaizquierda.png",
    "img/flechaderecha.png",
    "img/flechaarriba.png",
    "img/flechaabajo.png",
  ];
}

let orden = [];
let indexOrden = 0;

function sonidoPlay() {
  return (sonido1.isPlaying()) ||
         (sonido2.isPlaying()) ||
         (sonido3.isPlaying());
}

function mezclarFlechas() {
  if (!sonidoPlay()) return;

  let ordenFlechas;
  do {
    ordenFlechas = [...flechas].sort(() => Math.random() - 0.5);
  } while (ordenFlechas[0] === ultimaFlecha);

  orden = ordenFlechas;
    indexOrden = 0;
}

function cambiarFlecha() {
  if (!sonidoPlay()) return;

  if (indexOrden >= orden.length) {
    mezclarFlechas();
  }
  flecha.style.transition = "opacity 0.15s ease";
  flecha.style.opacity = 0;
  setTimeout(() => {
    flecha.style.backgroundImage = `url(${orden[indexOrden]})`;
    flecha.style.opacity = 1;
  }, 250);
  ultimaFlecha = orden[indexOrden];
  indexOrden++;
}

function draw() {
  if (sonido1.isPlaying()) {
    select("#lucescanción1").removeClass("hide");
    select("#lucescanción2").addClass("hide");
    select("#lucescanción3").addClass("hide");
  } else if (sonido2.isPlaying()) {
    select("#lucescanción2").removeClass("hide");
    select("#lucescanción1").addClass("hide");
    select("#lucescanción3").addClass("hide");
  } else if (sonido3.isPlaying()) {
    select("#lucescanción3").removeClass("hide");
    select("#lucescanción1").addClass("hide");
    select("#lucescanción2").addClass("hide");
  }

  if (!sonidoPlay()) {
    select("#lucescanción1").addClass("hide");
    select("#lucescanción2").addClass("hide");
    select("#lucescanción3").addClass("hide");
    flecha.style.opacity = 0;
  }
  
}

function fondoDisco() {
  let body = select("body");
  body.addClass("imagenFondo");
}

function aparecer() {
  select("#pj").removeClass("hide");
  select("#perchero").removeClass("hide");
  select("#dj").removeClass("hide");
  select("#flecha").removeClass("hide");
  flecha.style.opacity = 1;
  mezclarFlechas();
  cambiarFlecha(); 
  setInterval(cambiarFlecha, 700);
}

function keyPressed() {
  if (keyCode === LEFT_ARROW) {
    select("#pj").addClass("hide");
    select("#pasoW").addClass("hide");
    select("#pasoD").addClass("hide");
    select("#pasoS").addClass("hide");
    select("#pasoA").removeClass("hide");
  }

  if (keyCode === RIGHT_ARROW) {
    select("#pj").addClass("hide");
    select("#pasoW").addClass("hide");
    select("#pasoA").addClass("hide");
    select("#pasoS").addClass("hide");
    select("#pasoD").removeClass("hide");
  }

  if (keyCode === DOWN_ARROW) {
    select("#pj").addClass("hide");
    select("#pasoW").addClass("hide");
    select("#pasoD").addClass("hide");
    select("#pasoA").addClass("hide");
    select("#pasoS").removeClass("hide");
  }

  if (keyCode === UP_ARROW) {
    select("#pj").addClass("hide");
    select("#pasoS").addClass("hide");
    select("#pasoD").addClass("hide");
    select("#pasoA").addClass("hide");
    select("#pasoW").removeClass("hide");
  }

  if (key === " ") {
    if (sonido1.isPlaying() || sonido2.isPlaying() || sonido3.isPlaying()) {
      if (sonido1.isPlaying()) {
        cancion = 1;
        sonido1.stop();
      }
      if (sonido2.isPlaying()) {
        cancion = 2;
        sonido2.stop();
      }
      if (sonido3.isPlaying()) {
        cancion = 3;
        sonido3.stop();
      }
    } else {
      if (cancion === 1) sonido1.play();
      else if (cancion === 2) sonido2.play();
      else if (cancion === 3) sonido3.play();
    }
  }
}

function playSonido() {
  if (sonido1.isPlaying()) {
    sonido1.stop();
    sonido2.play();
    cancion = 2;
  } else if (sonido2.isPlaying()) {
    sonido2.stop();
    sonido3.play();
    cancion = 3;
  } else if (sonido3.isPlaying()) {
    sonido3.stop();
    sonido1.play();
    cancion = 1;
  } else {
    sonido1.play();
    cancion = 1;
  }
}
