
var puntos = 0;
var estadoJuego = 'inicio'; // 'inicio', 'jugando', 'ganado', 'perdido'
var tiempoInicial = 25;
var tiempoRestante = tiempoInicial;
var metaTesoros = 20;
var tiempoModalInicio = 0;
var tiempoAnterior = 0;
var intervaloJuego = null;
var intervaloBrillo = null;
var sonido = null;

var treasuresContainer = document.getElementById('contenedorTesoros');
var effectsContainer = document.getElementById('contenedorEfectos');
var uiInfo = document.getElementById('uiInfo');
var contadorRegresivo = document.getElementById('contadorRegresivo');
var numeroContador = document.getElementById('numeroContador');
var modalGanado = document.getElementById('modalGanado');
var modalPerdido = document.getElementById('modalPerdido');
var puntosDisplay = document.getElementById('puntos');
var tiempoDisplay = document.getElementById('tiempo');
var puntosPerdido = document.getElementById('puntosPerdido');
var btnJugarNuevo = document.getElementById('btnJugarNuevo');
var btnIntentarNuevo = document.getElementById('btnIntentarNuevo');

function init() {
    sonido = new Audio('sonidos/done.mp3');
    
    btnJugarNuevo.addEventListener('click', reiniciarJuego);
    btnIntentarNuevo.addEventListener('click', reiniciarJuego);
    
    treasuresContainer.addEventListener('click', function(e) {
        if (e.target.classList.contains('tesoro') || e.target.closest('.tesoro')) {
            var treasure = e.target.classList.contains('tesoro') ? e.target : e.target.closest('.tesoro');
            clickearTesoro(treasure);
        }
    });
    
    iniciarCuentaRegresiva();
}

function iniciarCuentaRegresiva() {
    estadoJuego = 'inicio';
    var numero = 3;
    contadorRegresivo.classList.remove('oculto');
    numeroContador.textContent = numero;
    
    var intervalo = setInterval(function() {
        numero--;
        if (numero > 0) {
            numeroContador.textContent = numero;
        } else {
            clearInterval(intervalo);
            contadorRegresivo.classList.add('oculto');
            empezarJuego();
        }
    }, 1000);
}

function empezarJuego() {
    estadoJuego = 'jugando';
    uiInfo.classList.remove('oculto');
    
    puntos = 0;
    tiempoRestante = tiempoInicial;
    tiempoAnterior = Date.now();
    
    actualizarUI();
    crearTesoro();
    
    intervaloJuego = setInterval(actualizarJuego, 100);
    intervaloBrillo = setInterval(actualizarBrillo, 50);
}

function actualizarJuego() {
    if (estadoJuego !== 'jugando') return;
    
    var tiempoActual = Date.now();
    var tiempoTranscurrido = (tiempoActual - tiempoAnterior) / 1000;
    
    if (tiempoTranscurrido >= 1) {
        tiempoRestante = tiempoRestante - tiempoTranscurrido;
        tiempoAnterior = tiempoActual;
        actualizarUI();
        
        if (tiempoRestante <= 0) {
            tiempoRestante = 0;
            terminarJuego();
        }
    }
}

function actualizarBrillo() {
    if (estadoJuego !== 'jugando') return;
    
    var treasures = document.querySelectorAll('.tesoro');
    treasures.forEach(function(treasure) {
        var brillo = parseFloat(treasure.dataset.brillo) || 90;
        var subiendo = treasure.dataset.subiendo === 'true';
        
        if (subiendo) {
            brillo += 2;
            if (brillo > 120) {
                brillo = 120;
                subiendo = false;
            }
        } else {
            brillo -= 2;
            if (brillo < 60) {
                brillo = 60;
                subiendo = true;
            }
        }
        
        treasure.dataset.brillo = brillo;
        treasure.dataset.subiendo = subiendo;
        treasure.style.opacity = brillo / 255;
    });
}

function crearTesoro() {
    treasuresContainer.innerHTML = '';
    
    var treasure = document.createElement('div');
    treasure.className = 'tesoro';
    treasure.dataset.brillo = 90;
    treasure.dataset.subiendo = 'true';
    treasure.style.opacity = 90 / 255;
    
    var img = document.createElement('img');
    img.src = 'imagenes/tesoro.png';
    img.alt = 'Tesoro';
    treasure.appendChild(img);
    
    var x = Math.random() * (window.innerWidth - 100) + 50;
    var y = Math.random() * (window.innerHeight - 100);
    treasure.style.left = x + 'px';
    treasure.style.top = y + 'px';
    
    treasuresContainer.appendChild(treasure);
}

function clickearTesoro(treasure) {
    if (estadoJuego !== 'jugando') return;
    
    puntos++;
    actualizarUI();
    
    var rect = treasure.getBoundingClientRect();
    var x = rect.left + rect.width / 2;
    var y = rect.top + rect.height / 2;
    crearEfecto(x, y);
    
    if (sonido) {
        sonido.currentTime = 0;
        sonido.play().catch(function(e) {
        });
    }
    
    crearTesoro();
    
    if (puntos >= metaTesoros) {
        terminarJuego();
    }
}

function crearEfecto(x, y) {
    var effect = document.createElement('div');
    effect.className = 'efecto';
    effect.style.left = x + 'px';
    effect.style.top = y + 'px';
    effectsContainer.appendChild(effect);
    
    setTimeout(function() {
        effect.remove();
    }, 300);
}

function terminarJuego() {
    estadoJuego = puntos >= metaTesoros ? 'ganado' : 'perdido';
    
    clearInterval(intervaloJuego);
    clearInterval(intervaloBrillo);
    
    uiInfo.classList.add('oculto');
    treasuresContainer.innerHTML = '';
    
    if (estadoJuego === 'ganado') {
        modalGanado.classList.remove('oculto');
    } else {
        puntosPerdido.textContent = puntos;
        modalPerdido.classList.remove('oculto');
    }
}

function reiniciarJuego() {
    modalGanado.classList.add('oculto');
    modalPerdido.classList.add('oculto');
    
    iniciarCuentaRegresiva();
}

function actualizarUI() {
    puntosDisplay.textContent = puntos;
    tiempoDisplay.textContent = Math.floor(tiempoRestante);
}

window.addEventListener('load', init);

