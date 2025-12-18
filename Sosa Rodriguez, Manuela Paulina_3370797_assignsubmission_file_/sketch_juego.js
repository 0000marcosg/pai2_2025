let fondos = [];
let personajes = [];
let sonidos = [];

let fondoActual = 0;
let personajeActual = 0;
let sonidoActual = 0;

let inputTexto;

function preload() {
  fondos = [
    loadImage('fondos/fondo1.jpg'),
    loadImage('fondos/fondo2.jpg'),
    loadImage('fondos/fondo3.jpg'),
    loadImage('fondos/fondo4.jpg'),
    loadImage('fondos/fondo5.jpg'),
    loadImage('fondos/fondo6.jpg'),
    loadImage('fondos/fondo7.jpg'),
    loadImage('fondos/fondo8.jpg'),
    loadImage('fondos/fondo9.jpg'),
    loadImage('fondos/fondo10.jpg'),
    loadImage('fondos/fondo11.jpg'),
    loadImage('fondos/fondo12.jpg'),
    loadImage('fondos/fondo13.jpg'),
    loadImage('fondos/fondo14.jpg'),
    loadImage('fondos/fondo15.jpg'),
    loadImage('fondos/fondo16.jpg'),
    loadImage('fondos/fondo17.jpg'),
    loadImage('fondos/fondo18.jpg'),
    loadImage('fondos/fondo19.jpg'),
    loadImage('fondos/fondo20.jpg'),
    loadImage('fondos/fondo21.jpg'),
    loadImage('fondos/fondo22.jpg'),
    loadImage('fondos/fondo23.jpg'),
    loadImage('fondos/fondo24.jpg'),
    loadImage('fondos/fondo25.jpg'),
    loadImage('fondos/fondo26.jpg')
  ];

  personajes = [
    loadImage('personajes/personaje1.png'),
    loadImage('personajes/personaje2.png'),
    loadImage('personajes/personaje3.png'),
    loadImage('personajes/personaje4.png'),
    loadImage('personajes/personaje5.png'),
    loadImage('personajes/personaje6.png'),
    loadImage('personajes/personaje7.png'),
    loadImage('personajes/personaje8.png'),
    loadImage('personajes/personaje9.png'),
    loadImage('personajes/personaje10.png'),
    loadImage('personajes/personaje11.png'),
    loadImage('personajes/personaje12.png'),
    loadImage('personajes/personaje13.png'),
    loadImage('personajes/personaje14.png'),
    loadImage('personajes/personaje15.png'),
    loadImage('personajes/personaje16.png'),
    loadImage('personajes/personaje17.png'),
    loadImage('personajes/personaje18.png'),
    loadImage('personajes/personaje19.png'),
    loadImage('personajes/personaje20.png'),
    loadImage('personajes/personaje21.png'),
    loadImage('personajes/personaje22.png'),
    loadImage('personajes/personaje23.png'),
    loadImage('personajes/personaje24.png'),
    loadImage('personajes/personaje25.png'),
    loadImage('personajes/personaje26.png'),
    loadImage('personajes/personaje27.png'),
    loadImage('personajes/personaje28.png'),
    loadImage('personajes/personaje30.png'),
    loadImage('personajes/personaje31.png'),
    loadImage('personajes/personaje32.png'),
    loadImage('personajes/personaje33.png')
  ];

  sonidos = [
    loadSound('sonidos/sonido1.mp3'),
    loadSound('sonidos/sonido2.mp3'),
    loadSound('sonidos/sonido3.mp3'),
    loadSound('sonidos/sonido4.mp3'),
    loadSound('sonidos/sonido5.mp3'),
    loadSound('sonidos/sonido6.mp3')
  ];
}

function setup() {
  let canvas = createCanvas(400, 400);
  canvas.parent('memeCanvas');
  inputTexto = select('#textoMeme');



  // botones de sonido 
  select('#sonidoPrev').mousePressed(() => {
    sonidos[sonidoActual].stop();
    sonidoActual = (sonidoActual - 1 + sonidos.length) % sonidos.length;
    sonidos[sonidoActual].play();
  });

  select('#sonidoNext').mousePressed(() => {
    sonidos[sonidoActual].stop();
    sonidoActual = (sonidoActual + 1) % sonidos.length;
    sonidos[sonidoActual].play();
  });

// flecha izquierda
select('#btnIzq').mousePressed(() => {
  fondoActual = (fondoActual - 1 + fondos.length) % fondos.length;
});

// flecha derecha
select('#btnDer').mousePressed(() => {
  fondoActual = (fondoActual + 1) % fondos.length;
});

// flecha arriba
select('#btnArriba').mousePressed(() => {
  personajeActual = (personajeActual - 1 + personajes.length) % personajes.length;
});

// flecha abajo
select('#btnAbajo').mousePressed(() => {
  personajeActual = (personajeActual + 1) % personajes.length;
});


}

function draw() {
  background(220);

  image(fondos[fondoActual], 0, 0, width, height);
  image(personajes[personajeActual], 0, 0, width, height);

  textFont('Candal');     
  fill(255);              
  stroke(0);              
  strokeWeight(6);         
  textSize(25);
  textAlign(CENTER, CENTER);
  
  let texto = inputTexto.value();
  text(texto.toUpperCase(), width / 2, height - 20);

}

function keyPressed() {
  // Cambiar fondo
  if (keyCode === LEFT_ARROW) {
    fondoActual = (fondoActual - 1 + fondos.length) % fondos.length;
  }
  if (keyCode === RIGHT_ARROW) {
    fondoActual = (fondoActual + 1) % fondos.length;
  }

  // Cambiar personaje
  if (keyCode === UP_ARROW) {
    personajeActual = (personajeActual - 1 + personajes.length) % personajes.length;
  }
  if (keyCode === DOWN_ARROW) {
    personajeActual = (personajeActual + 1) % personajes.length;
  }
}

