let profes = [];
let profesAtrapados = 0;
let centro = { x: 0, y: 0 };
let tolerancia = 8; // margen de grados para atrapar (en °)
let sonidoFondo, sonidoAcierto, sonidoError, sonidoAprobado, sonidoReprobado;
let sonidoReprobadoUsado = false;
let volumen;
let muteado = true;
let canvas;
let tiempo = 0;
let ultimaVez = 0;

function preload() {
  sonidoFondo = loadSound('sound/juego.mp3');
  sonidoAcierto = loadSound('sound/acierto.mp3');
  sonidoError = loadSound('sound/error.mp3');
  sonidoAprobado = loadSound('sound/aprobado.mp3');
  sonidoReprobado = loadSound('sound/reprobado.mp3');
  sonidoTimer = loadSound('sound/timer.mp3');
}

function setup() {
  angleMode(DEGREES);
  canvas = createCanvas(windowWidth, windowHeight);

  // Selecciono los personajes
  profes = selectAll('.profe');

  actualizarCentro();

  volumen = select('#volumen');
  volumen.mouseClicked(toggleVolume);

  ultimaVez = millis();
}

function actualizarCentro() {
  let compu = select(".compu");
  const rectanguloCompu = compu.elt.getBoundingClientRect();
  centro.x = rectanguloCompu.left + rectanguloCompu.width / 2;
  centro.y = rectanguloCompu.top + rectanguloCompu.height / 2;
}

// Si redimensiono la ventana, recalculás el centro
function windowResized() {
  actualizarCentro();
}

function draw() {
  actualizarEstadosVisuales();

  if (profesAtrapados < 5 && tiempo > 15000) {
    let reprobado = select(".reprobado");
    reprobado.addClass("mostrar");
    if (sonidoFondo) sonidoFondo.stop();
    if (sonidoTimer) sonidoTimer.stop();
    if (sonidoReprobado && !sonidoReprobado.isPlaying() && !sonidoReprobadoUsado) sonidoReprobado.play();
    sonidoReprobadoUsado = true;
  }

  if (profesAtrapados < 5 && tiempo < 15000) {
    let valorTiempo = actualizarTiempo();

    const elementoTimer = document.getElementById("timer");
    if (elementoTimer) {
      elementoTimer.textContent = valorTiempo;
    }

    if (tiempo > 10000) {
      if (elementoTimer) {
        elementoTimer.classList.add("peligro");
      }

      if (sonidoTimer && !sonidoTimer.isPlaying()) sonidoTimer.play();
    }
  }
}

function mouseClicked() {
  for (let profe of profes) {
    if (clickSobreProfe(profe)) {
      evaluarProfe(profe);
    }
  }
}

function clickSobreProfe(profe) {
  const rectangulo = profe.elt.getBoundingClientRect();
  const x = mouseX + canvas.elt.getBoundingClientRect().left;
  const y = mouseY + canvas.elt.getBoundingClientRect().top;

  return (x >= rectangulo.left && x <= rectangulo.right && y >= rectangulo.top && y <= rectangulo.bottom);
}

function esAlineado(profe) {
  const rectanguloCanvas = canvas.elt.getBoundingClientRect();
  const rectanguloProfe = profe.elt.getBoundingClientRect();

  let posicionX = rectanguloProfe.left + rectanguloProfe.width / 2 - rectanguloCanvas.left;
  let posicionY = rectanguloProfe.top + rectanguloProfe.height / 2 - rectanguloCanvas.top;

  let centroX = centro.x - rectanguloCanvas.left;
  let centroY = centro.y - rectanguloCanvas.top;

  let diferenciaX = posicionX - centroX;
  let diferenciaY = posicionY - centroY;

  let angulo = (atan2(diferenciaY, diferenciaX) + 360) % 360; // ángulo en grados
  let angulosClave = [0, 90, 180, 270];

  // Reviso si está en uno de las 4 angulos clave
  return angulosClave.some(anguloClave => abs(anguloClave - angulo) < tolerancia);
}

function evaluarProfe(profe) {
  const enLinea = esAlineado(profe);

  if (enLinea) {
    if (profe.hasClass("pausar")) {
      // Retoma trayectoria
      profe.removeClass("pausar");
      profesAtrapados = profesAtrapados - 1;
    } else {
      // Pauso animación
      profe.addClass("pausar");
      profesAtrapados = profesAtrapados + 1;
      if (sonidoAcierto) { sonidoAcierto.play() };

      if (profesAtrapados === 5) {
        let aprobado = select(".aprobado");
        aprobado.addClass("mostrar");
        if (sonidoFondo) sonidoFondo.stop();
        if (sonidoAprobado) sonidoAprobado.play();
      }
    }
  } else {
    if (sonidoError) { sonidoError.play() };
  }
}

function actualizarEstadosVisuales() {
  for (let profe of profes) {
    if (esAlineado(profe)) {
      profe.addClass("alineado");
    } else {
      profe.removeClass("alineado");
    }
  }
}

function toggleVolume() {
  userStartAudio().then(() => {
    muteado = !muteado;

    // Cambiamos icono
    if (muteado) {
      volumen.removeClass('fa-volume-up');
      volumen.addClass('fa-volume-off');

      if (sonidoFondo) { sonidoFondo.stop() };
    } else {
      volumen.removeClass('fa-volume-off');
      volumen.addClass('fa-volume-up');

      if (sonidoFondo) { sonidoFondo.loop() };
    }
  });
}

function actualizarTiempo() {
  let ahora = millis();

  tiempo += ahora - ultimaVez;
  ultimaVez = ahora;

  let segundos = floor(tiempo / 1000);
  let microSegundos = tiempo % 1000;
  let resultado = nf(segundos, 2) + "." + nf(microSegundos, 3);

  return resultado.slice(0, 5);
}
