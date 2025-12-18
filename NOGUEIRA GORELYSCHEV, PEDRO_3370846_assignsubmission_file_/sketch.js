let cuadrado;
let lineaCirculos;
let circulos = [];
let circuloActivo = 0;
let fueClickeado = false;
let puntaje = 0;
let puntajeMaximo = 0;
let marcadorMaximo;
let marcador;
let contadorFrames = 0;
let sonidoDino;
let velocidad = 60;

function preload() {
  sonidoBoom = loadSound('Media/Boom.m4a');
}

function setup() {
  select('body').addClass('colorFondo');
  select('#titulo').addClass('estiloTitulo');
  select('body').addClass('estiloLetra');

  cuadrado = createElement('div');
  cuadrado.addClass('cuadradoCurvo');
  cuadrado.parent(select('body'));

  marcador = createElement('div', 'Puntos: 0');
  marcador.addClass('marcador');
  marcador.parent(select('#titulo'));

  marcadorMaximo = createElement('div', 'Puntaje Máximo: 0');
  marcadorMaximo.addClass('marcador-maximo');
  marcadorMaximo.parent(select('#titulo'));

  for (let fila = 0; fila < 3; fila++) {
    let filaDiv = createElement('div');
    filaDiv.addClass('fila-circulos');
    filaDiv.parent(cuadrado);

    for (let col = 0; col < 3; col++) {
      let circulo = createElement('div');
      circulo.addClass('circulo');
      circulo.parent(filaDiv);

      let index = fila * 3 + col; 

      circulo.mousePressed(() => {
        if (index === circuloActivo) {
          fueClickeado = true;
          puntaje += 100;
          marcador.html('Puntos: ' + puntaje);
        
          if (puntaje % 1000 === 0) {
          velocidad = max(10, velocidad - 5); 
          }

          if (puntaje > puntajeMaximo) {
            puntajeMaximo = puntaje;
            marcadorMaximo.html('Puntaje Máximo: ' + puntajeMaximo);
          }

          sonidoBoom.play();

          moverColor();
        } else {
          puntaje = 0;
          marcador.html('Puntos: 0');
        }
      });

      circulos.push(circulo);
    }
  }

  circulos[circuloActivo].html('🦖');
}

function draw() {
  contadorFrames++;

  if (contadorFrames >= velocidad) {
    if (!fueClickeado) {
        puntaje = 0;
        marcador.html('Puntos: 0');
        moverColor();
    }
    fueClickeado = false;
    contadorFrames = 0;
  }
}

function moverColor() {
  circulos[circuloActivo].html(''); // Quitar dinosaurio del círculo anterior

  let nuevo;
  do {
    nuevo = floor(random(9)); // Ahora son 9 círculos
  } while (nuevo === circuloActivo);

  circuloActivo = nuevo;
  circulos[circuloActivo].html('🦖'); // Poner dinosaurio en nuevo círculo
}
