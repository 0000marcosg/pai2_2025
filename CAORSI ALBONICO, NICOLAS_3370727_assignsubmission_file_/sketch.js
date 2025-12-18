let imgSanguche, imgHormiga, sonidoExplosion, imgMigaja;
let botonImg; 

let modoActivo = false;
let contador = 0;
let velocidad = 2;
let intervalo;
let detenerTodo = false;

let hormiga1, hormiga2, hormiga3, hormiga4, hormiga5;
let hormiga1X, hormiga1Y;
let hormiga2X, hormiga2Y;
let hormiga3X, hormiga3Y;
let hormiga4X, hormiga4Y;
let hormiga5X, hormiga5Y;

function preload() {
  imgSanguche = loadImage('img/imagen1.png');
  imgHormiga = loadImage('img/imagen2.gif');
  imgMigaja = loadImage('img/migajas.png');
  sanguchetapado = loadImage('img/sanguchetapado.png');
  sonidoExplosion = loadSound('sounds/explosion.wav');
  sonidoAmbiente = loadSound('sounds/ambiente.mp3');
}

function setup() {
  const canvas = createCanvas(windowWidth, windowHeight);
  canvas.parent('juego');
  imageMode(CENTER);

 
  botonImg = createImg('img/sanguchetapado.png', 'sanguche');  
  botonImg.class('sanguche');
  botonImg.mousePressed(inicio);
}

function draw() {
  clear();

  let contadorElemento = select('#contador');
  contadorElemento.html('Hormigas eliminadas: ' + contador);

  if (modoActivo && !detenerTodo) {
    moverHormiga(hormiga1, 1);
    moverHormiga(hormiga2, 2);
    moverHormiga(hormiga3, 3);
    moverHormiga(hormiga4, 4);
    moverHormiga(hormiga5, 5);
  }
}


// posición del sánguche

function getPosSanguche() {
  const rect = botonImg.elt.getBoundingClientRect();
  return {
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2
  };
}


// explosión
function crearExplosion(x, y) {
  const explosion = document.createElement("img");
  explosion.src = "img/boom.png";
  explosion.classList.add("explosion");

  explosion.style.position = "absolute";
  explosion.style.width = "80px";
  explosion.style.height = "80px";
  explosion.style.pointerEvents = "none";
  explosion.style.zIndex = "9999";

  explosion.style.left = (x - 40) + "px";
  explosion.style.top = (y - 40) + "px";

  document.body.appendChild(explosion);

  setTimeout(() => {
    explosion.remove();
  }, 300);
}

//mover hormigas
function moverHormiga(hormiga, numero) {
  if (hormiga == null) return;

  let x, y;
  if (numero === 1) { x = hormiga1X; y = hormiga1Y; }
  else if (numero === 2) { x = hormiga2X; y = hormiga2Y; }
  else if (numero === 3) { x = hormiga3X; y = hormiga3Y; }
  else if (numero === 4) { x = hormiga4X; y = hormiga4Y; }
  else { x = hormiga5X; y = hormiga5Y; }

  // que las hormigas tengan de target al sánguche
  let target = getPosSanguche();
  let dx = target.x - x;
  let dy = target.y - y;
  let distancia = dist(x, y, target.x, target.y);

  // acá las hormigas miran al sánguche
  let angulo = atan2(dy, dx);
  let grados = degrees(angulo) + 90;
  hormiga.style('transform', 'rotate(' + grados + 'deg)');

  // Movimiento hacia el sanguche
  if (distancia > 5) {
    x += (dx / distancia) * velocidad;
    y += (dy / distancia) * velocidad;
    hormiga.position(x, y);

    if (numero === 1) { hormiga1X = x; hormiga1Y = y; }
    else if (numero === 2) { hormiga2X = x; hormiga2Y = y; }
    else if (numero === 3) { hormiga3X = x; hormiga3Y = y; }
    else if (numero === 4) { hormiga4X = x; hormiga4Y = y; }
    else { hormiga5X = x; hormiga5Y = y; }

  } else {
    detenerTodo = true;
    clearInterval(intervalo);
    desactivarClicksHormigas();
    // fade out
  sonidoAmbiente.setVolume(0, 0.5);  // baja a 0 en medio segundo

    // se comen el sánguche
    botonImg.attribute("src", "img/migajas.png");
  }
}


function inicio() {
  // Mostrar contador
  select('#contador').style('display', 'block');

  // destapar el sánguche
  botonImg.attribute("src", "img/imagen1.png");

  // fade in
  sonidoAmbiente.setVolume(1, 0.5);

  // Activar música
  if (!sonidoAmbiente.isPlaying()) {
    sonidoAmbiente.loop();
  }

  // Reiniciar
  if (detenerTodo) {
    reiniciarJuego();
  }

  // Comenzar el juego si no está activo
  if (!intervalo) {
    modoActivo = true;
    intervalo = setInterval(crearHormigas, 1000);
  }
}


//crear 5 hormigas individuales
function crearHormigas() {
  velocidad += 0.05;

  if (hormiga1 == null) {
    let p = bordeAleatorio();
    hormiga1X = p.x; hormiga1Y = p.y;
    hormiga1 = crearHormigaEn(p.x, p.y);
  }

  if (hormiga2 == null) {
    let p = bordeAleatorio();
    hormiga2X = p.x; hormiga2Y = p.y;
    hormiga2 = crearHormigaEn(p.x, p.y);
  }

  if (hormiga3 == null) {
    let p = bordeAleatorio();
    hormiga3X = p.x; hormiga3Y = p.y;
    hormiga3 = crearHormigaEn(p.x, p.y);
  }

  if (hormiga4 == null) {
    let p = bordeAleatorio();
    hormiga4X = p.x; hormiga4Y = p.y;
    hormiga4 = crearHormigaEn(p.x, p.y);
  }

  if (hormiga5 == null) {
    let p = bordeAleatorio();
    hormiga5X = p.x; hormiga5Y = p.y;
    hormiga5 = crearHormigaEn(p.x, p.y);
  }
}

//las hormigas aparecen en los bordes
function bordeAleatorio() {
  let borde = floor(random(4));
  let x, y;

  if (borde === 0) { x = random(width); y = -100; }
  else if (borde === 1) { x = random(width); y = height + 100; }
  else if (borde === 2) { x = -100; y = random(height); }
  else { x = width + 100; y = random(height); }

  return { x, y };
}


//que spawneen las hormigas
function crearHormigaEn(x, y) {
  const img = createImg('img/imagen2.gif', 'hormiga');
  img.class('hormiga');
  img.position(x, y);

  //acá tomamos la posición de las hormigas para añadir los efectos
  img.mousePressed(function () {
    let rect = img.elt.getBoundingClientRect();
    let realX = rect.left + rect.width / 2;
    let realY = rect.top + rect.height / 2;

    crearExplosion(realX, realY);
    sonidoExplosion.play();

    img.remove();
   //acá se liberan los slots de las hormigas para que puedan aparecer más
    if (hormiga1 === img) hormiga1 = null;
    else if (hormiga2 === img) hormiga2 = null;
    else if (hormiga3 === img) hormiga3 = null;
    else if (hormiga4 === img) hormiga4 = null;
    else if (hormiga5 === img) hormiga5 = null;

    contador++;
  });

  return img;
}


//reinicio
function reiniciarJuego() {
  if (hormiga1) hormiga1.remove();
  if (hormiga2) hormiga2.remove();
  if (hormiga3) hormiga3.remove();
  if (hormiga4) hormiga4.remove();
  if (hormiga5) hormiga5.remove();

  hormiga1 = hormiga2 = hormiga3 = hormiga4 = hormiga5 = null;

  contador = 0;
  velocidad = 2;
  detenerTodo = false;
  modoActivo = false;

  clearInterval(intervalo);
  intervalo = null;
}

// que las hormigas ya no sean clickleables 
function desactivarClicksHormigas() {
  let todas = [hormiga1, hormiga2, hormiga3, hormiga4, hormiga5];
  for (let h of todas) {
    if (h) {
      h.elt.style.pointerEvents = "none";
    }
  }
}