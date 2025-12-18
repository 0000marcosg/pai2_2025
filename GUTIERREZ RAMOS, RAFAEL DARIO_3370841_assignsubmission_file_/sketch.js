/* tamaños base */
const anchoPajaro = 80; // Tamaño del pájaro en px  
const sueloTope   = 442;  // Altura fija donde empieza el suelo (desde abajo)
let   sueloAlto   = 960;   // Cuánto ocupa visualmente el suelo hacia abajo

/* imágenes y sonido */
let imgPajaro, imgN1, imgN2, imgN3, imgN4, imgArbol, imgPlanta, imgSuelo, sonidoFoto;

/* estado de juego */
let jugando = false;
let puntaje = 0;  // acumula los puntos
let tiempo  = 60; // tiempo inicial (segundos)
let pasados = 0;  // para saber cuántos segundos transcurrieron
let marca   = 0;

/* pájaro */
let px = 0, py = 0; // Posición actual
let tx = 0, ty = 0;  // Posición destino
let vel = 260;  // Velocidad en píxeles por segundo
const cada   = 10;  // Cada cuántos segundos acelera
const factor = 1.25;  // Aceleración que se multiplicara pasado los seg

/* HUD */
let barraEl, tiempoEl, puntajeEl, inicioEl, finEl, ultimoEl, playImgEl, btnJugarEl, btnReiniciarEl;

/* ARBOLES y PLANTAS */
let arboles = [
  { x: 0.06, abajo: 20, ancho: 380 },
  { x: 0.32, abajo: 6,  ancho: 440 },
  { x: 0.62, abajo: 4,  ancho: 400 },
  { x: 0.86, abajo: 26, ancho: 360 },
];
let plantas = [
  { x: 0.14, abajo: 50, ancho: 115 },
  { x: 0.44, abajo: 51, ancho: 110 },
  { x: 0.55, abajo: 42, ancho: 110 },
  { x: 0.74, abajo: 52, ancho: 110 },
  { x: 0.92, abajo: 45, ancho: 110 },
];

/* preload y setup */
function preload(){
  imgPajaro = loadImage('imagenes/pajaro.png');
  imgN1     = loadImage('imagenes/nube1.png');
  imgN2     = loadImage('imagenes/nube2.png');
  imgN3     = loadImage('imagenes/nube3.png');
  imgN4     = loadImage('imagenes/nube4.png');
  imgArbol  = loadImage('imagenes/arbol.png');
  imgPlanta = loadImage('imagenes/planta.png');
  imgSuelo  = loadImage('imagenes/suelo.png');
  sonidoFoto = loadSound('imagenes/sonido-camara.mp3'); // sonido al tocar pajaro
}

function setup(){
  createCanvas(windowWidth, windowHeight);

  barraEl        = select('#barra');
  tiempoEl       = select('#tiempoTexto');
  puntajeEl      = select('#puntajeTexto');
  inicioEl       = select('#inicio');
  finEl          = select('#fin');
  ultimoEl       = select('#ultimoPuntaje');
  playImgEl      = select('#playImg');
  btnJugarEl     = select('#btnJugar');
  btnReiniciarEl = select('#btnReiniciar');

  // Mostrar último puntaje guardado en localStorage
  const ultimo = Number(localStorage.getItem('ultimoPuntaje') || 0);
  if (ultimoEl) ultimoEl.html(String(ultimo));

  // Botones para iniciar o reiniciar
  if (playImgEl)      playImgEl.mousePressed(iniciarJuego);
  if (btnJugarEl)     btnJugarEl.mousePressed(iniciarJuego);
  if (btnReiniciarEl) btnReiniciarEl.mousePressed(volverAlInicio);

  // Poner pájaro en posición inicial
  ponerPajaroInicio();
  // Refrescar números del HUD
  actualizarHUD();
}

function windowResized(){
  resizeCanvas(windowWidth, windowHeight);
  limitarPajaro();  // para que no quede por debajo del suelo
}

/* draw */
function draw(){
  background('#3ea6ff');

  if (imgN1){ let a=800, h=a*(imgN1.height/imgN1.width); image(imgN1, width*0.02, height*0.08,  a, h); }
  if (imgN2){ let a=630, h=a*(imgN2.height/imgN2.width); image(imgN2, width*0.30, height*-0.22, a, h); }
  if (imgN3){ let a=960, h=a*(imgN3.height/imgN3.width); image(imgN3, width*0.42, height*-0.32, a, h); }
  if (imgN4){ let a=780, h=a*(imgN4.height/imgN4.width); image(imgN4, width*0.62, height*0.22,  a, h); }

  const yTopSuelo = height - sueloTope; // dónde empieza el suelo
  if (imgSuelo){
    const esc = sueloAlto / imgSuelo.height;  // escala para que tenga altura deseada
    const wT  = imgSuelo.width * esc;
    const hT  = imgSuelo.height * esc;
    for (let x=0; x<width + wT; x+=wT){
      image(imgSuelo, x, yTopSuelo, wT, hT);
    }
  }

  // árboles
  if (imgArbol){
    for (let i=0; i<arboles.length; i++){
      const a = arboles[i];
      const w = a.ancho, h = w*(imgArbol.height/imgArbol.width);
      const x = a.x*width - w/2;
      const y = (height - a.abajo) - h;
      image(imgArbol, x, y, w, h);
    }
  }

  // plantas
  if (imgPlanta){
    for (let i=0; i<plantas.length; i++){
      const p = plantas[i];
      const w = p.ancho, h = w*(imgPlanta.height/imgPlanta.width);
      const x = p.x*width - w/2;
      const y = (height - p.abajo) - h;
      image(imgPlanta, x, y, w, h);
    }
  }

  // lógica de juego
  if (jugando){
    if (millis() - marca >= 1000){ // Control del contador 1 seg = 1000 ms
      marca = millis();
      tiempo--; // descontamos 1 segundo
      pasados++;  // sumamos cuántos segundos pasaron
      if (pasados % cada === 0) vel *= factor;  // acelera
      if (tiempo <= 0) terminarJuego(); // llegó a 0 termina
      actualizarHUD();
    }
    moverPajaro();
  }

  // pájaro
  if (imgPajaro){
    const hP = anchoPajaro * (imgPajaro.height / imgPajaro.width);
    image(imgPajaro, px, py, anchoPajaro, hP);
  }
}

/*  Pájaro (movimiento) */
function ponerPajaroInicio(){
  px = width * 0.35;
  py = height * 0.28;
  nuevoDestino();
}

function limitarPajaro(){ // Así no se mete en el suelo
  if (!imgPajaro) return;
  const hP = anchoPajaro * (imgPajaro.height / imgPajaro.width);
  const maxY = (height - sueloTope) - hP - 20;
  px = constrain(px, 0, width - anchoPajaro);
  py = constrain(py, 0, Math.max(0, maxY));
}

function nuevoDestino(){
  if (!imgPajaro) return;
  const margen = 20;
  const hP = anchoPajaro * (imgPajaro.height / imgPajaro.width);
  const maxY = (height - sueloTope) - hP - margen;
  const maxX = width - anchoPajaro - margen;
  tx = random(margen, Math.max(0, maxX));
  ty = random(margen, Math.max(0, maxY));
}

function moverPajaro(){
  const dt = deltaTime / 1000; // deltaTime viene en ms, lo pasamos a seg
  const dx = tx - px, dy = ty - py;
  const dist = Math.hypot(dx, dy);
  if (dist < 4){
     nuevoDestino();
      return;
    }
  px += (dx/dist) * vel * dt;
  py += (dy/dist) * vel * dt;
}

/* Interacción (click para sumar puntos y que se mueva) */
function mousePressed(){
  if (!jugando) return;

  const hP = anchoPajaro * (imgPajaro.height / imgPajaro.width);
  const dentro =
    mouseX >= px && mouseX <= px + anchoPajaro &&
    mouseY >= py && mouseY <= py + hP;

  if (dentro){
    puntaje += 100;
    sonidoFoto.stop();
    sonidoFoto.play();
    actualizarHUD();
    nuevoDestino();
  }
}

/* Pantallas y HUD */
function iniciarJuego(){
  if (jugando) return;
  if (inicioEl) inicioEl.removeClass('visible');
  if (barraEl)  barraEl.removeClass('oculto');
  document.body.classList.add('jugando');

  puntaje = 0;
  tiempo = 60;
  pasados = 0;
  vel = 260;
  marca = millis();

  ponerPajaroInicio();
  actualizarHUD();
  jugando = true;
}

function terminarJuego(){
  jugando = false;
  document.body.classList.remove('jugando');
  if (barraEl) barraEl.addClass('oculto');

  localStorage.setItem('ultimoPuntaje', String(puntaje)); // Guardar puntaje final

  const pf = select('#puntajeFinal');
  pf.html(String(puntaje));
  finEl.addClass('visible');
}

function volverAlInicio(){
  if (finEl) finEl.removeClass('visible');
  if (inicioEl) inicioEl.addClass('visible');
  const ultimo = Number(localStorage.getItem('ultimoPuntaje') || 0);
  if (ultimoEl) ultimoEl.html(String(ultimo));
  ponerPajaroInicio();
  actualizarHUD();
}

function actualizarHUD(){
  const mm = String(Math.floor(tiempo/60)).padStart(2,'0');
  const ss = String(tiempo%60).padStart(2,'0');
  if (tiempoEl) tiempoEl.html(`${mm}:${ss}`);
  if (puntajeEl) puntajeEl.html(String(puntaje));
}


document.body.classList.add('jugando');
document.body.classList.remove('jugando');