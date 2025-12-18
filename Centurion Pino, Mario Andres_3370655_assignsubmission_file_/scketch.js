let cucarachas = [];
let puedeMoverse = true;
let cucarachasAplastadas = 0;
let tiempoEspera = 1100;
let factorAceleracion = 0.9;
let cursorChancleta;

let sonidoAplastado;
let sonidoRisa;

function preload() {
  sonidoAplastado = loadSound('sonidos/aplastar.mp3');
  sonidoRisa = loadSound('sonidos/risa.mp3');
}

function setup() {
  // Fondo //
  select('body').addClass('imgFondo');

  // Crear cucaracha //
  let divCuca = createDiv('');
  divCuca.id(`cuca-${cucarachas.length}`);
  divCuca.addClass('estiloCucaracha');
  divCuca.parent(document.body);
  divCuca.position(random(windowWidth - 150), random(windowHeight - 150));
  
  // Rotación de la cucaracha //
  divCuca.elt.style.transform = `rotate(${int(random(360))}deg)`; 

  cucarachas.push({
    el: divCuca,
    puedeMoverse: true
  });

  createCanvas(windowWidth, windowHeight);

  // Crear cursor visual //
  cursorChancleta = select('#cursorChancleta');
}
  // Movimiento de la cucaracha //
function mouseMoved() {
  if (!puedeMoverse) return;

  puedeMoverse = false;
  setTimeout(() => { puedeMoverse = true; }, tiempoEspera);

  cucarachas.forEach(cuca => {
    if (!cuca.puedeMoverse) return;

    let ancho = cuca.el.elt.offsetWidth;
    let alto = cuca.el.elt.offsetHeight;
    let nuevaX = random(windowWidth - ancho);
    let nuevaY = random(windowHeight - alto);

    cuca.el.position(nuevaX, nuevaY);
  });
}
  // Aplastar la cucaracha //
function mousePressed() {
  let aplasto = false;

  for (let i = 0; i < cucarachas.length; i++) {
    let cuca = cucarachas[i];
    if (cucarachaAplastada(cuca.el) && cuca.puedeMoverse) {
      aplasto = true;
      cuca.puedeMoverse = false;

      cuca.el.addClass('estiloCucarachaAplastada');

      // Sonido de aplastar //
      sonidoAplastado.play();

      // Contador de cucarachas aplastadas //
      cucarachasAplastadas++;
      if (cucarachasAplastadas >= 15) {
        tiempoEspera = Math.max(50, tiempoEspera * factorAceleracion);
      }

      // Crear nueva cucaracha //
      let nuevaCuca = createDiv('');
      nuevaCuca.id(`cuca-${cucarachas.length}`);
      nuevaCuca.addClass('estiloCucaracha');
      nuevaCuca.parent(document.body);
      nuevaCuca.position(random(windowWidth - 150), random(windowHeight - 150));
      nuevaCuca.elt.style.transform = `rotate(${int(random(360))}deg)`; // ← ROTACIÓN ALEATORIA

      cucarachas.push({
        el: nuevaCuca,
        puedeMoverse: true
      });

      break;
    }
  }

  // Risa de la cucaracha //
  if (!aplasto) {
    sonidoRisa.play();
  }
}

function cucarachaAplastada(el) {
  let b = el.elt.getBoundingClientRect();
  return (
    mouseX >= b.left &&
    mouseX <= b.right &&
    mouseY >= b.top &&
    mouseY <= b.bottom
  );
}

function draw() {
  // Mover la chancleta con el mouse //
  cursorChancleta.position(mouseX, mouseY);
}