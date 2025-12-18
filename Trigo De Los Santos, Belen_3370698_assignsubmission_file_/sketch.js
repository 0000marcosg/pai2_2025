let petalos = [];
let contador = 0;
let juegoTerminado = false;
let sonido;

function setup() {
  nuevaFlor();
  frameRate(60);

  sonido = loadSound('sonidos/petalo.m4a');
}

function nuevaFlor() {
  selectAll(".petalo").forEach(p => p.remove());
  petalos = [];
  
  contador = int(random(0, 2));

  juegoTerminado = false;

  cantidadPetalos = int(random(5, 11));
  
  let centroX = 135;
  let centroY = 135;

  for(let i=0; i<cantidadPetalos; i++){
    let p = createDiv("");
    p.class("petalo");
    p.parent(select('#flor'));

    let ang = (TWO_PI / cantidadPetalos) * i;
    let radio = 130;

    let x = centroX + cos(ang)*radio - 30;
    let y = centroY + sin(ang)*radio - 30;

    p.position(x, y);

    petalos.push({
      div: p,
      x: x,
      y: y,
      targetX: null,
      targetY: null,
      caido: false,
      clicked: false,
      velocidad: random(2, 5)
    });

    p.mousePressed(() => tirarPetalo(p));
  }
}

function draw() {
  for(let p of petalos){
    if(p.clicked && !p.caido){
      p.y += p.velocidad;
    if(p.y >= p.targetY){
      p.y = p.targetY;
      p.caido = true;
    }
      p.div.position(p.x, p.y);
    }
  }

  if(!juegoTerminado && petalos.every(p => p.caido)){
    juegoTerminado = true;
    setTimeout(()=>nuevaFlor(), 1200);
  }
  
}

function tirarPetalo(divPetalo){
    if (juegoTerminado) return;

    let p = null;
    for (let i = 0; i < petalos.length; i++) {
      if (petalos[i].div === divPetalo && !petalos[i].clicked) {
        p = petalos[i];
        break;
      }
    }
    if (p === null) return;

    p.clicked = true;

    let pos = p.div.elt.getBoundingClientRect();
    p.x = pos.left;
    p.y = pos.top;

    p.div.parent(document.body);
    p.div.position(p.x, p.y);

    p.targetX = window.innerWidth/2;
    p.targetY = window.innerHeight - 80;

    let mensaje;
      if (contador === 0) {
        mensaje = "me quiere";
      } else if (contador === 1) {
        mensaje = "no me quiere";
      }
    contador++;
      if (contador > 1) contador = 0;
      mostrarMensajeAleatorio(mensaje);

      sonido.play();

    }

function mostrarMensajeAleatorio(texto){
  let m = createDiv(texto);

  m.class("mensaje");
  m.parent(document.body);

  let posX = random(50, window.innerWidth-150);
  let posY = random(50, window.innerHeight-100);

  m.position(posX, posY);
  m.addClass("mostrar");
  m.addClass("animacion");

  setTimeout(()=>m.remove(), 1000);
}
