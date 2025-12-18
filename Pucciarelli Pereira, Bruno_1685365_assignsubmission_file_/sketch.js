// Variables y estados
let sonido1, sonido2, sonidoMurcielago;
let portada1, portada2;
let ozzyBoca;
let rotacion1 = 0;
let rotacion2 = 0;
let girando1 = false;
let girando2 = false;

let murcielago;
let murciX = 400;
let murciY = 200;

let ozzyActivo = false;
let contadorOzzy = 0;

let gotaSangre;
let gotaX = 400;
let gotaY = 200;

let ultimaPosGotaX = 400;
let ultimaPosGotaY = 200;
let tiempoUltimoMovimiento = 0;

let tiempoLlegadaMurci = 0;
let enDestinoMurci = false;

function preload() {
  sonido1 = loadSound("sonidos/soundozzy1.mp3");
  sonido2 = loadSound("sonidos/soundozzy2.mp3");
  sonidoMurcielago = loadSound("sonidos/soundbat.mp3");
}
function setup() {
  // Título
  select("body").addClass("colorFondo");
  select("#titulo").addClass("estiloTitulo");
  select("#titulo").html("Ozzy y el Murciélago");

  // Portadas de discos
  portada1 = createImg("imagenes/disco1.png");
  portada1.parent("uno");
  portada1.size(200, 200);
  portada1.id("portadaDisco1");
  portada1.mousePressed(alternarDisco1);

  portada2 = createImg("imagenes/disco2.png");
  portada2.parent("cuatro");
  portada2.size(200, 200);
  portada2.id("portadaDisco2");
  portada2.mousePressed(alternarDisco2);

  // Ozzy
  ozzyBoca = createImg("imagenes/ozzyabajo.png");
  ozzyBoca.parent("dos");
  ozzyBoca.size(750, 750); // Ozzy más grande en PC
  ozzyBoca.id("ozzyBoca");

  // Murciélago
  murcielago = createImg("imagenes/murcielagoder.png");
  murcielago.size(170, 100);
  murcielago.style("position", "absolute");
  murcielago.style("z-index", "10");
  murcielago.position(murciX, murciY);
  murcielago.addClass("murcielagoJugueton");

  // Gota
  gotaSangre = createImg("imagenes/gotasangre.png");
  gotaSangre.size(50, 50);
  gotaSangre.style("position", "absolute");
  gotaSangre.style("z-index", "9");
  gotaSangre.position(gotaX, gotaY);
  gotaSangre.show();

  // Activación de Ozzy al tocar su zona
  select("#dos").mousePressed(activarOzzy);

  // Botoneras
  const botonP1 = createImg("imagenes/playpauseblanco.png");
  botonP1.parent("#botonera1");
  botonP1.size(50, 50);
  botonP1.addClass("botonControl");
  botonP1.mousePressed(alternarDisco1);

  const botonA1 = createImg("imagenes/adelantarblanco.png");
  botonA1.parent("#botonera1");
  botonA1.size(50, 50);
  botonA1.addClass("botonControl");
  botonA1.mousePressed(() => {
    const nuevoTiempo = sonido1.currentTime() + 10;
    sonido1.jump(min(nuevoTiempo, sonido1.duration() - 0.1));
  });

  const botonP2 = createImg("imagenes/playpauseblanco.png");
  botonP2.parent("#botonera2");
  botonP2.size(50, 50);
  botonP2.addClass("botonControl");
  botonP2.mousePressed(alternarDisco2);

  const botonA2 = createImg("imagenes/adelantarblanco.png");
  botonA2.parent("#botonera2");
  botonA2.size(50, 50);
  botonA2.addClass("botonControl");
  botonA2.mousePressed(() => {
    const nuevoTiempo = sonido2.currentTime() + 10;
    sonido2.jump(min(nuevoTiempo, sonido2.duration() - 0.1));
  });
}
function draw() {
  // Rotación de portadas
  if (girando1) rotacion1 += 2;
  if (girando2) rotacion2 += 2;
  select("#portadaDisco1").style("transform", `rotate(${rotacion1}deg)`);
  select("#portadaDisco2").style("transform", `rotate(${rotacion2}deg)`);

  // Objetivo del murciélago (sigue la gota)
  const objetivoX = gotaX - 45;
  const objetivoY = gotaY - 45;

  murciX = lerp(murciX, objetivoX, 0.08);
  murciY = lerp(murciY, objetivoY, 0.08);
  murcielago.position(murciX, murciY);

  const distanciaMurci = dist(murciX, murciY, objetivoX, objetivoY);
  if (distanciaMurci < 5) {
    if (!enDestinoMurci) {
      enDestinoMurci = true;
      tiempoLlegadaMurci = millis();
    }
    if (millis() - tiempoLlegadaMurci > 500) {
      murcielago.attribute("src", "imagenes/murcielagocentro.png");
    }
  } else {
    enDestinoMurci = false;
    murcielago.attribute(
      "src",
      objetivoX > murciX
        ? "imagenes/murcielagoder.png"
        : "imagenes/murcielagoizq.png"
    );
  }

  // Lógica dinámica de Ozzy según posición de la gota
  const rectOzzy = document.getElementById("dos").getBoundingClientRect();
  const centroX = (rectOzzy.left + rectOzzy.right) / 2;
  const centroY = (rectOzzy.top + rectOzzy.bottom) / 2;
  const dx = gotaX - centroX;
  const dy = gotaY - centroY;

  if (ozzyActivo) {
    ozzyBoca.attribute("src", "imagenes/ozzyatrapamurcielago.png");
  } else {
    if (Math.abs(dx) < 50 && Math.abs(dy) < 50) {
      ozzyBoca.attribute("src", "imagenes/ozzyabajo.png");
    } else if (dy < -50) {
      ozzyBoca.attribute("src", "imagenes/ozzyarriba.png");
    } else if (Math.abs(dx) >= Math.abs(dy)) {
      ozzyBoca.attribute(
        "src",
        dx > 0
          ? "imagenes/ozzyatrapaderecha.png"
          : "imagenes/ozzyatrapaizquierda.png"
      );
    } else {
      ozzyBoca.attribute("src", "imagenes/ozzyabajo.png");
    }

    // Temporizador: vuelve abajo si no hay movimiento
    if (millis() - tiempoUltimoMovimiento > 2000) {
      ozzyBoca.attribute("src", "imagenes/ozzyabajo.png");
    }
  }

  // Detección de atrapada con umbral central
  if (!ozzyActivo) {
    const distGotaCentro = dist(gotaX, gotaY, centroX, centroY);
    if (distGotaCentro < 40) {
      activarOzzy();
    }
  }

  // Ciclo de atrapada y reset
  if (ozzyActivo) {
    contadorOzzy++;
    if (contadorOzzy === 1) select("#titulo").html("¡Ozzy lo atrapó!");
    if (contadorOzzy > 300) {
      // Reset estado
      ozzyActivo = false;
      contadorOzzy = 0;

      // Ozzy vuelve abajo
      ozzyBoca.attribute("src", "imagenes/ozzyabajo.png");

      // Reset posiciones y sprites del murciélago
      murciX = 400;
      murciY = 200;
      murcielago.position(murciX, murciY);
      murcielago.attribute("src", "imagenes/murcielagocentro.png");
      murcielago.show();
      murcielago.addClass("murcielagoJugueton");

      // Reset de la gota → reaparece acá
      gotaX = murciX + 15;
      gotaY = murciY + 15;
      gotaSangre.position(gotaX, gotaY);
      gotaSangre.show();

      // Limpiar estado de llegada del murciélago
      enDestinoMurci = false;
      tiempoLlegadaMurci = 0;

      // Título vuelve al estado inicial
      select("#titulo").html("Ozzy y el Murciélago");
    }
  }
}
function mousePressed() {
  const ev = window.event;
  const clientX = ev ? ev.clientX : mouseX;
  const clientY = ev ? ev.clientY : mouseY;

  gotaX = clientX + window.scrollX - 15;
  gotaY = clientY + window.scrollY - 15;
  gotaSangre.position(gotaX, gotaY);
  gotaSangre.show();

  // Registrar último movimiento para el temporizador
  ultimaPosGotaX = gotaX;
  ultimaPosGotaY = gotaY;
  tiempoUltimoMovimiento = millis();

  // Dirección del murciélago según objetivo inmediato
  const objetivoX = gotaX - 45;
  murcielago.attribute(
    "src",
    objetivoX > murciX
      ? "imagenes/murcielagoder.png"
      : "imagenes/murcielagoizq.png"
  );

  // Atrapada en click solo si se hace dentro de la “boca” (zona central)
  const rectOzzy = document.getElementById("dos").getBoundingClientRect();
  const centroX = (rectOzzy.left + rectOzzy.right) / 2;
  const centroY = (rectOzzy.top + rectOzzy.bottom) / 2;
  const distClickCentro = dist(clientX, clientY, centroX, centroY);

  if (distClickCentro < 40 && !ozzyActivo) {
    activarOzzy();
  }
}

function activarOzzy() {
  ozzyActivo = true;
  contadorOzzy = 0;

  ozzyBoca.attribute("src", "imagenes/ozzyatrapamurcielago.png");
  gotaSangre.hide();
  murcielago.removeClass("murcielagoJugueton");
  murcielago.hide();

  if (sonidoMurcielago && sonidoMurcielago.isLoaded()) {
    sonidoMurcielago.play();
    setTimeout(() => {
      sonidoMurcielago.play();
    }, sonidoMurcielago.duration() * 1000 + 100);
  }
}

function alternarDisco1() {
  if (sonido1.isPlaying()) {
    sonido1.pause();
    girando1 = false;
  } else {
    sonido1.play();
    girando1 = true;
  }
}

function alternarDisco2() {
  if (sonido2.isPlaying()) {
    sonido2.pause();
    girando2 = false;
  } else {
    sonido2.play();
    girando2 = true;
  }
}
