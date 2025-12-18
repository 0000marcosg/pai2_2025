let tipos = ["blanca", "negra", "naranja", "manchas"];
let puntajes = { blanca: 0, negra: 0, naranja: 0, manchas: 0 };

let imagenes = {};
let sonidoGato, sonidoErizado;
let patas = [];

let gatoErizado;
let gatoVisible = false;
let tiempoGato = 0;

let sonidosAlternados = [];
let indiceSonido = 0;

let velocidades = {
  blanca: 3500,
  negra: 2500,
  manchas: 1800,
  naranja: 1200
};

let tiempoAparicion = 800;
let ultimoTiempo = 0;

let tamPata;

function preload() {
  imagenes["blanca"] = loadImage("imagenes/pata-blanca.png");
  imagenes["negra"] = loadImage("imagenes/pata-negra.png");
  imagenes["naranja"] = loadImage("imagenes/pata-naranja.png");
  imagenes["manchas"] = loadImage("imagenes/pata-manchas.png");

  gatoErizado = loadImage("imagenes/gato-erizado.png");

  sonidoGato = loadSound("sonidos/gato.mp3");
  sonidoGato2 = loadSound("sonidos/gato2.mp3");
  sonidoGato3 = loadSound("sonidos/gato3.mp3");
  sonidoGato4 = loadSound("sonidos/gato4.mp3");
  sonidoGato5 = loadSound("sonidos/gato5.mp3"); 
  sonidoErizado = loadSound("sonidos/erizado.mp3");
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont("Sour Gummy");
  textSize(30);

  tamPata = width < 600 ? 100 : 150;
 
  document.getElementById("start-button").onclick = () => {
    getAudioContext().resume();
    document.getElementById("start-container").style.display = "none";
  };

  ultimoTiempo = millis();

  sonidosAlternados = [
    sonidoGato,
    sonidoGato2,
    sonidoGato3,
    sonidoGato4,
    sonidoGato5
  ];
}

function draw() {
  background(255);

  push();
  fill(255, 240);
  noStroke();
  rectMode(CENTER);
  textAlign(CENTER, CENTER);

  if (width < 750) {
    let info1 = `Blancas: ${puntajes.blanca}    Negras: ${puntajes.negra}`;
    let info2 = `Naranjas: ${puntajes.naranja}    Manchadas: ${puntajes.manchas}`;

    let w = max(textWidth(info1), textWidth(info2)) + 40;
    let h = 80;

    rect(width / 2, 55, w, h, 12);

    fill(0);
    text(info1, width / 2, 35);
    text(info2, width / 2, 75);

  } else {
    let info =
      `Blancas: ${puntajes.blanca}   |   ` +
      `Negras: ${puntajes.negra}   |   ` +
      `Naranjas: ${puntajes.naranja}   |   ` +
      `Manchadas: ${puntajes.manchas}`;

    let w = textWidth(info) + 40;

    rect(width / 2, 40, w, 55, 12);
    fill(0);
    text(info, width / 2, 40);
  }

  pop();

  if (millis() - ultimoTiempo > tiempoAparicion) {
    crearPata();
    ultimoTiempo = millis();
  }
  
  for (let i = patas.length - 1; i >= 0; i--) {
    let p = patas[i];
    image(imagenes[p.tipo], p.x, p.y, tamPata, tamPata);

    if (millis() - p.tiempo > velocidades[p.tipo]) {
      patas.splice(i, 1);
    }
  }
  
  if (gatoVisible) {
    let tamGato = min(width, height) * 0.6;
    image(gatoErizado, width/2 - tamGato/2, height/2 - tamGato/2, tamGato, tamGato);

    if (millis() - tiempoGato > 1500) {
      gatoVisible = false;
    }
  }
}

function mousePressed() {
  for (let i = patas.length - 1; i >= 0; i--) {
    let p = patas[i];

    if (
      mouseX > p.x &&
      mouseX < p.x + tamPata &&
      mouseY > p.y &&
      mouseY < p.y + tamPata
    ) {
      puntajes[p.tipo]++;

      if (p.tipo === "naranja") {
        if (!gatoVisible) {
          sonidoErizado.play();
          mostrarGatoErizado();
        }
      } else {
        let s = sonidosAlternados[indiceSonido];
        s.play();

        indiceSonido++;
        if (indiceSonido >= sonidosAlternados.length) {
          indiceSonido = 0;
        }
      }

      patas.splice(i, 1);
    }
  }
}

function crearPata() {
  let tipo = tipos[int(random(tipos.length))];

  let pata = {
    tipo: tipo,
    x: random(0, width - tamPata),
    y: random(60, height - tamPata),
    tiempo: millis()
  };

  patas.push(pata);
}

function mostrarGatoErizado() {
  gatoVisible = true;
  tiempoGato = millis();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  tamPata = width < 600 ? 100 : 150;
}
