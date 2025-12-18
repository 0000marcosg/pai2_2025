const FLOWER_START = 2;
const FLOWER_END = 21;
const TREE_BIGS = [1, 2];
const TREE_SMALLS = [3, 4];

// aca guardamos los elementos
let flowerImgs = [];
let treeImgs = {};
let plants = [];

let firstClickDone = false;   // para saber si se hizo el primer click 
let currentTool = 'flower';   // herramienta que estamos usando: flor o arbol
let canvasEl;                 // el canvas de p5

// sonidos
let soundPop, soundArbol, soundFoto, soundReinicio;

// cargamos todas las imagenes y sonidos antes de arrancar
function preload() {
  // flores
  for (let i = FLOWER_START; i <= FLOWER_END; i++) {
    flowerImgs.push(loadImage(`img/flor${i}.png`));
  }

  // arboles
  for (let t = 1; t <= 4; t++) {
    treeImgs[`arbol${t}`] = loadImage(`img/arbol${t}.png`);
  }

  // sonidos, por las dudas con try/catch si no estan
  try {
    soundPop = loadSound('sonidos/pop.mp3');
    soundArbol = loadSound('sonidos/arbolito.mp3');
    soundFoto = loadSound('sonidos/foto.mp3');
    soundReinicio = loadSound('sonidos/reinicio.mp3');
  } catch(e){}
}

// configuracion inicial
function setup() {
  // creamos el canva y lo ponemos dentro del div
  canvasEl = createCanvas(windowWidth, windowHeight);
  canvasEl.parent('garden-container');
  imageMode(CENTER); // dibujar desde el centro

  setupToolbarControls(); // dejamos los botones listos

  // primer click para ocultar pantalla de titulo
  document.addEventListener('click', firstClickHandler, {capture:true, once:true});
}

// loop de dibujo
function draw() {
  background(245,255,245); // fondo verde clarito

  // ordenamos las plantas paea que queden con profundidad
  plants.sort((a,b)=>a.z-b.z);

  // dibujamos todas
  for (let p of plants) {
    image(p.img, p.x, p.y, p.w, p.h);
  }
}

function windowResized(){ 
  resizeCanvas(windowWidth, windowHeight); 
}

// primer click sacamos titulo y mostramos toolbar
function firstClickHandler() {
  document.getElementById('title-screen').classList.add('hidden');
  document.getElementById('toolbar').classList.remove('hidden');
  firstClickDone = true;
}

// cuando el user hace click
function mousePressed() {
  const tb = document.getElementById('toolbar');
  const r = tb.getBoundingClientRect();

  // si clickeo sobre la barra no hacemos nada
  if (mouseX>=r.left && mouseX<=r.right && mouseY>=r.top && mouseY<=r.bottom) return;
  
  // si no hizo el primer click no hacemos nada
  if (!firstClickDone) return;

  // creamos la planta donde clickeo
  createPlantAt(mouseX, mouseY);
}

// aca creamos la planta segun la herramienta
function createPlantAt(px, py) {
  let img, w, h;

  if (currentTool === 'flower') {
    img = random(flowerImgs);
    w = random(250,350);
    h = img.height/img.width * w;
    if (soundPop) soundPop.play();
  }

  else if (currentTool === 'tree-big') {
    const pick = Math.round(random(TREE_BIGS[0], TREE_BIGS[1]));
    img = treeImgs[`arbol${pick}`];
    w = random(900,1300);   // arbol grande
    h = img.height/img.width * w;
    if (soundArbol) soundArbol.play();
  }

  else if (currentTool === 'tree-small') {
    const pick = Math.round(random(TREE_SMALLS[0], TREE_SMALLS[1]));
    img = treeImgs[`arbol${pick}`];
    w = random(380,520);    // arbol chico
    h = img.height/img.width * w;
    if (soundArbol) soundArbol.play();
  }

  // altura z para darle profundidad random
  const z = 10 + random(0,10);

  // guardamos la planta
  plants.push({img, x:px, y:py, w, h, z});
}

// aca configuramos los botones de la toolbar
function setupToolbarControls() {
  const f = document.getElementById('flower-btn');
  const tb = document.getElementById('tree-big-btn');
  const ts = document.getElementById('tree-small-btn');
  const r = document.getElementById('reset-btn');
  const s = document.getElementById('screenshot-btn');

  // funcion para limpiar el estado activo de los botones
  const clear = ()=>document.querySelectorAll('.tool-btn').forEach(b=>b.classList.remove('active'));

  // boton flor
  f.onclick = e=>{e.stopPropagation(); currentTool='flower'; clear(); f.classList.add('active');};

  // boton arbol grande
  tb.onclick = e=>{e.stopPropagation(); currentTool='tree-big'; clear(); tb.classList.add('active');};

  // boton arbol chiquito
  ts.onclick = e=>{e.stopPropagation(); currentTool='tree-small'; clear(); ts.classList.add('active');};

  // boton reiniciar todo
  r.onclick = e=>{
    e.stopPropagation();
    plants = [];               // borramos todas las plantas
    if (soundReinicio) soundReinicio.play(); // sonido
  };

  // boton captura de pantalla
  s.onclick = e=>{
    e.stopPropagation();
    if (soundFoto) soundFoto.play(); // sonido
    saveCanvasAsPNG();               // guardamos imagen
  };
}

// guarda la imagen del jardin, puro JS y p5.js, nada raro
// sacamos los pixeles y armamos un link para que el usuario lo pueda descargar
function saveCanvasAsPNG() {
  const url = canvasEl.elt.toDataURL("image/png"); // sacamos los pixeles del canvas
  const a = document.createElement("a");           // creamos un link
  a.href = url;
  a.download = "jardin-infinito.png";             // le ponemos nombre al archivo
  a.click();                                      // click automatico para descargar
}