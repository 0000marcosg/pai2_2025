let sonidos = [];
let imagenes = [];
let sonidoActual = null;

function preload() {
  for (let i = 1; i <= 13; i++) {
    sonidos[i] = loadSound(`./sonidos/Sonido${i}.mp3`);
    imagenes[i] = `./imagenes/imagen${i}.jpg`;
  }
}

function setup() {
  for (let i = 1; i <= 13; i++) {
    let boton = select('#piso' + i);
    boton.mousePressed(() => seleccionarPiso(i));
  }
}

function seleccionarPiso(num) {

  // Ocultar el cartel inicial
  select('#pantalla-lateral').hide();

  // Detener sonido anterior
  if (sonidoActual && sonidoActual.isPlaying()) {
    sonidoActual.stop();
  }

  // Reproducir sonido nuevo
  sonidoActual = sonidos[num];
  sonidoActual.play();

  // Activar botón
  for (let i = 1; i <= 13; i++) {
    select('#piso' + i).removeClass('activo');
  }
  select('#piso' + num).addClass('activo');

  // Cambiar texto pantalla
  select('#pantalla').html(num);

  // Transición real entre imágenes
  let fondo = select('#fondo');

  fondo.style('opacity', '0');  // fade out

  setTimeout(() => {
    fondo.style('background-image', `url('${imagenes[num]}')`);
    fondo.style('opacity', '1'); // fade in
  }, 300);
}

function draw() {}
