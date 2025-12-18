
let estado = 'mirar'; 
let cx, cy, radioCabeza, radioBoca, radioGlobo, globoMax, explotaEn;
let canvasExpandido = false;
let sonidoInflar, sonidoExplotar;
let audioInicializado = false;


function setup(){
  const contenedor = select('#p5-holder'); 
  createCanvas(contenedor.elt.clientWidth, contenedor.elt.clientHeight).parent(contenedor); 
  iniciarEscena(); 
  noStroke();
  
  // Carga de los sonidos con p5.sound
  sonidoInflar = loadSound('audio/Inflar.chicle.mp3');
  sonidoExplotar = loadSound('audio/Explotar.chicle.mp3');
}


function windowResized(){
  const contenedor = select('#p5-holder');
  resizeCanvas(contenedor.elt.clientWidth, contenedor.elt.clientHeight); 
  iniciarEscena(); 
}


function iniciarEscena(){
  cx = width * 0.5; 
  cy = height * 0.55;
  radioCabeza = min(width, height) * 0.30;
  radioBoca = radioCabeza * 0.10;
  radioGlobo = 0; 
  globoMax = min(width, height) * 0.75; 
  explotaEn = globoMax * 0.48; 
  estado = 'mirar';
  canvasExpandido = false;
  
  // Detiene todos los sonidos al reiniciar
  if (sonidoInflar) sonidoInflar.stop();
  if (sonidoExplotar) sonidoExplotar.stop();
}


function draw(){

  // Limpia el canvas si no está explotando
  if (estado !== 'explotar') {
    clear();
  }

  dibujarCara(); 

if (estado === 'inflar') {
    dibujarGlobo();

    // Si el globo llegó al límite, explota
    if (radioGlobo >= explotaEn) {
      estado = 'explotar';
      canvasExpandido = false; // Reseteo para expandir
      // Detener el sonido de inflar cuando explota
      if (sonidoInflar) sonidoInflar.stop();
      // Reproducir sonido de explosión solo si el usuario interactuó
      if (audioInicializado && sonidoExplotar) {
        sonidoExplotar.stop();
        sonidoExplotar.play();
      }
    }
  } 
  else if (estado === 'explotar') {
    if (!canvasExpandido) {
      expandirCanvasAPantallaCompleta();
      canvasExpandido = true;
    }
    dibujarPegote();
  }

}


function dibujarCara(){

  // Cuerpo del Pelón
  fill('#1b2336'); 
  rect(cx - radioCabeza*0.55, cy + radioCabeza*0.15, radioCabeza*1.1, radioCabeza*0.5, 16);


  // Cabeza del Pelón
  fill('#FFDBB5'); 
  
  // Sombra del Pelón
  const ctx = canvas.getContext('2d');
  ctx.shadowOffsetX = 5; // Eje x
  ctx.shadowOffsetY = 5; // Eje y
  ctx.shadowBlur = 10;   // Desenfoque de la sombra
  ctx.shadowColor = 'rgba(94, 94, 94, 0.4)'; // Color y opacidad de la sombra
  
  circle(cx, cy, radioCabeza*2);
  
  // Restaurar sombra después de dibujar
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 0;
  ctx.shadowBlur = 0;
  ctx.shadowColor = 'transparent';

  // Ojos del Pelón
  let radioOjo = radioCabeza * 0.11;
  let separacion = radioCabeza * 0.32;
  let radioPupila = radioCabeza * 0.05;

  // Posiciones de los ojos
  let ojoIzq = createVector(cx - separacion, cy - radioCabeza*0.12);
  let ojoDer = createVector(cx + separacion, cy - radioCabeza*0.12);

  // Blancos de los ojos
  fill('#fff'); 
  circle(ojoIzq.x, ojoIzq.y, radioOjo * 2);
  circle(ojoDer.x, ojoDer.y, radioOjo * 2);

  // Dirección del mouse (para cada ojo)
  let dirIzq = createVector(mouseX - ojoIzq.x, mouseY - ojoIzq.y);
  let dirDer = createVector(mouseX - ojoDer.x, mouseY - ojoDer.y);
  
  // Limitar el movimiento para que las pupilas para que no se salgan del ojo
  dirIzq.limit(radioOjo - radioPupila);
  dirDer.limit(radioOjo - radioPupila);

  // Pupilas moviéndose hacia el mouse
  fill('#263447'); 
  circle(ojoIzq.x + dirIzq.x * 0.3, ojoIzq.y + dirIzq.y * 0.3, radioPupila * 2);
  circle(ojoDer.x + dirDer.x * 0.3, ojoDer.y + dirDer.y * 0.3, radioPupila * 2);
 

  // Boca del Pelón
  fill('#b65b6b'); 
  ellipse(cx, cy + radioCabeza*0.15, radioBoca*1.2, radioBoca*0.8);
}



function dibujarGlobo(){
  fill('#f08ca3a8'); 
  circle(cx, cy + radioCabeza*0.15, radioGlobo*2);
  
}


function expandirCanvasAPantallaCompleta(){
  // Canvas que se expande
  const canvasElement = select('canvas');
  const bodyElement = select('body');
  
  if (canvasElement) {
    canvasElement.addClass('canvas-expandido');
  }
  
  if (bodyElement) {
    bodyElement.addClass('canvas-expandido');
  }
  
  // Redimensionar el canvas a toda la pantalla
  resizeCanvas(windowWidth, windowHeight);
}

function restaurarCanvas(){
  // Restaurar el canvas a su tamaño original dentro del contenedor
  const canvasElement = select('canvas');
  const bodyElement = select('body');
  
  if (canvasElement) {
    canvasElement.removeClass('canvas-expandido');
  }
  
  if (bodyElement) {
    bodyElement.removeClass('canvas-expandido');
  }
  
  const contenedor = select('#p5-holder');
  resizeCanvas(contenedor.elt.clientWidth, contenedor.elt.clientHeight);
  // Limpiar el canvas para eliminar el chicle
  clear();
}

function dibujarPegote(){
  fill('#F08CA3'); 
  rect(0,0,width,height);
}

// Función para reproducir el sonido que elegimos
function reproducirSonido(sonido) {
  if (!sonido || !audioInicializado) return;
  
  // Detener el sonido si ya está reproduciéndose y reiniciarlo
  sonido.stop();
  sonido.play();
}

// Audio después de la primera interacción del usuario
function inicializarAudio() {
  if (!audioInicializado) {
    audioInicializado = true;
    // Audio de p5.sound si está suspendido
    if (typeof getAudioContext !== 'undefined') {
      const contexto = getAudioContext();
      if (contexto.state === 'suspended') {
        contexto.resume();
      }
    }
  }
}

function mouseMoved(){ intentarComenzar(); }
function mousePressed(){ 
  inicializarAudio();
  intentarComenzar(true); 
}
function touchStarted(){ 
  inicializarAudio();
  intentarComenzar(true); 
  return false; 
}

// Explosión y audio sincronizados
function intentarComenzar(forzar = false) {
  // si está explotando y se hace clic, reiniciar
  if (estado === 'explotar' && forzar) {
    restaurarCanvas();
    iniciarEscena();
    return;
  }

  // si está explotando pero no es clic, no hacer nada
  if (estado === 'explotar') return;

  const d = dist(mouseX, mouseY, cx, cy + radioCabeza * 0.15);

  // si hacés clic cerca de la boca (solo con interacción)
  if (forzar && (d < radioBoca * 1.6 || forzar)) {
    if (estado === 'mirar') {
      // primera vez que clickeás, se empieza a inflar
      estado = 'inflar';
      radioGlobo = max(radioGlobo, radioBoca * 0.6);
      // Reproducir sonido de inflar al comenzar (solo con clic)
      reproducirSonido(sonidoInflar);
    } else if (estado === 'inflar') {
      // cada clic infla un poco más el chicle
      radioGlobo += 6; // subimos o bajamos este valor para ajustar la velocidad del inflado
      // Reproducir sonido de inflar (solo con clic)
      reproducirSonido(sonidoInflar);
    }
  }

  // si el globo creció demasiado, explota (solo reproducir sonido si fue por clic)
  if (radioGlobo >= explotaEn) {
    estado = 'explotar';
    canvasExpandido = false; // Resetear para expandir
    // Detener el sonido de inflar cuando explota
    if (sonidoInflar) sonidoInflar.stop();
    // Reproducir sonido de explosión solo si fue por interacción
    if (forzar && sonidoExplotar && audioInicializado) {
      sonidoExplotar.stop();
      sonidoExplotar.play();
    }
  }
}

  

