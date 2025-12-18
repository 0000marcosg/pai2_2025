let cuadrados = [];
let diferente = -1;
let puntos = 0;
let juegoTerminado = false;
let cartel;
let sonido;

/*/////GENERALES////////////////////////////////////////////////////////////////////*/
function setup() {
  sonido = loadSound('sonidos/track.mp3');

  select('#titulo').addClass('estiloTitulo');
  select('#sonido').mousePressed(playSonido).addClass('color');

  cartel = select('#cartel');
  cartel.removeClass('mostrar');

  cuadrados = selectAll('.tablero > div');
  cuadrados.forEach((c, i) => {
    c.mousePressed(() => apretar(i));
  });

  nuevaRonda();
}

/*/////RONDA////////////////////////////////////////////////////////////////////*/
function nuevaRonda() {
  juegoTerminado = false;
  cartel.removeClass('mostrar');

  const hue = int(random(360));
  const sat = 58;
  const L1 = 62;
  const L2 = 58;
  const base = `hsl(${hue} ${sat}% ${L1}%)`;
  const casi = `hsl(${hue} ${sat}% ${L2}%)`;

  cuadrados.forEach(c => c.style('background-color', base));
  diferente = int(random(cuadrados.length));
  cuadrados[diferente].style('background-color', casi);

  select('#puntos').html('Puntos: ' + puntos);
}

function apretar(i) {
  if (juegoTerminado) return;

  if (i === diferente) {
    puntos++;
    nuevaRonda();

  } else {
    juegoTerminado = true;
    cartel.addClass('mostrar');
    select('#puntos').html('¡Perdiste! Puntos: ' + puntos);
    puntos = 0;
  }
}

/*/////SONIDO////////////////////////////////////////////////////////////////////*/
function playSonido() {
  const emojisonido = select('#sonido');

  if (sonido.isPlaying()) {
    sonido.stop();
    emojisonido.html('🔇')
  } else {
    sonido.play();
    emojisonido.html('🔊')
  }
}