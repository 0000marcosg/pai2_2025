// Variables 
let pantalla;       
let tiempo;         
let objetivo;       
let pausado;        
let nivelActual;    
let niveles;        
let contadorVictorias;

// Elementos HTML 
let contenedortextos; 
let titleEl;          
let objectiveEl;     
let helperEl;        
let timerEl;         
let resultEl;       
let imagenContainer;
let imagenCasaBien;   
let imagenCasaMal;    
let imagenCasaMal2;
let imagenCasaMal3;
let imagenCalderaBien;
let imagenCalderaMal; 
let imagenCalderaMal2;
let imagenCalderaMal3;
let imagenPeloBien;    
let imagenPeloMal;     
let imagenPeloMal2;
let imagenPeloMal3;
let imagenMujerInicio; 
let imagenEnterInicio; 
let imagenBombaAnimada;
let imagenEnterObjetivo;
let imagenEnterGano;
let imagenEnterPerdio;
let marcadorVictoriasEl;

// Listas de imágenes para manejar variantes
let imagenesCalderaMal = [];
let imagenesPeloMal = [];
let imagenesCasaMal = [];

// Audio
let sonidoCaldera;      
let sonidoPelo;        
let sonidoCasa;         
let sonidoCorrecto;     
let sonidoMal;          
let sonidoExplosionBomba;
let sonidoCuentaAtras;
let sonidoAlarmaIncendio;
let sonidoCancionInicio;
let audioActual;
let audioContextStarted = false;        

function preload() {
  if (typeof soundFormats === 'function') {
    soundFormats('mp3');
  }

  sonidoCaldera = loadSound('sonidos/caldera.mp3');
  sonidoPelo = loadSound('sonidos/pelo.mp3');
  sonidoCasa = loadSound('sonidos/casa.mp3');
  sonidoCorrecto = loadSound('sonidos/correcto.mp3');
  sonidoMal = loadSound('sonidos/mal.mp3');
  sonidoExplosionBomba = loadSound('sonidos/booom.mp3');
  sonidoCuentaAtras = loadSound('sonidos/cuenta_atras.mp3');
  sonidoAlarmaIncendio = loadSound('sonidos/alarma_incendio.mp3');
  sonidoCancionInicio = loadSound('sonidos/cancion_inicio.mp3');
}

function setup() {                                        
  createCanvas(windowWidth, windowHeight);                
  
  // INICIO

  pantalla = "inicio";                                   
  tiempo = 0;                                             
  objetivo = 0;                                           
  pausado = false;                                        
  niveles = ["bomba", "caldera", "planchita"];             
  contadorVictorias = 0;

  // Momento contenedores de textos

  contenedortextos = createDiv("");                      // crea el contenedor de textos
  contenedortextos.addClass('contenedortextos');          // aplica clase base del contenedor
  contenedortextos.addClass('layout-central');            // aplica layout centrado (para inicio/objetivo)

  titleEl = createElement('h1', '');                      // crea título
  titleEl.addClass('title');                              
  titleEl.parent(contenedortextos);                       

  objectiveEl = createElement('div', '');                 // crea contenedor del número objetivo
  objectiveEl.addClass('objective');                      
  objectiveEl.parent(contenedortextos);                   

  helperEl = createElement('p', '');                      // crea texto de ayuda
  helperEl.addClass('helper');                            
  helperEl.parent(contenedortextos);                      

  timerEl = createElement('div', '');                     // crea el elemento para mostrar el tiempo
  timerEl.addClass('timer');                              
  timerEl.parent(contenedortextos);                       

  resultEl = createElement('div', '');                    // crea el elemento para mostrar resultados
  resultEl.addClass('result');                            
  resultEl.parent(contenedortextos);                      

  // Contenedor de imágenes 

  imagenContainer = createDiv('');                         
  imagenContainer.addClass('imagen-container');            
  imagenContainer.parent(contenedortextos);               


  imagenCasaBien = createImg('imagenes/casa bien.jpg', '');    
  imagenCasaBien.addClass('imagen-bien');                     
  imagenCasaBien.parent(imagenContainer);                     
  imagenCasaBien.style('display', 'none');                    

  imagenCasaMal = createImg('imagenes/casa mal.jpg', '');      
  imagenCasaMal.addClass('imagen-mal');                       
  imagenCasaMal.parent(imagenContainer);                      
  imagenCasaMal.style('display', 'none');                     

  
  imagenCasaMal2 = createImg('imagenes/casamal2.jpg', '');      
  imagenCasaMal2.addClass('imagen-mal');                       
  imagenCasaMal2.parent(imagenContainer);                      
  imagenCasaMal2.style('display', 'none');                     

  imagenCasaMal3 = createImg('imagenes/casamal3.jpg', '');      
  imagenCasaMal3.addClass('imagen-mal');                       
  imagenCasaMal3.parent(imagenContainer);                      
  imagenCasaMal3.style('display', 'none');                     


  imagenesCasaMal = [imagenCasaMal, imagenCasaMal2, imagenCasaMal3];

  imagenCalderaBien = createImg('imagenes/calderabien.jpg', ''); 
  imagenCalderaBien.addClass('imagen-bien');                    
  imagenCalderaBien.parent(imagenContainer);                   
  imagenCalderaBien.style('display', 'none');                  

  imagenCalderaMal = createImg('imagenes/calderamal.jpg', ''); 
  imagenCalderaMal.addClass('imagen-mal');                     
  imagenCalderaMal.parent(imagenContainer);                    
  imagenCalderaMal.style('display', 'none');                  

  imagenCalderaMal2 = createImg('imagenes/calderamal2.jpg', ''); 
  imagenCalderaMal2.addClass('imagen-mal');                     
  imagenCalderaMal2.parent(imagenContainer);                    
  imagenCalderaMal2.style('display', 'none');                  

  imagenCalderaMal3 = createImg('imagenes/calderamal3.jpg', ''); 
  imagenCalderaMal3.addClass('imagen-mal');                     
  imagenCalderaMal3.parent(imagenContainer);                    
  imagenCalderaMal3.style('display', 'none');                  

  imagenesCalderaMal = [imagenCalderaMal, imagenCalderaMal2, imagenCalderaMal3];

  imagenPeloBien = createImg('imagenes/pelo.jpg', '');        
  imagenPeloBien.addClass('imagen-bien');                     
  imagenPeloBien.parent(imagenContainer);                     
  imagenPeloBien.style('display', 'none');                    

  imagenPeloMal = createImg('imagenes/pelomal.jpg', '');      
  imagenPeloMal.addClass('imagen-mal');                       
  imagenPeloMal.parent(imagenContainer);                      
  imagenPeloMal.style('display', 'none');                      

  imagenPeloMal2 = createImg('imagenes/pelomal2.jpg', '');      
  imagenPeloMal2.addClass('imagen-mal');                       
  imagenPeloMal2.parent(imagenContainer);                      
  imagenPeloMal2.style('display', 'none');                      

  imagenPeloMal3 = createImg('imagenes/pelomal3.jpg', '');      
  imagenPeloMal3.addClass('imagen-mal');                       
  imagenPeloMal3.parent(imagenContainer);                      
  imagenPeloMal3.style('display', 'none');                      

  imagenesPeloMal = [imagenPeloMal, imagenPeloMal2, imagenPeloMal3];

 
  imagenMujerInicio = createImg('imagenes/mujer inicio.png', ''); 
  imagenMujerInicio.addClass('imagen-mujer-inicio');          
  imagenMujerInicio.parent(contenedortextos);                  
  imagenMujerInicio.style('display', 'none');                  


  imagenEnterInicio = createImg('imagenes/enter.png', '');     
  imagenEnterInicio.addClass('imagen-enter-inicio');           
  imagenEnterInicio.parent(contenedortextos);                  
  imagenEnterInicio.style('display', 'none');                  

  imagenEnterObjetivo = createImg('imagenes/enter rojo.jpg', '');
  imagenEnterObjetivo.addClass('imagen-enter-nivel');
  imagenEnterObjetivo.parent(contenedortextos);
  imagenEnterObjetivo.style('display', 'none');

  imagenEnterGano = createImg('imagenes/enter.png', '');
  imagenEnterGano.addClass('imagen-enter-gano');
  imagenEnterGano.parent(contenedortextos);
  imagenEnterGano.style('display', 'none');

  imagenEnterPerdio = createImg('imagenes/enter.png', '');
  imagenEnterPerdio.addClass('imagen-enter-perdio');
  imagenEnterPerdio.parent(contenedortextos);
  imagenEnterPerdio.style('display', 'none');

  marcadorVictoriasEl = createDiv('');
  marcadorVictoriasEl.addClass('scoreboard');
  marcadorVictoriasEl.style('display', 'none'); // para ocultar contador de puntos en todas las pantallas
  actualizarMarcadorVictorias();

  // Imagen de bomba para la casa
  imagenBombaAnimada = createImg('imagenes/bomba.png', '');
  imagenBombaAnimada.addClass('imagen-bomba');
  imagenBombaAnimada.parent(imagenContainer);
  imagenBombaAnimada.style('display', 'none');

  // Oculta textos del inicio
  titleEl.html('');                                       
  titleEl.style('display', 'none');                        
  objectiveEl.html('');                                     
  objectiveEl.style('display', 'none');                     
  helperEl.html('');                                         
  helperEl.style('display', 'none');                        
  timerEl.html('');                                       
  timerEl.style('display', 'none');                       
  resultEl.html('');                                      
  resultEl.style('display', 'none');                      

  audioActual = null;                                       

  // Muestra imágenes de inicio
  mostrarImagenesInicio();
  reproducirCancionInicio();
}

function actualizarMarcadorVictorias() {
  if (marcadorVictoriasEl) {
    marcadorVictoriasEl.html('Puntos: ' + contadorVictorias);
  }
}

// Función para asegurar que el audio context esté iniciado
function iniciarAudioContext() {
  if (!audioContextStarted && getAudioContext) {
    try {
      if (getAudioContext().state !== 'running') {
        userStartAudio();
      }
      audioContextStarted = true;
    } catch (e) {
      console.log('Error iniciando audio context:', e);
    }
  }
}

// Función para mostrar imágenes de inicio
function mostrarImagenesInicio() {
  if (pantalla == "inicio") {
    imagenMujerInicio.style('display', 'block');
    imagenEnterInicio.style('display', 'block');
    imagenEnterObjetivo.style('display', 'none');
    // Oculta todas las otras imágenes
    ocultarTodasLasImagenes();
    reproducirCancionInicio();
  } else {
    imagenMujerInicio.style('display', 'none');
    imagenEnterInicio.style('display', 'none');
  }
}

function windowResized() {                                
  resizeCanvas(windowWidth, windowHeight);                
}

// Inicia audio context con cualquier interacción 
function mousePressed() {
  iniciarAudioContext();
}

function touchStarted() {
  iniciarAudioContext();
  return false; 
}

// Función para ocultar todas las imágenes

function ocultarTodasLasImagenes() {
  imagenCasaBien.style('display', 'none');
  imagenCasaMal.style('display', 'none');
  if (imagenCasaMal2) imagenCasaMal2.style('display', 'none');
  if (imagenCasaMal3) imagenCasaMal3.style('display', 'none');
  imagenCalderaBien.style('display', 'none');
  imagenCalderaMal.style('display', 'none');
  if (imagenCalderaMal2) imagenCalderaMal2.style('display', 'none');
  if (imagenCalderaMal3) imagenCalderaMal3.style('display', 'none');
  imagenPeloBien.style('display', 'none');
  imagenPeloMal.style('display', 'none');
  if (imagenPeloMal2) imagenPeloMal2.style('display', 'none');
  if (imagenPeloMal3) imagenPeloMal3.style('display', 'none');
  imagenBombaAnimada.style('display', 'none');
  imagenBombaAnimada.removeClass('detener-animacion');
  imagenEnterGano.style('display', 'none');
  imagenEnterPerdio.style('display', 'none');
}

// Función para pausar todos los audios
function detenerTodosLosAudios() {
  if (sonidoCaldera && sonidoCaldera.isPlaying()) {
    sonidoCaldera.stop();
  }
  if (sonidoPelo && sonidoPelo.isPlaying()) {
    sonidoPelo.stop();
  }
  if (sonidoCorrecto && sonidoCorrecto.isPlaying()) {
    sonidoCorrecto.stop();
  }
  if (sonidoMal && sonidoMal.isPlaying()) {
    sonidoMal.stop();
  }
  if (sonidoCasa && sonidoCasa.isPlaying()) {
    sonidoCasa.stop();
  }
  if (sonidoExplosionBomba && sonidoExplosionBomba.isPlaying()) {
    sonidoExplosionBomba.stop();
  }
  if (sonidoCuentaAtras && sonidoCuentaAtras.isPlaying()) {
    sonidoCuentaAtras.stop();
  }
  if (sonidoAlarmaIncendio && sonidoAlarmaIncendio.isPlaying()) {
    sonidoAlarmaIncendio.stop();
  }
  audioActual = null;
}

function reproducirCancionInicio() {
  iniciarAudioContext();
  if (sonidoCancionInicio && (!sonidoCancionInicio.isLoaded || sonidoCancionInicio.isLoaded()) && !sonidoCancionInicio.isPlaying()) {
    try {
      sonidoCancionInicio.setLoop(true);
      sonidoCancionInicio.setVolume(1);
      sonidoCancionInicio.play();
    } catch (e) {
      console.log('Error reproduciendo canción inicio:', e);
    }
  }
}

function detenerCancionInicio() {
  if (sonidoCancionInicio && sonidoCancionInicio.isPlaying()) {
    sonidoCancionInicio.stop();
  }
}

// Función para mostrar imagen normal según el nivel

function mostrarImagenBien(nivel) {
  ocultarTodasLasImagenes();
  detenerTodosLosAudios();
  iniciarAudioContext();
  
  if (nivel == 'caldera') {
    imagenCalderaBien.style('display', 'block');
    
    if (sonidoCaldera && (!sonidoCaldera.isLoaded || sonidoCaldera.isLoaded())) {
      try {
        sonidoCaldera.stop();
        sonidoCaldera.setVolume(1);
        sonidoCaldera.loop();
        audioActual = sonidoCaldera;
      } catch (e) {
        console.log('Error reproduciendo caldera:', e);
      }
    }
  } else if (nivel == 'planchita') {
    imagenPeloBien.style('display', 'block');
    
    if (sonidoPelo && (!sonidoPelo.isLoaded || sonidoPelo.isLoaded())) {
      try {
        sonidoPelo.loop();
        sonidoPelo.setVolume(1);
        audioActual = sonidoPelo;
      } catch (e) {
        console.log('Error reproduciendo pelo:', e);
      }
    }
  } else if (nivel == 'bomba') {
    
    imagenCasaBien.style('display', 'block');
    
    if (sonidoCasa && (!sonidoCasa.isLoaded || sonidoCasa.isLoaded())) {
      try {
        sonidoCasa.loop();
        sonidoCasa.setVolume(1);
        audioActual = sonidoCasa;
      } catch (e) {
        console.log('Error reproduciendo casa:', e);
      }
    }

    imagenBombaAnimada.style('display', 'block');

    if (sonidoCuentaAtras && (!sonidoCuentaAtras.isLoaded || sonidoCuentaAtras.isLoaded())) {
      try {
        sonidoCuentaAtras.rate(1);
        sonidoCuentaAtras.loop();
        sonidoCuentaAtras.setVolume(1);
        audioActual = sonidoCuentaAtras;
      } catch (e) {
        console.log('Error reproduciendo cuenta atrás:', e);
      }
    }
  }
}

// Función para mostrar imagen mal según el nivel

function mostrarImagenMal(nivel) {
  ocultarTodasLasImagenes();
  detenerTodosLosAudios();
  iniciarAudioContext();
  imagenEnterGano.style('display', 'none');
  imagenEnterPerdio.style('display', 'block');
  
  if (nivel == 'caldera') {
    // Elegir aleatoriamente una de las variantes de caldera mal
    if (imagenesCalderaMal && imagenesCalderaMal.length > 0) {
      // ocultar todas antes de mostrar una
      for (let i = 0; i < imagenesCalderaMal.length; i++) {
        if (imagenesCalderaMal[i]) {
          imagenesCalderaMal[i].style('display', 'none');
        }
      }
      let indiceAleatorio = floor(random(imagenesCalderaMal.length));
      let imagenSeleccionada = imagenesCalderaMal[indiceAleatorio];
      if (imagenSeleccionada) {
        imagenSeleccionada.style('display', 'block');
      }
    } else {
      
      imagenCalderaMal.style('display', 'block');
    }
   
    if (sonidoMal && (!sonidoMal.isLoaded || sonidoMal.isLoaded())) {
      try {
        sonidoMal.play();
        audioActual = sonidoMal;
      } catch (e) {
        console.log('Error reproduciendo mal:', e);
      }
    }

    if (sonidoAlarmaIncendio && (!sonidoAlarmaIncendio.isLoaded || sonidoAlarmaIncendio.isLoaded())) {
      try {
        sonidoAlarmaIncendio.play();
      } catch (e) {
        console.log('Error reproduciendo alarma:', e);
      }
    }
  } else if (nivel == 'planchita') {
    
    if (imagenesPeloMal && imagenesPeloMal.length > 0) {
      
      for (let i = 0; i < imagenesPeloMal.length; i++) {
        if (imagenesPeloMal[i]) {
          imagenesPeloMal[i].style('display', 'none');
        }
      }
      let indiceAleatorioPelo = floor(random(imagenesPeloMal.length));
      let imagenPeloSeleccionada = imagenesPeloMal[indiceAleatorioPelo];
      if (imagenPeloSeleccionada) {
        imagenPeloSeleccionada.style('display', 'block');
      }
    } else {
      
      imagenPeloMal.style('display', 'block');
    }
    
    if (sonidoMal && (!sonidoMal.isLoaded || sonidoMal.isLoaded())) {
      try {
        sonidoMal.play();
        audioActual = sonidoMal;
      } catch (e) {
        console.log('Error reproduciendo mal:', e);
      }
    }
  } else if (nivel == 'bomba') {
  
    if (imagenesCasaMal && imagenesCasaMal.length > 0) {
      
      for (let i = 0; i < imagenesCasaMal.length; i++) {
        if (imagenesCasaMal[i]) {
          imagenesCasaMal[i].style('display', 'none');
        }
      }
      let indiceAleatorioCasa = floor(random(imagenesCasaMal.length));
      let imagenCasaSeleccionada = imagenesCasaMal[indiceAleatorioCasa];
      if (imagenCasaSeleccionada) {
        imagenCasaSeleccionada.style('display', 'block');
      }
    } else {
   
      imagenCasaMal.style('display', 'block');
    }

    if (sonidoMal && (!sonidoMal.isLoaded || sonidoMal.isLoaded())) {
      try {
        sonidoMal.play();
        audioActual = sonidoMal;
      } catch (e) {
        console.log('Error reproduciendo mal:', e);
      }
    }

    if (sonidoExplosionBomba && (!sonidoExplosionBomba.isLoaded || sonidoExplosionBomba.isLoaded())) {
      try {
        sonidoExplosionBomba.play();
      } catch (e) {
        console.log('Error reproduciendo explosión:', e);
      }
    }
  }

  imagenBombaAnimada.removeClass('detener-animacion');
  lanzarConfettiDerrota();
}

// Función para mostrar la imagen al acertar según el nivel

function mostrarImagenVictoria(nivel) {
  ocultarTodasLasImagenes();
  detenerTodosLosAudios();  // pausa el audio del nivel
  iniciarAudioContext();

  if (sonidoCorrecto && (!sonidoCorrecto.isLoaded || sonidoCorrecto.isLoaded())) {
    try {
      sonidoCorrecto.play();
      audioActual = sonidoCorrecto;
    } catch (e) {
      console.log('Error reproduciendo correcto:', e);
    }
  }

  if (nivel == 'caldera') {
    imagenCalderaBien.style('display', 'block');
  } else if (nivel == 'planchita') {
    imagenPeloBien.style('display', 'block');
  } else if (nivel == 'bomba') {
    imagenCasaBien.style('display', 'block');
    imagenBombaAnimada.style('display', 'block');
    imagenBombaAnimada.addClass('detener-animacion');
  }

  imagenEnterGano.style('display', 'block');
  lanzarConfettiColores();
}

// Confetti para pantalla de acierto 
function lanzarConfettiColores() {
  if (typeof confetti !== 'function') {
    return; 
  }

  let duration = 2500;
  let animationEnd = Date.now() + duration;
  let defaults = { 
    startVelocity: 30, 
    spread: 360, 
    ticks: 60, 
    zIndex: 25
  };

  function randomInRange(min, max) {
    return Math.random() * (max - min) + min;
  }

  let interval = setInterval(function () {
    let timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    let particleCount = 50 * (timeLeft / duration);
    confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
    confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
  }, 250);
}

// Confetti para pantalla de no acertaste
function lanzarConfettiDerrota() {
  if (typeof confetti !== 'function' || typeof confetti.shapeFromText !== 'function') {
    return;
  }

  let scalar = 3.2;
  let formasGrandes = obtenerFormasManos(scalar);

  let defaults = {
    spread: 360,
    ticks: 60,
    gravity: 0,
    decay: 0.96,
    startVelocity: 20,
    shapes: formasGrandes && formasGrandes.length ? formasGrandes : undefined,
    scalar,
    zIndex: 25
  };

  function shoot() {
    confetti({
      ...defaults,
      particleCount: 30
    });

    confetti({
      ...defaults,
      particleCount: 10,
      scalar: scalar * 0.8,
      shapes: formasGrandes
    });
  }

  setTimeout(shoot, 0);
  setTimeout(shoot, 100);
  setTimeout(shoot, 200);
}

function obtenerFormasManos(scalar) {
  if (typeof confetti !== 'function' || typeof confetti.shapeFromText !== 'function') {
    return null;
  }

  return [
    confetti.shapeFromText({ text: '❌', scalar })
  ];
}

function draw() {                                        
  clear();                                                

// estilos basicos de los niveles

  let enNivel = (pantalla == "bomba" || pantalla == "caldera" || pantalla == "planchita"); 

  if (sonidoCancionInicio && sonidoCancionInicio.isPlaying && sonidoCancionInicio.isPlaying()) {
    if (enNivel) {
      sonidoCancionInicio.setVolume(0.1);
    } else {
      sonidoCancionInicio.setVolume(1);
    }
  }

  if (enNivel && !pausado) {                              
    tiempo = tiempo + 0.14;                               
    let tEntero = floor(tiempo);                          
    timerEl.html(String(tEntero));                        

    if (tEntero >= 31) {                                  // si llega a 31 sin pausar, pierde
      pausado = true;                                     // detiene el temporizador
      pantalla = "perdio";                                // cambia a pantalla de derrota
      contadorVictorias = 0;
      actualizarMarcadorVictorias();
      titleEl.html('¡Sigue intentando!');    
      titleEl.style('display', 'block');
      resultEl.style('display', 'block');        
      objectiveEl.html('');                               
      objectiveEl.style('display', 'none');          
      helperEl.html('');                                  
      helperEl.style('display', 'none');                  
      imagenEnterObjetivo.style('display', 'none');
      timerEl.style('display', 'none');                   
      
      // Muestra imagen mal cuando pierden
      mostrarImagenMal(nivelActual);                        
      contenedortextos.removeClass('layout-central');     
      contenedortextos.addClass('layout-niveles');        
    }
  }
}


function keyPressed() {                                   
  if (key == 'Enter' || keyCode == ENTER || keyCode == 13) { 
      iniciarAudioContext();
      if (pantalla == "inicio") {                          
      nivelActual = niveles[floor(random(niveles.length))]; //  nivel al azar
      pantalla = "objetivo";                              
      objetivo = floor(random(5, 26));                    
      tiempo = 0;                                         // reinicia tiempo
      pausado = false;                                    

    
      imagenMujerInicio.style('display', 'none');
      imagenEnterInicio.style('display', 'none');

      // pantalla del número
      resultEl.html('');
      resultEl.style('display', 'none');  // oculta el texto de derrota por fin
      objectiveEl.html(String(objetivo));
      objectiveEl.style('display', 'block');
      helperEl.html('');
      helperEl.style('display', 'none');
      imagenEnterObjetivo.style('display', 'block');
      imagenEnterPerdio.style('display', 'none');
      timerEl.html('');
      timerEl.style('display', 'none');

      ocultarTodasLasImagenes();                           // oculta todas las imágenes
      detenerTodosLosAudios();                             // detiene cualquier audio
      
      contenedortextos.removeClass('layout-niveles');     
      contenedortextos.addClass('layout-central');        
    } else if (pantalla == "objetivo") {                 
      pantalla = nivelActual;                             
      tiempo = 0;                                      
      pausado = false;                                    

      titleEl.style('display', 'block');
      if (pantalla == 'bomba') {                          //bomba
        titleEl.html('¡Desactiva la bomba!');             
      }
      if (pantalla == 'caldera') {                        // caldera
        titleEl.html('¡Caldera hirviendo!');            
      }
      if (pantalla == 'planchita') {                      // planchita
        titleEl.html('¡Planchita en acción!');            
      }

      objectiveEl.html('');                              
      objectiveEl.style('display', 'none');               
      helperEl.html('ENTER');                            
      helperEl.style('display', 'block');                 
      imagenEnterObjetivo.style('display', 'none');
      timerEl.html('0');                                  
      timerEl.style('display', 'block');                  
      resultEl.html('');                                  
      resultEl.style('display', 'none');                 
      

      mostrarImagenBien(nivelActual);                      
      
      contenedortextos.removeClass('layout-central');     
      contenedortextos.addClass('layout-niveles');       
    } else if ((pantalla == "bomba" ||                  
                pantalla == "caldera" ||
                pantalla == "planchita") && !pausado) {  
      pausado = true;                                     
      let tiempoEntero = floor(tiempo);                 

      if (tiempoEntero == objetivo) {                     
        pantalla = "gano";                                
        contadorVictorias++;
        actualizarMarcadorVictorias();
        titleEl.html('¡Por fin una buena!');    
        titleEl.style('display', 'block'); 
        objectiveEl.style('display', 'block');     
        objectiveEl.html('');                             
        objectiveEl.style('display', 'none');             
        helperEl.html('');
        helperEl.style('display', 'none');                
        imagenEnterObjetivo.style('display', 'none');
        timerEl.style('display', 'none');                
        resultEl.html(''); 
        resultEl.style('display', 'none');               
        
       
        mostrarImagenVictoria(nivelActual);               
      } 
      
      else {                                           
        pantalla = "perdio";                             
        contadorVictorias = 0;
        actualizarMarcadorVictorias();
        titleEl.html('Intenta con mas ganas, mi día no va a mejorar si seguis así...');  
        titleEl.style('display', 'block');
        resultEl.style('display', 'block'); 
      helperEl.html('');                                
      helperEl.style('display', 'none');               
      imagenEnterObjetivo.style('display', 'none');
      imagenEnterPerdio.style('display', 'block');
        objectiveEl.html('');                             
        objectiveEl.style('display', 'none');                    
        timerEl.style('display', 'none');               
        resultEl.html(''); 
        resultEl.style('display', 'none');              

    
        mostrarImagenMal(nivelActual);                      
      }

      contenedortextos.removeClass('layout-central');     
      contenedortextos.addClass('layout-niveles');        
    
    } else if (pantalla == "perdio") {                   
      pantalla = "objetivo";                              
      objetivo = floor(random(5, 26));                   
      tiempo = 0;                                        
      pausado = false;                                   
      
      titleEl.html('');
      titleEl.style('display', 'none');
      objectiveEl.html(String(objetivo));                 
      objectiveEl.style('display', 'block');              
      helperEl.html(''); 
      helperEl.style('display', 'none');                
      imagenEnterObjetivo.style('display', 'block');
      imagenEnterPerdio.style('display', 'none');
      timerEl.html('');                                   
      timerEl.style('display', 'none');                 
      resultEl.html('');                                
      resultEl.style('display', 'none');                 
      
      ocultarTodasLasImagenes();                          
      detenerTodosLosAudios();                         

      contenedortextos.removeClass('layout-niveles');     
      contenedortextos.addClass('layout-central');        
    } else if (pantalla == "gano") {                     
      let restantes = [];                                
      for (let i = 0; i < niveles.length; i++) {         
        if (niveles[i] != nivelActual) {                  
          restantes.push(niveles[i]);                    
        }
      }
      nivelActual = restantes[floor(random(restantes.length))]; 
      pantalla = "objetivo";                            
      objetivo = floor(random(5, 26));                    
      tiempo = 0;                                         
      pausado = false;                                   
      titleEl.html('');
      titleEl.style('display', 'none');        
      objectiveEl.html(String(objetivo));                 
      objectiveEl.style('display', 'block');              
      helperEl.html(''); 
      helperEl.style('display', 'none');                 
      imagenEnterObjetivo.style('display', 'block');
      imagenEnterPerdio.style('display', 'none');
      timerEl.html('');                                  
      timerEl.style('display', 'none');                   
      resultEl.html('');                                 
      resultEl.style('display', 'none');           

      ocultarTodasLasImagenes();                           
      detenerTodosLosAudios();                            
      
      contenedortextos.removeClass('layout-niveles');     
      contenedortextos.addClass('layout-central');       
    }
  }
}

