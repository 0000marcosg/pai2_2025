document.addEventListener('DOMContentLoaded', () => {

  const pathname = window.location.pathname;
  let categoria = 'ciudad';

  if (pathname.includes('index')) {
    categoria = 'ciudad';
  } else if (pathname.includes('categoria2')) {
    categoria = 'naturaleza';
  } else if (pathname.includes('categoria3')) {
    categoria = 'mar';
  }

  document.body.setAttribute('data-categoria', categoria);

  const botones = Array.from(document.querySelectorAll('.boton-sonido'));
  if (!botones.length) return;

  function actualizarAnimacionFondo() {
    const cantidad = document.querySelectorAll('.boton-sonido.activo').length;
    const body = document.body;

    body.classList.remove('nivel-3', 'nivel-6', 'nivel-9');

    if (cantidad >= 9) {
      body.classList.add('nivel-9');
    } else if (cantidad >= 6) {
      body.classList.add('nivel-6');
    } else if (cantidad >= 3) {
      body.classList.add('nivel-3');
    }
  }

  function toggleVisual(boton) {
    boton.classList.toggle('activo');
    boton.setAttribute(
      'aria-pressed',
      boton.classList.contains('activo') ? 'true' : 'false'
    );
    actualizarAnimacionFondo();
  }

  botones.forEach(boton => {
    if (!boton.hasAttribute('tabindex')) boton.setAttribute('tabindex', '0');
    boton.setAttribute('role', 'button');
    boton.setAttribute(
      'aria-pressed',
      boton.classList.contains('activo') ? 'true' : 'false'
    );
  });
});

let sonidos = {};
let botones = [];

function preload() {
  botones = Array.from(document.querySelectorAll(".boton-sonido"));

  botones.forEach(boton => {
    let nombre = boton.querySelector("img").alt
      .toLowerCase()
      .replace(/ /g, "-");

    let archivo = `sonidos/${nombre}.mp3`;

    sonidos[nombre] = loadSound(
      archivo,
      null,
    );
  });
}

function setup() {
  noCanvas();

  botones = Array.from(document.querySelectorAll(".boton-sonido"));

  botones.forEach(boton => {
    let nombre = boton.querySelector("img").alt
      .toLowerCase()
      .replace(/ /g, "-");

    boton.addEventListener("click", (e) => {
      e.preventDefault();

      let sonido = sonidos[nombre];
      if (!sonido) return;

      boton.classList.toggle("activo");
      boton.setAttribute(
        "aria-pressed",
        boton.classList.contains("activo") ? "true" : "false"
      );

      if (boton.classList.contains("activo")) {
        if (!sonido.isPlaying()) sonido.loop();
      } else {
        if (sonido.isPlaying()) sonido.stop();
      }

      actualizarAnimaciones();
    });
  });
}

function actualizarAnimaciones() {
  const cantidad = document.querySelectorAll('.boton-sonido.activo').length;
  const body = document.body;

  body.classList.remove('nivel-3', 'nivel-6', 'nivel-9');

  if (cantidad >= 9) {
    body.classList.add('nivel-9');
  } else if (cantidad >= 6) {
    body.classList.add('nivel-6');
  } else if (cantidad >= 3) {
    body.classList.add('nivel-3');
  }
}