let moscas = [];
let puntos = 0;
let nivel = 1;
let dificultad = "Fácil";
let sonido;
let extremasAtrapadas = 0;

function preload() {
  sonido = loadSound('sonidos/masca.mp4');
}
// Esta es la función que mueve a las moscas y permite darles click para que desaparezcan
function setup() {
  noCanvas();

  select('#titulo').addClass('estiloTitulo');
  select('#sapo').addClass('verde');
  select('#mosca1').addClass('shakeMosca');
  select('#mosca2').addClass('shakeMosca');
  select('#mosca3').addClass('shakeMosca');
  select('#mosca4').addClass('shakeMosca');
  select('#mosca5').addClass('shakeMosca');
  select('#mosca6').addClass('shakeMosca');

  for (let i = 1; i <= 6; i++) {
    let m = select('#mosca' + i);
    m.addClass('color-facil');
    m.mousePressed(() => atraparMosca(m));
    moscas.push(m);
  }

  select('#sapo').style('background-image', 'url(imagenes/rana1.png)');
  posicionInicialMoscas();

  frameRate(0.5);
}
// Esta es la función que los cambia de lugar para que no estén estáticas
function draw() {
  moscas.forEach(m => {
    if (m.elt.style.display !== 'none') {

      let w = (windowWidth <= 768 ? 40 : 60);
      let minY = 30;
      let maxY = windowHeight - (windowWidth <= 768 ? 180 : 220);

      m.size(w, w);
      m.position(random(0, windowWidth - w), random(minY, maxY));
    }
  });
}

// Esta es la función de la posición aleatoria de las moscas
function posicionInicialMoscas() {
  moscas.forEach(m => {
    let w = (windowWidth <= 768 ? 40 : 60); // 60px en PC — 40px en móvil - ajuste para media query
    let minY = 100;
    let maxY = windowHeight - (windowWidth <= 768 ? 180 : 220);

    m.size(w, w);
    m.position(random(0, windowWidth - w), random(minY, maxY));
  });
}


// Esta es la función para atrapar las moscas haciendo click sobre ellas, donde saque la lengua al atraparla haciendo sonido y sumando una mosca atrapada más al contador.
function atraparMosca(m) {
  m.hide();

  select('#sapo').style('background-image', 'url(imagenes/rana2.png)');

  setTimeout(() => {
    select('#sapo').style('background-image', 'url(imagenes/rana1.png)');
  }, 500);

  if (sonido && sonido.isLoaded()) {
    let r = random(0.8, 1.3);
    sonido.rate(r);
    sonido.play();
  }

  puntos++;
  actualizarHUD();

  animarLengua();

  setTimeout(() => {
    let w = 40;
    let minY = 80;
    let maxY = windowHeight - 200;
    m.position(random(0, windowWidth - w), random(minY, maxY));
    m.show();
  }, 900);

  if (puntos % 15 === 0) {
    nivel++;
    cambiarDificultad();
  }

  if (dificultad === "Extremo") {
    extremasAtrapadas++;

    if (extremasAtrapadas === 1) {
      mostrarBotonReinicio();
    }
  }
}

// Esta es la función que muestra actualizado cuántos puntos/moscas se van atrapando
function actualizarHUD() {
  select('#puntos').html('Moscas: ' + puntos);
}

// Esta es la función de cambio de dificultad
function cambiarDificultad() {
  if (nivel === 2) {
    dificultad = "Normal";
    frameRate(0.8);
    actualizarColorMoscas('normal');
  } else if (nivel === 3) {
    dificultad = "Difícil";
    frameRate(1.3);
    actualizarColorMoscas('dificil');
  } else if (nivel >= 4) {
    dificultad = "Extremo";
    frameRate(1.9);
    actualizarColorMoscas('extremo');
  }
  actualizarHUD();
}

// Esta es la función para correlacionar el color de las moscas según la dificultad en la que esté
function actualizarColorMoscas(etiqueta) {
  moscas.forEach(m => {

    m.removeClass('color-facil');
    m.removeClass('color-normal');
    m.removeClass('color-dificil');
    m.removeClass('color-extremo');

    if (etiqueta === 'normal') m.addClass('color-normal');
    else if (etiqueta === 'dificil') m.addClass('color-dificil');
    else if (etiqueta === 'extremo') m.addClass('color-extremo');
    else m.addClass('color-facil');
  });
}

// Esta es la función para realizar la animación de la lengua
function animarLengua() {
  let rana = select('#sapo');
  let lengua = createDiv('');
  lengua.addClass('lengua');
  rana.child(lengua);

  setTimeout(() => lengua.addClass('activa'), 10);
  setTimeout(() => lengua.remove(), 350);
}

// Esta es la función que muestra el botón de reinicio llegado a la dificultad máxima 
function mostrarBotonReinicio() {
  let boton = createButton('⟳');
  boton.id('boton-reinicio');
  boton.parent('hud');
  boton.mousePressed(() => reiniciarJuego());
}

// Esta es la función de comienzo nuevamente, reestablece hacia el principio de la experiencia
function reiniciarJuego() {
  puntos = 0;
  nivel = 1;
  dificultad = "Fácil";
  extremasAtrapadas = 0;

  actualizarHUD();
  actualizarColorMoscas('facil');
  frameRate(0.5);

  select('#boton-reinicio').remove();
}