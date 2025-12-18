let imagenesNormales;
let imagenesAplastadas;
let sonidosEmocion;
let sonidoExplosion;

let posX = [];
let posY = [];
let escala = [];
let aplastado = [];

let indiceImagen = [0, 3, 6];

let fondo;

let explotoAlguien = false;


function preload() {
  fondo = loadImage("img/fondo.png");

  imagenesNormales = [
    loadImage("img/feliz.png"),
    loadImage("img/feliz2.png"),
    loadImage("img/feliz3.png"),

    loadImage("img/triste.png"),
    loadImage("img/triste2.png"),
    loadImage("img/triste3.png"),

    loadImage("img/enojado.png"),
    loadImage("img/enojado2.png"),
    loadImage("img/enojado3.png")
  ];

  imagenesAplastadas = [
    loadImage("img/felizexplotado.png"),
    loadImage("img/tristeexplotado.png"),
    loadImage("img/enojadoexplotado.png")
  ];

  imagenesAplastadasCelu = [
  loadImage("img/felizexplotadocelu.png"),
  loadImage("img/tristeexplotadocelu.png"),
  loadImage("img/enojadoexplotadocelu.png")
];

  sonidosEmocion = [
    [loadSound("sonidos/sonido.feliz1.m4a")],
    [loadSound("sonidos/sonido.triste1.m4a")],
    [loadSound("sonidos/sonido.enojado1.m4a")]
  ];

  sonidoExplosion = loadSound("sonidos/sonido.explosion.m4a");
}



function setup() {
  createCanvas(windowWidth, windowHeight);
  imageMode(CENTER);

// feliz
  posX[0] = 350; 
  posY[0] = height / 2; 
  escala[0] = 300; 

// triste
  posX[1] = 700; 
  posY[1] = height / 2; 
  escala[1] = 300; 

// enojado
  posX[2] = 1050; 
  posY[2] = height / 2; 
  escala[2] = 300;

  aplastado = [false, false, false];

  explotoAlguien = false;
}


function draw() {
background(245, 235, 220);

  let i = 0;

  while (i < 3) {
    if (explotoAlguien == true) {

      if (aplastado[i] == true) {

        if (windowWidth < 768) {
          image(imagenesAplastadasCelu[i], width / 2, height / 2, width, height);
          
        } else {
          image(imagenesAplastadas[i], width / 2, height / 2, width, height);
        }
      }

    } else {

      if (!aplastado[i]) {
        image(
          imagenesNormales[indiceImagen[i]],
          posX[i],
          posY[i],
          escala[i],
          escala[i]
        );
      }
    }

    i++;
  }
}


function mousePressed() {

  if (explotoAlguien) {
    reiniciarTodo();
    return;
  }

  for (let i = 0; i < 3; i++) {

    if (!aplastado[i]) {

      if (mouseX > posX[i] - escala[i] / 2 &&
          mouseX < posX[i] + escala[i] / 2 &&
          mouseY > posY[i] - escala[i] / 2 &&
          mouseY < posY[i] + escala[i] / 2) {

        escala[i] += 100;

        let vol = map(escala[i], 300, width, 0, 2.5);
        

        if (escala[i] < width && escala[i] < height) {
        sonidosEmocion[i][0].setVolume(vol);
        sonidosEmocion[i][0].play();

        indiceImagen[i]++;

if (indiceImagen[i] > (i * 3) + 2) {
  indiceImagen[i] = i * 3;
}

       } 
      else {
      aplastado[i] = true;
      explotoAlguien = true;
      sonidoExplosion.play();

       }
        }
      }
    }
  }



function reiniciarTodo() {
  indiceImagen = [0, 3, 6];
  aplastado = [false, false, false];
  explotoAlguien = false;

  if (windowWidth < 768) {
 
    posX[0] = width / 2;
    posY[0] = height * 0.25;
    escala[0] = 150;

    posX[1] = width / 2;
    posY[1] = height * 0.50;
    escala[1] = 150;

    posX[2] = width / 2;
    posY[2] = height * 0.75;
    escala[2] = 150;

  } else {

    posX[0] = 350;
    posY[0] = height / 2;
    escala[0] = 300;

    posX[1] = 700;
    posY[1] = height / 2;
    escala[1] = 300;

    posX[2] = 1050;
    posY[2] = height / 2;
    escala[2] = 300;
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);

  if (windowWidth < 768) {
  
    posX[0] = width / 2;
    posY[0] = height * 0.25;
    escala[0] = 150;

    posX[1] = width / 2;
    posY[1] = height * 0.50;
    escala[1] = 150;

    posX[2] = width / 2;
    posY[2] = height * 0.75;
    escala[2] = 150;

  } else {
    
    posX[0] = 350;
    posY[0] = height / 2;
    escala[0] = 300;

    posX[1] = 700;
    posY[1] = height / 2;
    escala[1] = 300;

    posX[2] = 1050;
    posY[2] = height / 2;
    escala[2] = 300;
  }
}