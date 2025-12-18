const loader   = document.getElementById('loader');
const progress = document.getElementById('progress');
const text     = document.getElementById('loadingText');


let width = 0;                // Porcentaje actual del “revelado” del título
let hoverActive = false;      // Saber si el usuario está encima del loader
let moving = false;           // Evita moverlo de nuevo mientras ya está esquivando
let posX = 0, posY = 0;       // Posición a la que se desplaza el loader cuando esquiva

let fillInterval = null;      // Intervalo que rellena el título
let emptyInterval = null;     // Intervalo que lo vacía
let dodgeTimers = [];         // Timers que controlan los movimientos aleatorios

// Ciclo de “intentos de escape” del loader, para que no esquive siempre igual
const cycle = [
  { count: 1, interval: 2000 },
  { count: 2, interval: 1000 },
  { count: 1, interval: 1800 },
];
let cycleIndex = 0;

// Limpia todos los timers que afectan el fill, empty y esquives
function stopAllTimers() {
  if (emptyInterval) { clearInterval(emptyInterval); emptyInterval = null; }
  dodgeTimers.forEach(t => clearTimeout(t));
  dodgeTimers = [];
}

// Limpia solo los timers que disparan movimientos aleatorios
function stopDodgeTimersOnly() {
  dodgeTimers.forEach(t => clearTimeout(t));
  dodgeTimers = [];
}

// Empieza a llenar el título hacia arriba
function startFill() {
  if (fillInterval) return; // evita duplicar el intervalo

  clearInterval(emptyInterval); // si estaba vaciando, lo frena
  emptyInterval = null;

  fillInterval = setInterval(() => {
    // se limita al 70% para que nunca llegue a completarse del todo
    width = Math.min(70, width + 1);
    document.querySelector('.img-fill').style.height = width + '%';
  }, 25);
}

// Vacía el título hacia abajo
function startEmpty() {
  if (emptyInterval) return;

  clearInterval(fillInterval);
  fillInterval = null;

  emptyInterval = setInterval(() => {
    width = Math.max(0, width - 2);
    document.querySelector('.img-fill').style.height = width + '%';

    // Cuando llega a 0, si el usuario sigue encima, vuelve a rellenar
    if (width === 0) {
      clearInterval(emptyInterval);
      emptyInterval = null;

      if (hoverActive && !moving) {
        startFill();
      }
    }
  }, 20);
}


// Ciclo que define cada cuánto tiempo el loader decide “escapar”
function startCycle() {

  stopDodgeTimersOnly(); // resetea cualquier programación previa

  const step = cycle[cycleIndex];

  // Si ya está bastante lleno, dispara un escape extra
  if (width >= 40 && hoverActive && !moving) {
    dodge();
  }

  // Programa uno o varios escapes según el ciclo actual
  for (let i = 1; i <= step.count; i++) {
    const t = setTimeout(() => {
      if (hoverActive) dodge();
    }, step.interval * i);
    dodgeTimers.push(t);
  }

  // Cuando este paso termina, avanza al siguiente y repite
  const totalStepTime = step.interval * step.count + 100;
  const next = setTimeout(() => {
    cycleIndex = (cycleIndex + 1) % cycle.length;
    if (hoverActive) startCycle();
  }, totalStepTime);
  dodgeTimers.push(next);
}


// Hace que el loader “salte” a otra posición
function dodge() {
  if (!hoverActive || moving) return;
  moving = true;

  loader.classList.add('blinking'); // feedback visual de escape
  text.classList.add('blinking');

  clearInterval(fillInterval); // si estaba llenando, lo corta
  fillInterval = null;

// Guardamos los valores del tamaño real de la pantalla visible
const screenW = window.innerWidth;
const screenH = window.innerHeight;

// Guardamos el tamaño del loader
const rect = loader.getBoundingClientRect();
const w = rect.width;
const h = rect.height;

// Definimos un margen de seguridad para que nunca toque el borde
const EDGE = 30;

// Definimos el área máxima donde puede moverse sin salirse
const maxX = (screenW - w) / 2 - EDGE;
const maxY = (screenH - h) / 2 - EDGE;

// Genera una nueva posición aleatoria
posX = (Math.random() * 2 - 1) * maxX;
posY = (Math.random() * 2 - 1) * maxY;

loader.style.transform = `translate(${posX}px, ${posY}px)`;

  // Cambia la frase al mismo tiempo que se mueve
  mostrarFrase();

  setTimeout(() => {
    loader.classList.remove('blinking');
    text.classList.remove('blinking');
    moving = false;

    startEmpty(); // después de moverse se vacía
  }, 700);
}


// ---------------------------------------------------------------------
// Eventos principales del loader
// ---------------------------------------------------------------------

loader.addEventListener('mouseenter', () => {
  hoverActive = true;
  text.textContent = 'Loading...';  // cambia a estado activo
  startFill();
  startCycle();
});

loader.addEventListener('mouseleave', () => {
  hoverActive = false;
  text.textContent = 'Loading...?';  // vuelve al “modo descanso”
  stopAllTimers();
  startEmpty();
});


// ---------------------------------------------------------------------
// Frases dinámicas
// ---------------------------------------------------------------------

const fraseSegEl = document.getElementById('fraseSeg');

// Lista de frases que aparecen cuando el loader esquiva
const MENSAJES = [
  "Casi, casi...",
  "Guardando como 'final_final_v12 ahora si' 💾",
  "No lo toques, lo asustás 😅",
  "Paciencia es una virtud...",
  "Va re bien… (mentira)",
  "Esperando feedback del cliente...",
  "Esto carga mejor con un cafecito ☕️",
  "El progreso es una ilusión...",
  "Perseguilo como a tu título de Diseñador/a 😬",
  "La ansiedad es real 😵‍💫",
  "Consejo: no lo mires fijo 👀",
  "Justo ayer dejamos de cargar",
  "Dicen que la paciencia paga 🧾",
  "Procesando tus 47 capas sin nombre 🧩",
  "No es un bug, es arte 🎨",
  "Esto es un test de paciencia… ⏳",
  "Previsualizando la entrega del viernes 😰",
  "Falta un poquititito…",
  "Cuando cargue ganas una licencia de Adobe 😬",
  "No está cargando, esta renderizando 😎",
  "La barra esta cargando´nt"
];

// Selecciona una frase aleatoria
function mostrarFrase() {
  if (!fraseSegEl) return;
  const f = MENSAJES[Math.floor(Math.random() * MENSAJES.length)];
  fraseSegEl.textContent = f;
}


