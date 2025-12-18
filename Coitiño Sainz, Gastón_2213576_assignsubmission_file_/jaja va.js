// variables del juego
let balloons = []; // array de globos
let bombs = []; // array de bombas
let score = 0; // puntaje actual
let highScore = 0; // mejor puntaje guardado
let gameOver = false; // si el juego terminó
let startTimeMs = 0; // cuando empezó el juego
let spawnAccumulator = 0; // contador para spawnear cosas
let canvasParent; // donde va el canvas
let scorebarVisible = true; // si se ve la barra de puntaje
let soundEnabled = true; // si el sonido está activado
let currentSoundPreset = 0; // cual preset de sonido está activo (0 a 3)

// sonidos usando p5.sound con loadSound
let balloonSounds = []; // array con los 4 sonidos de globos
let bombSounds = []; // array con los 4 sonidos de bombas

// carga los sonidos antes de que empiece el juego
function preload() {
  // carga los 4 sonidos de globos
  balloonSounds[0] = loadSound('sonido/globo1.mp3');
  balloonSounds[1] = loadSound('sonido/globo2.mp3');
  balloonSounds[2] = loadSound('sonido/globo3.mp3');
  balloonSounds[3] = loadSound('sonido/globo4.mp3');
  
  // carga los 4 sonidos de bombas
  bombSounds[0] = loadSound('sonido/bomba1.mp3');
  bombSounds[1] = loadSound('sonido/bomba2.mp3');
  bombSounds[2] = loadSound('sonido/bomba3.mp3');
  bombSounds[3] = loadSound('sonido/bomba4.mp3');
}

// inicializa todo cuando arranca
function setup() {
  // busca el contenedor del canvas y crea el canvas del tamaño correcto
  canvasParent = document.getElementById('canvas-container');
  let rect = canvasParent.getBoundingClientRect();
  let cnv = createCanvas(Math.floor(rect.width), Math.floor(rect.height));
  cnv.parent(canvasParent);
  
  // carga el récord guardado y resetea el juego
  loadHighScore();
  resetGame();

  // configura el menú y los controles de audio
  setupMenu();
  setupAudioControls();

  // cuando haces click en el overlay (cuando perdiste) reinicia el juego
  let overlay = document.getElementById('overlay');
  if (overlay) {
    overlay.addEventListener('click', function() {
      if (gameOver) {
        resetGame();
      }
    });
  }

  // desactiva el menú contextual del click derecho
  cnv.elt.addEventListener('contextmenu', function(e) {
    e.preventDefault();
  });
}

// cuando cambia el tamaño de la ventana, ajusta el canvas
function windowResized() {
  let rect = canvasParent.getBoundingClientRect();
  resizeCanvas(Math.floor(rect.width), Math.floor(rect.height));
}

// se ejecuta todo el tiempo, dibuja cada frame (función de p5)
function draw() {
  background(255, 0, 0); // fondo rojo
  
  // usa if para chequear si el juego terminó
  if (gameOver) { 
    renderAll(); 
    return; 
  }
  
  // usa millis() (función de p5) para calcular el tiempo
  let elapsedSec = (millis() - startTimeMs) / 1000;
  
  // spawnea globos/bombas, dibuja todo y limpia los que se fueron
  spawn(elapsedSec);
  renderAll();
  cleanup();
}

// reinicia el juego a cero
function resetGame() {
  balloons = [];
  bombs = [];
  score = 0;
  updateScore();
  gameOver = false;
  // usa millis() (función de p5) para guardar el tiempo
  startTimeMs = millis();
  spawnAccumulator = 0;
  document.getElementById('overlay').classList.add('hidden');
}

// cuando haces click (evento de p5)
function mousePressed() {
  // usa mouseButton (variable de sistema de p5) con if
  if (mouseButton === RIGHT) {
    scorebarVisible = !scorebarVisible;
    let scorebar = document.querySelector('.scorebar');
    let menuToggle = document.getElementById('menu-toggle');
    let menu = document.getElementById('game-menu');
    let soundToggle = document.getElementById('sound-toggle');
    
    if (scorebar) {
      if (scorebarVisible) {
        scorebar.style.display = 'flex';
      } else {
        scorebar.style.display = 'none';
      }
    }
    if (menuToggle) {
      if (scorebarVisible) {
        menuToggle.style.display = 'flex';
      } else {
        menuToggle.style.display = 'none';
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    }
    if (menu) {
      menu.classList.add('hidden');
    }
    if (soundToggle) {
      if (scorebarVisible) {
        soundToggle.style.display = 'flex';
      } else {
        soundToggle.style.display = 'none';
      }
    }
    return;
  }
  
  // usa if para chequear si el juego terminó
  if (gameOver) { return; }
  
  // usa mouseX y mouseY (variables de sistema de p5)
  // primero chequea si clickeaste una bomba
  for (let i = bombs.length - 1; i >= 0; i--) {
    if (isBombHit(bombs[i], mouseX, mouseY)) {
      bombs.splice(i, 1);
      maybeUpdateHighScore();
      score = 0;
      updateScore();
      playSound('bomb');
      return;
    }
  }
  
  // después chequea si clickeaste un globo
  for (let i = balloons.length - 1; i >= 0; i--) {
    if (isBalloonHit(balloons[i], mouseX, mouseY)) {
      balloons.splice(i, 1);
      score++;
      updateScore();
      maybeUpdateHighScore();
      playSound('balloon');
      return;
    }
  }
}

// actualiza el puntaje en la pantalla
function updateScore() {
  let el = document.getElementById('score');
  if (el) {
    el.textContent = String(score);
  }
}

// carga el récord guardado del navegador
function loadHighScore() {
  let saved = localStorage.getItem('balloonGameHighScore');
  if (saved) {
    highScore = parseInt(saved, 10);
    updateHighScore();
  }
}

// guarda el récord en el navegador
function saveHighScore() {
  localStorage.setItem('balloonGameHighScore', String(highScore));
}

// actualiza el récord en la pantalla
function updateHighScore() {
  let el = document.getElementById('high-score');
  if (el) {
    el.textContent = String(highScore);
  }
}

// si el puntaje actual es mayor al récord, lo actualiza
function maybeUpdateHighScore() {
  if (score > highScore) {
    highScore = score;
    saveHighScore();
    updateHighScore();
  }
}

// configura el menú de sonidos usando createElement
function setupMenu() {
  let menu = document.getElementById('game-menu');
  let menuList = menu.querySelector('ul');
  
  // crea los 4 botones del menú con createElement de p5
  for (let i = 1; i <= 4; i++) {
    let li = createElement('li');
    let button = createElement('button');
    button.attribute('type', 'button');
    button.attribute('data-sound', String(i));
    button.html('Ruidito ' + String(i));
    li.child(button);
    menuList.appendChild(li.elt);
  }
  
  let toggle = document.getElementById('menu-toggle');
  if (!toggle || !menu) {
    return;
  }

  // función para cerrar el menú
  function closeMenu() {
    if (!menu.classList.contains('hidden')) {
      menu.classList.add('hidden');
      toggle.setAttribute('aria-expanded', 'false');
    }
  }

  // cuando clickeas el botón del menú, lo abre o cierra
  toggle.addEventListener('click', function(event) {
    event.stopPropagation();
    let isHidden = menu.classList.contains('hidden');
    if (isHidden) {
      menu.classList.remove('hidden');
      toggle.setAttribute('aria-expanded', 'true');
    } else {
      closeMenu();
    }
  });

  // configura los botones de sonido del menú
  let buttons = menu.querySelectorAll('button');
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].setAttribute('aria-pressed', 'false');
    buttons[i].addEventListener('click', function(event) {
      event.stopPropagation();
      let value = parseInt(buttons[i].getAttribute('data-sound'), 10);
      if (!isNaN(value)) {
        setSoundPreset(value - 1);
      }
      closeMenu();
    });
  }
  updateSoundPresetUI();

  // cierra el menú si clickeas afuera
  document.addEventListener('click', function(event) {
    let clickedToggle = event.target === toggle || toggle.contains(event.target);
    let clickedMenu = menu.contains(event.target);
    let clickedSound = event.target.id === 'sound-toggle' || document.getElementById('sound-toggle').contains(event.target);
    
    if (!clickedToggle && !clickedMenu && !clickedSound) {
      closeMenu();
    }
  });

  // cierra el menú con Escape
  document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
      closeMenu();
    }
  });
}

// configura el botón de activar/desactivar sonido
function setupAudioControls() {
  let toggle = document.getElementById('sound-toggle');
  if (!toggle) {
    return;
  }
  toggle.setAttribute('aria-pressed', String(soundEnabled));
  updateSoundButton(toggle);
  
  // cuando clickeas el botón, activa/desactiva el sonido
  toggle.addEventListener('click', function(event) {
    event.stopPropagation();
    soundEnabled = !soundEnabled;
    toggle.setAttribute('aria-pressed', String(soundEnabled));
    updateSoundButton(toggle);
  });
}

// actualiza cómo se ve el botón de sonido
function updateSoundButton(button) {
  if (soundEnabled) {
    button.textContent = 'ON';
    button.classList.remove('sound-toggle-muted');
  } else {
    button.textContent = 'OFF';
    button.classList.add('sound-toggle-muted');
  }
}

// reproduce un sonido usando p5.sound (balloon o bomb)
function playSound(type) {
  if (!soundEnabled) {
    return; // si el sonido está desactivado, no hace nada
  }
  
  // asegura que el índice esté en el rango válido (0 a 3)
  let soundIndex = currentSoundPreset;
  if (soundIndex < 0) {
    soundIndex = 0;
  }
  if (soundIndex > 3) {
    soundIndex = 3;
  }
  
  if (type === 'balloon') {
    // reproduce sonido de globo según el preset seleccionado
    if (balloonSounds[soundIndex]) {
      balloonSounds[soundIndex].play();
    }
  } else if (type === 'bomb') {
    // reproduce sonido de bomba según el preset seleccionado
    if (bombSounds[soundIndex]) {
      bombSounds[soundIndex].play();
    }
  }
}

// cambia el preset de sonido (0 a 3)
function setSoundPreset(index) {
  let maxIndex = 3;
  let clamped = index;
  if (index < 0) {
    clamped = 0;
  }
  if (index > maxIndex) {
    clamped = maxIndex;
  }
  
  // si ya está seleccionado, solo actualiza la UI
  if (clamped === currentSoundPreset) {
    updateSoundPresetUI();
    return;
  }
  
  currentSoundPreset = clamped;
  updateSoundPresetUI();
}

// actualiza cómo se ven los botones del menú (cuál está activo)
function updateSoundPresetUI() {
  let menu = document.getElementById('game-menu');
  if (!menu) {
    return;
  }
  let buttons = menu.querySelectorAll('button');
  for (let i = 0; i < buttons.length; i++) {
    let value = parseInt(buttons[i].getAttribute('data-sound'), 10);
    let idx = value - 1;
    let isActive = false;
    if (!isNaN(idx) && idx === currentSoundPreset) {
      isActive = true;
    }
    
    if (isActive) {
      buttons[i].classList.add('active');
      buttons[i].setAttribute('aria-pressed', 'true');
    } else {
      buttons[i].classList.remove('active');
      buttons[i].setAttribute('aria-pressed', 'false');
    }
  }
}

// spawnea globos y bombas según el tiempo que pasó
function spawn(elapsedSec) {
  let baseRate = 0.8;
  let growth = 0.15;
  // usa min() y deltaTime (función y variable de sistema de p5)
  let maxTime = min(elapsedSec, 20);
  let rate = baseRate + growth * maxTime;
  
  spawnAccumulator += rate * (deltaTime / 1000);
  while (spawnAccumulator >= 1) { 
    spawnOne(elapsedSec); 
    spawnAccumulator -= 1; 
  }
}

// spawnea un globo o una bomba
function spawnOne(elapsedSec) {
  // usa constrain() y random() (funciones de p5)
  let bombChanceBase = 0.08 + elapsedSec * 0.01;
  let bombChance = constrain(bombChanceBase, 0.08, 0.28);
  // usa if con random()
  if (random() < bombChance) { 
    let newBomb = createBomb();
    bombs.push(newBomb); 
  } else { 
    let newBalloon = createBalloon();
    balloons.push(newBalloon); 
  }
}

// actualiza y dibuja todos los globos y bombas
function renderAll() {
  // actualiza y dibuja globos (va de atrás para adelante)
  for (let i = balloons.length - 1; i >= 0; i--) { 
    updateBalloon(balloons[i]); 
    renderBalloon(balloons[i]); 
  }
  // actualiza y dibuja bombas
  for (let i = bombs.length - 1; i >= 0; i--) { 
    updateBomb(bombs[i]); 
    renderBomb(bombs[i]); 
  }
}

// elimina los globos y bombas que ya salieron de la pantalla (arriba)
function cleanup() {
  // elimina globos que salieron
  let newBalloons = [];
  for (let i = 0; i < balloons.length; i++) {
    if (balloons[i].y + balloons[i].radius > 0) {
      newBalloons.push(balloons[i]);
    }
  }
  balloons = newBalloons;
  
  // elimina bombas que salieron
  let newBombs = [];
  for (let i = 0; i < bombs.length; i++) {
    if (bombs[i].y + bombs[i].radius > 0) {
      newBombs.push(bombs[i]);
    }
  }
  bombs = newBombs;
}

// crea un globo (usando funciones básicas de p5)
function createBalloon() {
  let balloon = {};
  // usa random() de p5 para valores aleatorios
  balloon.radius = random(30, 54); // tamaño aleatorio
  // usa width y height (variables de sistema de p5)
  balloon.x = random(balloon.radius, width - balloon.radius); // posición x aleatoria
  balloon.y = height + balloon.radius; // empieza abajo de la pantalla
  balloon.speed = random(2.5, 4.5); // velocidad aleatoria
  // color blanco para los globos
  balloon.col = color(255, 255, 255);
  balloon.wobbleSeed = random(1000); // semilla para el movimiento
  return balloon;
}

// actualiza la posición del globo
function updateBalloon(balloon) {
  balloon.y -= balloon.speed; // sube
  // usa sin() y frameCount (variable de sistema de p5)
  let wobble = sin((frameCount + balloon.wobbleSeed) * 0.08) * 0.8;
  balloon.x += wobble * 0.5;
}

// dibuja el globo
function renderBalloon(balloon) {
  noStroke();
  fill(balloon.col);
  circle(balloon.x, balloon.y, balloon.radius * 2);
}

// chequea si el click está dentro del globo
// usa mouseX y mouseY (variables de sistema de p5) y dist()
function isBalloonHit(balloon, mx, my) { 
  return dist(mx, my, balloon.x, balloon.y) <= balloon.radius; 
}

// crea una bomba (usando funciones básicas de p5)
function createBomb() {
  let bomb = {};
  // usa random() de p5
  bomb.radius = random(26, 38); // tamaño aleatorio
  // usa width y height (variables de sistema de p5)
  bomb.x = random(bomb.radius, width - bomb.radius); // posición x aleatoria
  bomb.y = height + bomb.radius; // empieza abajo
  bomb.speed = random(1.5, 2.5); // velocidad
  return bomb;
}

// actualiza la posición de la bomba
function updateBomb(bomb) { 
  bomb.y -= bomb.speed; // sube
}

// dibuja la bomba
function renderBomb(bomb) {
  noStroke();
  fill(0); // negro
  circle(bomb.x, bomb.y, bomb.radius * 2);
}

// chequea si el click está dentro de la bomba
// usa dist() de p5
function isBombHit(bomb, mx, my) { 
  return dist(mx, my, bomb.x, bomb.y) <= bomb.radius; 
}
