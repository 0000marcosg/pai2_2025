let sonidos = {};
let nombres = ['aplausos', 'pajaro', 'inhodoro', 'viento', 'secamanos', 'sacapuntas', 'impresora', 'escaleras', 'silla', 'cantina', 'canilla', 'mouse', 'reir', 'llorar', 'trincheta'];
let sonidoObjetivo = null;
let sonidoActual = null;
let ronda = 0; 

function preload() {
  sonidos.aplausos = loadSound('sonidos/aplausos.mp3');
  sonidos.pajaro = loadSound('sonidos/pajaro.mp3');
  sonidos.inhodoro = loadSound('sonidos/inhodoro.mp3');
  sonidos.viento = loadSound('sonidos/viento.mp3');
  sonidos.secamanos = loadSound('sonidos/secamanos.mp3');
  sonidos.sacapuntas = loadSound('sonidos/sacapuntas.mp3');
  sonidos.impresora = loadSound('sonidos/impresora.mp3');
  sonidos.escaleras = loadSound('sonidos/escaleras.mp3');
  sonidos.silla = loadSound('sonidos/silla.mp3');
  sonidos.cantina = loadSound('sonidos/cantina.mp3');
  sonidos.canilla = loadSound('sonidos/canilla.mp3');
  sonidos.mouse = loadSound('sonidos/mouse.mp3');
  sonidos.reir = loadSound('sonidos/reir.mp3');
  sonidos.llorar = loadSound('sonidos/llorar.mp3');
  sonidos.trincheta = loadSound('sonidos/trincheta.mp3');
  sonidos.correcto = loadSound('sonidos/correcto.mp3');
}

function setup() {
  noCanvas(); 

  let flecha = select('#flecha');
  let botonInicio = select('#botoninicio');
  let contenedorImagenes = select('#imagenes');
  let cuenta = select('#cuenta');

  contenedorImagenes.hide();
  cuenta.hide();

  botonInicio.mousePressed(() => {
  flecha.hide();
  botonInicio.hide();
  select('#subirvolumen').hide();
  cuenta.show();

  setTimeout(() => {
    cuenta.hide();
    contenedorImagenes.show();
    nuevaRonda();
  }, 3000);
 });

  

  nombres.forEach(nombre => {
    let imagen = select('#' + nombre);
    imagen.mousePressed(() => verificar(nombre, imagen));
  });
}

function reproducirSonido(nombre) {
  if (sonidoActual) {
    sonidoActual.stop();
  }
  sonidoActual = sonidos[nombre];
  sonidoActual.play();
}

function nuevaRonda() {
  if (ronda === 0) {
    sonidoObjetivo = 'aplausos';
  } else if (ronda === 1) {
    sonidoObjetivo = 'pajaro';
  } else {
    sonidoObjetivo = random(nombres);
  }
  
  reproducirSonido(sonidoObjetivo);
  reordenarImagenes();
  ronda++;
}

function verificar(nombre, imagen) {
  if (nombre === sonidoObjetivo) {
    sonidos.correcto.play();
    imagen.style('transform', 'scale(1.2)');
    setTimeout(() => {
      imagen.style('transform', 'scale(1)');
      nuevaRonda();
    }, 1200);
  } else {
    imagen.addClass('error');
    setTimeout(() => imagen.removeClass('error'), 400);
  }
}

function reordenarImagenes() {
  nombres.forEach(nombre => {
    let img = select('#' + nombre);
    let x = random(0, windowWidth - img.width);
    let y = random(0, windowHeight - img.height);
    img.position(x, y);
  });
}