let profes = [];
let sonidoFondo;
let volumen;
let muteado = true;

function preload() {
    sonidoFondo = loadSound('sound/intro.mp3');
}

function setup() {
  volumen = select('#volumen');
  volumen.mouseClicked(toggleVolume);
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

function draw() {}
