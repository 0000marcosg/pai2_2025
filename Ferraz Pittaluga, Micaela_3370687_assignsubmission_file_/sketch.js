let puerta;
let puertaAbierta = false; 
let ladrido;
let ladrando = false; // controla si ya está ladrando
let golpePuerta;
let sonidosInteractivos = [];
let pepeSonando = false;
let pepeFrames = [];
let frameActual = 0;
let animacionPepe;
let sonidoActual; // guarda sonido que se está escuchando
let sonidosAmbiente = [];
let intervaloAmbiente; // para el sonido ambiente
let manuela; // Para lograr que Manuela ladre solo al hacer click sobre ella
let tomandoMate = false;  // Para animación del pepe tomando mate
let intervaloMate; // Intervalo animación mate
let sorbo; // sonido del mate
let manuelaFrames = []; // Animación para que Manuela haga fiesta
let frameManuela = 0;
let pepeIzq, pepeCentro, pepeDer; // Para que el pepe siga el mousse
let zonaActual = -1;
let intervaloPestaneo;  // Para que el pepe pestañeé
let parpadeando = false;
let animandoManuela = false; // Animación para el ladrido de manuela

function preload() {
  ladrido = loadSound('/recursos/sonido/interambiente/ladrido.mp3'); // carga ladrido Manuela
  golpePuerta = loadSound('/recursos/sonido/interambiente/golpe.mp3'); // carga golpe puerta
  sorbo = loadSound('/recursos/sonido/ambiente/sorbo.mp3'); // carga sorbo mate
  
  for (let i = 1; i <= 60; i++) { // carga 60 audios Pepe
    sonidosInteractivos.push(loadSound(`/recursos/sonido/interactivo/${i}.mp3`));
  }
  // carga 3 frames para que pepe  hable
  for (let i = 1; i <= 3; i++) {
    pepeFrames.push(`/recursos/imagen/pepe${i}.png`);
  }
  for (let i = 1; i <= 3; i++) { // cargar 3 sonidos ambiente
    sonidosAmbiente.push(loadSound(`/recursos/sonido/ambiente/${i}.mp3`));
  }

  // carga frames para que Manuela haga fiesta
  for (let i = 1; i <= 3; i++) {
  manuelaFrames.push(`/recursos/imagen/manuela${i}.png`);
}

// carga frames para mirada del pepe
  pepeIzq = '/recursos/imagen/pepe_izquierda.png';
  pepeCentro = '/recursos/imagen/pepe1.png';
  pepeDer = '/recursos/imagen/pepe_derecha.png';
}

function setup() {
  noCanvas();
  puerta = select('#puerta'); 
  puerta.mousePressed(cambiarPuerta); // Click para que aparezca el Pepe
  iniciarAmbiente(); // Para iniciar sonido ambiente
  manuela = select('#manuela');
  manuela.mousePressed(iniciarLadridos); // Click sobre Manuela que empiece a ladrar
  iniciarAnimacionManuela();
}

// Función para cambiar la puerta
function cambiarPuerta() {
  if (!puertaAbierta) {
    puerta.mousePressed(null); // Para que no vuelva a cerrarse la puerta
    if (golpePuerta.isLoaded()) {
      golpePuerta.play(); // Suena golpe puerta
    }
    // Termina sonido puerta y sale el Pepe
    golpePuerta.onended(() => {
      mostrarPepe();
    });
  } 
}
function mostrarPepe() {
  puerta.style('background-image', 'url(/recursos/imagen/pepe1.png)');
  puerta.style('grid-area', '6 / 6 / 12 / 7');
  puerta.addClass('pepe-activo');
 
  // Aumentar el tamaño del div para que el pepe no se recorte
  puerta.style('width', '30vw');   
  puerta.style('height', '75vh');  
  puerta.style('max-width', 'none');
  puerta.style('max-height', 'none');
  puerta.style('background-size', 'contain');
  puerta.style('background-repeat', 'no-repeat');
  puerta.style('background-position', 'center bottom');

  iniciarPestaneo(); // Activa pestañeo automático
  puertaAbierta = true;
  setTimeout(activarSonidoPepe, 300);
}

// Función para que ladre Manuela
function iniciarLadridos() {
  if (!ladrando && ladrido.isLoaded()) {
    ladrando = true;
    ladrido.setVolume(0.9);
    ladrido.play();
     animarLadridoManuela();  // Activa la animación
    ladrido.onended(() => (ladrando = false));
  }
}

// Función para que deje de ladra
function detenerLadridos() {
  if (ladrando) { 
    ladrando = false;
    if (ladrido.isPlaying()) {
      ladrido.stop();
    }
  }
}

// Función hacer click sobre Pepe
function activarSonidoPepe() {
  puerta.mousePressed(() => {
    // Si ya está hablando, lo para
    if (pepeSonando && sonidoActual) {
      sonidoActual.stop();
      if (animacionPepe) clearInterval(animacionPepe);
      puerta.style('background-image', `url(${pepeFrames[0]})`);
      pepeSonando = false;
      return;
    }

    // Si no está hablando, empieza
    pepeSonando = true;
    let indice = floor(random(sonidosInteractivos.length));
    sonidoActual = sonidosInteractivos[indice];
    sonidoActual.setVolume(0.5);
    sonidoActual.play();

    // Para que no haya intervalos acumulados
    if (animacionPepe) clearInterval(animacionPepe);

    // Animación para hablar
    animacionPepe = setInterval(() => {
      frameActual = (frameActual + 1) % pepeFrames.length;
      puerta.style('background-image', `url(${pepeFrames[frameActual]})`);
    }, 120);
    
    sonidoActual.onended(() => {
      if (animacionPepe) clearInterval(animacionPepe);
      puerta.style('background-image', `url(${pepeFrames[0]})`);
      pepeSonando = false;
    });
  });
}

// Sonido ambiente
function iniciarAmbiente() {
  intervaloAmbiente = setInterval(() => {
    if (!sonidosAmbiente.some(s => s.isPlaying())) {
      let indice = floor(random(sonidosAmbiente.length));
      let sonido = sonidosAmbiente[indice];
      if (sonido.isLoaded()) {
        sonido.setVolume(0.02);
        sonido.play();
      }
    }
  }, 3000);
}

function detenerAmbiente() {
  clearInterval(intervaloAmbiente);
  for (let s of sonidosAmbiente) {
    if (s.isPlaying()) s.stop();
  }
}

// Sorbo mate
function sorboMate() {
  if (sorbo && sorbo.isLoaded()) {
    sorbo.setVolume(0.3);
    sorbo.play();
  }
}

// Animación para que el Pepe tome mate
function tomarMate() {
  if (!puertaAbierta) return;    // solo si ya salió
  if (tomandoMate) return;       // evita superposición

  tomandoMate = true;

  const frames = [
    '/recursos/imagen/pepe1.png', // 0
    '/recursos/imagen/pepe4.png', // 1
    '/recursos/imagen/pepe5.png', // 2
    '/recursos/imagen/pepe6.png', // 3 ---SORBO
    '/recursos/imagen/pepe5.png', // 4
    '/recursos/imagen/pepe4.png', // 5
    '/recursos/imagen/pepe1.png'  // 6
  ];

  let i = 0;

  function siguienteFrame() {
    puerta.style('background-image', `url(${frames[i]})`);

    // Sonido sorbo justo cuando aparece pepe6
    if (i === 3) {
      sorboMate();

      // cuando termine el audio, seguimos
      sorbo.onended(() => {
        i++;
        setTimeout(siguienteFrame, 100);
      });

      return; // detenemos aquí hasta que termine el sorbo
    }

    // Siguen frames normales
    i++;
    if (i < frames.length) {
      setTimeout(siguienteFrame, 100);
    } else {
      tomandoMate = false;
    }
  }

  siguienteFrame();
}

// Intervalo de animación Pepe tomando mate
intervaloMate = setInterval(() => {
  if (puertaAbierta && !pepeSonando) {
    tomarMate();
  }
}, 15000);

// Función para qe Manuela haga fiesta
function iniciarAnimacionManuela() {
  animacionManuela = setInterval(() => {
    frameManuela = (frameManuela + 1) % manuelaFrames.length;
    manuela.style('background-image', `url(${manuelaFrames[frameManuela]})`);
  }, 60); // velocidad del movimiento
}

// para que se detecte el mousse 
function zonaMouse() {
  let x = mouseX;
  let ancho = windowWidth;

  let zona = floor((x / ancho) * 6);
  if (zona < 0) zona = 0;
  if (zona > 5) zona = 5;

  return zona;
}

// Para configurar mirada y zonas
function actualizarMiradaPepe() {
  let z = zonaMouse();

  // Evita cambios si está en otras animaciones
  if (tomandoMate || pepeSonando) return;

  if (z !== zonaActual) {
    zonaActual = z;

    if (z <= 1) {
      // Z1 o Z2
      puerta.style('background-image', `url(${pepeIzq})`);
    } 
    else if (z <= 3) {
      // Z3 o Z4
      puerta.style('background-image', `url(${pepeCentro})`);
    } 
    else {
      // Z5 o Z6
      puerta.style('background-image', `url(${pepeDer})`);
    }
  }
}

// Llamado a mover los ojos del pepe
function mouseMoved() {
  if (puertaAbierta) {
    actualizarMiradaPepe();
  }
}

// Pestañeo del pepe
function iniciarPestaneo() {
  intervaloPestaneo = setInterval(() => {
    if (!puertaAbierta) return;        // solo si Pepe está afuera
    if (pepeSonando) return;           // no parpadea mientras habla
    if (tomandoMate) return;           // no parpadea mientras toma mate
    if (parpadeando) return;           // evita superposición

    parpadear();

  }, random(2000, 4000)); // tiempo entre cada acción
}

function parpadear() {
  parpadeando = true;
  const frameOriginal = puerta.style('background-image');
  puerta.style('background-image', 'url(/recursos/imagen/pepe8.png)');
  setTimeout(() => {
    puerta.style('background-image', frameOriginal);
    parpadeando = false;
  }, 100);  // Ajusta el tiempo
}

// Animación para el ladrido de Manuela
function iniciarLadridos() {
  if (!ladrando && ladrido.isLoaded()) {

    ladrando = true;
    ladrido.setVolume(0.9);
    ladrido.play();

    animarLadridoManuela();

    ladrido.onended(() => {
      const manuelaDiv = document.getElementById("manuela");
      manuelaDiv.style.backgroundImage = "url('/recursos/imagen/manuela1.png')";
      ladrando = false;
    });
  }
}



// Animación para el ladrido de Manuela
function animarLadridoManuela() {
  const manuelaDiv = document.getElementById("manuela");

  let repeticiones = 0;

  function ciclo() {
    if (!ladrando || repeticiones >= 4) return; // Repeticiones
    // Boca abierta
    manuelaDiv.style.backgroundImage = "url('/recursos/imagen/manuela4.png')";
    // Boca cerrada
    setTimeout(() => {
      manuelaDiv.style.backgroundImage = "url('/recursos/imagen/manuela1.png')";

      repeticiones++;

      // Próximo ladrido
      setTimeout(ciclo, 200);
    }, 200);
  }

  ciclo();
}



function draw() {}