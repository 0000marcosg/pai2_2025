let tiempoRestante = 12;
let timerInterval;
let parejaIndex;
let sonido;

// referencia al popup
const popupInicio = document.getElementById('popup-inicio');
const botonCerrarPopup = document.getElementById('popup-cerrar');
let juegoIniciado = false;

function setup() {
  // cambia el color del fondo con una clase 
  select('body').addClass('colorFondo');

  // carga el sonido de fondo (espera al clic para reproducir)
  sonido = loadSound('sonidos/girlslikeyou.mp3', () => {
    sonido.setLoop(true);
  });

  // el sonido empieza al hacer clic x primera vez
  window.addEventListener('click', () => {
    if (sonido && sonido.isLoaded && sonido.isLoaded() && !sonido.isPlaying()) {
      sonido.play();
    }
  });
}

// sonidos de efectos
const audioRight = new Audio('sonidos/sonidoright.mp3');
const audioWrong = new Audio('sonidos/sonidowrong.mp3');
const audioClock = new Audio('sonidos/clock.mp3'); 

// elementos del html
const misterio = document.querySelectorAll('.misterio');
const mensaje = document.getElementById('contador');
const tiempoElemento = document.getElementById('time');
const barra = document.getElementById('barra-progreso');

// función para cerrar el popup y arrancar el juego
function cerrarPopupInicio() {
  if (popupInicio) {
    popupInicio.style.display = 'none';
  }
  if (!juegoIniciado) {
    juegoIniciado = true;
    iniciarJuego();
  }
}

if (botonCerrarPopup) {
  botonCerrarPopup.addEventListener('click', function (e) {
    e.stopPropagation();
    cerrarPopupInicio();
  });
}

if (popupInicio) {
  popupInicio.addEventListener('click', function (e) {
    // solo cerrar si se hace clic en el fondo oscuro, no foto
    if (e.target === popupInicio) {
      cerrarPopupInicio();
    }
  });
}

// inicio del juego
function iniciarJuego() {
  mensaje.textContent = '';
  tiempoRestante = 12;
  tiempoElemento.textContent = tiempoRestante;
  barra.style.width = '0%';

  parejaIndex = Math.floor(Math.random() * misterio.length);
  
  clearInterval(timerInterval);

  timerInterval = setInterval(() => {
    tiempoRestante--;
    tiempoElemento.textContent = tiempoRestante;

    let progreso = ((12 - tiempoRestante) / 12) * 100;
    barra.style.width = progreso + '%';

    if (tiempoRestante <= 0) {
      clearInterval(timerInterval);
      barra.style.width = '100%';
      mostrarSuperposicion('superposicionmal');
    }
  }, 1000);

  misterio.forEach((carta, index) => {
    carta.src = 'imagenes/misterio.png';
    carta.alt = 'carta oculta';
    carta.onclick = () => revisarCarta(index);
    carta.ontouchstart = () => revisarCarta(index);
  });
}

//  carta es correcta o no
function revisarCarta(index) {
  if (index === parejaIndex) {
    audioRight.currentTime = 0;
    audioRight.play();

    clearInterval(timerInterval);
    misterio[index].src = 'imagenes/pareja.png';
    misterio[index].alt = 'pareja';
    mostrarSuperposicion('superposicion', 'bien');
  } else {
    audioWrong.currentTime = 0;
    audioWrong.play();

    misterio[index].src = 'imagenes/roto.png';
    misterio[index].alt = 'carta rota';

    setTimeout(() => {
      misterio[index].src = 'imagenes/misterio.png';
      misterio[index].alt = 'carta oculta';
    }, 1000);
  }
}

// mostrar y ocultar los gifs
function mostrarSuperposicion(id, tipo) {
  const capa = document.getElementById(id);
  const gifMalo = document.getElementById('gif-incorrecto');
  const gifBueno = document.getElementById('gif-correcto');

  capa.style.display = 'flex';

  if (id === 'superposicionmal') {
    gifMalo.style.display = 'block';
    gifBueno.style.display = 'none';
    audioClock.currentTime = 0;
    audioClock.play().catch(err => console.warn('Error al reproducir sonido clock:', err));
  } else if (tipo === 'bien') {
    gifMalo.style.display = 'none';
    gifBueno.style.display = 'block';

    // cartel con tiempo q llevo encontrar
    const segundosUsados = 12 - tiempoRestante;
    const cartel = document.getElementById('cartel-tiempo');
    cartel.textContent = `¡Lo encontraste en ${segundosUsados} segundos!`;
    cartel.style.display = 'block';

    setTimeout(() => {
      cartel.style.display = 'none';
    }, 2000);
  }

  // oculta capa dsp de un rato y reinicia
  setTimeout(() => {
    capa.style.display = 'none';
    iniciarJuego();
  }, 2000);
}


