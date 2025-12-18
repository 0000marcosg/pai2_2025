let globos = [];
let velocidades = [];
let contador = 0;
let sonido;

// aceleración general suave
let aceleracion = 0.02;
let velocidadMax = 9;

function preload() {
  sonido = loadSound('sonidos/cartoon048.mp3');
}

function setup() {
  noCanvas();
  select('#titulo').html('🎈 ' + contador);

  let lista = selectAll('.globo');

  for (let i = 0; i < lista.length; i++) {
    let g = lista[i];

    g.position(100 + i * 150, random(150, 300));
    g.style('background-color', colorAleatorio());
    g.child(createDiv().addClass('cuerda'));

    globos.push(g);

    // velocidad inicial aleatoria e independiente
    velocidades.push(random(2, 6));
  }
}

function draw() {
  // Movimiento de globos "normales"
  for (let i = 0; i < globos.length; i++) {
    let g = globos[i];
    let v = velocidades[i];

    // para mover
    let pos = g.position();
    g.position(pos.x + v, pos.y);

    // para reingreso a la pantalla
    if (pos.x > windowWidth) {
      g.position(-120, random(150, 300));

      // se le suma una nueva velocidad aleatoria
      velocidades[i] = random(2, 6);
    }

    // cambio de color
    if (frameCount % 60 === 0) {
      g.style('background-color', colorAleatorio());
    }

    // aceleración independiente
    if (velocidades[i] < velocidadMax) {
      velocidades[i] += aceleracion;
    }
  }

  // creación de globos rojos
  if (frameCount % 200 === 0) {      
    let cantidad = floor(random(3, 6));

    for (let i = 0; i < cantidad; i++) {
      crearGloboRojo();
    }
  }
}

function colorAleatorio() {
  let colores = ['deeppink', 'dodgerblue', 'limegreen', 'gold'];
  return random(colores);
}


//   GLOBO ROJO (3 velocidades diferentes + aceleración propia)

function crearGloboRojo() {
  let g = createDiv().addClass('globo');
  g.style('background-color', 'red');
  g.position(-120, random(150, 300));
  g.child(createDiv().addClass('cuerda'));

  // velocidades iniciales
  let velocidadesPosibles = [
    random(3, 5),
    random(5, 8),
    random(7, 10)
  ];

  let velocidadRojo = random(velocidadesPosibles);

  function mover() {
    if (!g) return;

    let pos = g.position();
    g.position(pos.x + velocidadRojo, pos.y);

    // eliminar si sale
    if (pos.x > windowWidth + 150) {
      g.remove();
      return;
    }

    // aceleración más visible en rojos
    if (velocidadRojo < velocidadMax + 3) {
      velocidadRojo += 0.05;
    }

    setTimeout(mover, 30);
  }
  mover();

  // evento click → volar
  g.mousePressed(() => {
    g.addClass('volando');
    contador++;
    select('#titulo').html('🎈 ' + contador);

    if (sonido && !sonido.isPlaying()) {
      sonido.play();
    }

    setTimeout(() => g.remove(), 2000);
  });
}
