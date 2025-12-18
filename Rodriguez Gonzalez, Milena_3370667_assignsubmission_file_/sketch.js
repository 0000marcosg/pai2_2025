let subtitulo;
let botonInicio; 
let score = 0; 
let scoreDisplay; 

let btnRepeat, btnLife;
let vidas = 0; 

let sonidoUno, sonidoDos, sonidoTres, sonidoCuatro, sonidoCinco, sonidoSeis;

let secuenciaComputadora = [];
let secuenciaJugador = [];
let turnoComputadora = false;
let indiceSecuencia = 0;
let velocidadJuego = 60; 
let duracionLuz = 300; 
let bloques = ['uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis'];

let nivel = 1; 
let maxNivel = 20; 
const MAX_PATRON_LARGO = 7; 

const COSTO_REPEAT = 100;
const COSTO_VIDA = 200;

const PAUSA_GAME_OVER = 300;
const PAUSA_MENSAJE_CORRECTO = 500; 
const PAUSA_VICTORIA = 1000;


function preload (){
    sonidoUno = loadSound('sonido/nota_1.mp3'); 
    sonidoDos = loadSound('sonido/nota_2.mp3');
    sonidoTres = loadSound('sonido/nota_3.mp3');
    sonidoCuatro = loadSound('sonido/nota_4.mp3');
    sonidoCinco = loadSound('sonido/nota_5.mp3');
    sonidoSeis = loadSound('sonido/nota_6.mp3');
}


function setup() {
    scoreDisplay = select('#score-display');
    scoreDisplay.html(`Puntaje: ${score}`);

    subtitulo = createElement('h3', '').parent('mensajes-centrales').addClass('estiloTitulo');
    
    botonInicio = createButton('INICIAR JUEGO');
    botonInicio.parent('controles-y-estado').addClass('estiloInicio');

    botonInicio.mousePressed(() => {
        botonInicio.hide();
        iniciarRonda(); 
    });

    select('#uno').mousePressed(manejarClickJugador); 
    select('#dos').mousePressed(manejarClickJugador);
    select('#tres').mousePressed(manejarClickJugador);
    select('#cuatro').mousePressed(manejarClickJugador);
    select('#cinco').mousePressed(manejarClickJugador); 
    select('#seis').mousePressed(manejarClickJugador);

    let botonesAyudaDiv = select('#botones-ayuda');
    
    btnRepeat = createButton(`REPETIR PATRÓN<br>(${COSTO_REPEAT} PUNTOS)`).id('btn-repeat').addClass('boton-ayuda');
    btnRepeat.parent(botonesAyudaDiv);
    btnRepeat.mousePressed(repetirPatron);

    btnLife = createButton(`VIDA EXTRA<br>(${COSTO_VIDA} PUNTOS)`).id('btn-life').addClass('boton-ayuda');
    btnLife.parent(botonesAyudaDiv);
    btnLife.mousePressed(comprarVidaExtra);
    
    revisarBotonesAyuda(); 
}

function revisarBotonesAyuda() {
    if (score >= COSTO_REPEAT) {
        btnRepeat.removeAttribute('disabled');
    } else {
        btnRepeat.attribute('disabled', true);
    }
    
    if (score >= COSTO_VIDA) {
        btnLife.removeAttribute('disabled');
    } else {
        btnLife.attribute('disabled', true);
    }
}

function repetirPatron() {
    if (turnoComputadora) return; 

    if (score >= COSTO_REPEAT) {
        score -= COSTO_REPEAT;
        scoreDisplay.html(`Puntaje: ${score}`);
        revisarBotonesAyuda();
        
        turnoComputadora = true; 
        indiceSecuencia = 0;
        secuenciaJugador = []; 
        subtitulo.html('PATRÓN REPETIDO. Observa!');
    } else {
        subtitulo.html('No tienes suficientes puntos para repetir!');
    }
}

function comprarVidaExtra() {
    if (score >= COSTO_VIDA) {
        score -= COSTO_VIDA;
        vidas++; 
        scoreDisplay.html(`Puntaje: ${score}`);
        revisarBotonesAyuda();
        subtitulo.html(`Compraste 1 vida extra! Vidas restantes: ${vidas}`);
    } else {
        subtitulo.html('No tienes suficientes puntos para comprar una vida!');
    }
}


function reiniciarJuego() {
    nivel = 1; 
    secuenciaComputadora = [];
    secuenciaJugador = [];
    turnoComputadora = false; 
    indiceSecuencia = 0;
    
    score = 0; 
    vidas = 0; 
    scoreDisplay.html(`Puntaje: ${score}`);
    
    subtitulo.html('Patrón Erróneo! Puntuación final: ' + score);
    botonInicio.html('VOLVER A INICIAR');
    botonInicio.show(); 
    revisarBotonesAyuda(); 
}

function iniciarRonda() {
    secuenciaJugador = [];
    turnoComputadora = true; 
    indiceSecuencia = 0;
    
    if (nivel <= MAX_PATRON_LARGO) {
        if (nivel === 1) {
            secuenciaComputadora = [];
        }
        secuenciaComputadora.push(random(bloques));
    } else {
        secuenciaComputadora = [];
        for (let i = 0; i < MAX_PATRON_LARGO; i++) {
            secuenciaComputadora.push(random(bloques));
        }
    }
    
    if (nivel > maxNivel) {
        subtitulo.html('Ganaste! Has completado el juego.');
        turnoComputadora = true; 
        botonInicio.html('VOLVER A INICIAR');
        botonInicio.show();
        return;
    }
    
    subtitulo.html(`Nivel ${nivel} - Turno de la Computadora...`);
    revisarBotonesAyuda(); 
}

function draw() {
    if (turnoComputadora && frameCount % velocidadJuego === 0) {
        
        if (indiceSecuencia < secuenciaComputadora.length) {
            reproducirNota(secuenciaComputadora[indiceSecuencia]);
            indiceSecuencia++;
        } else {
            turnoComputadora = false; 
            indiceSecuencia = 0;
            secuenciaJugador = [];
            
            subtitulo.html(`Nivel ${nivel} - Tu Turno! Repite el patrón.`); 
        }
    }
}

function reproducirNota(id) {
    let sonidoActual;
    if (id === 'uno') { sonidoActual = sonidoUno; } 
    else if (id === 'dos') { sonidoActual = sonidoDos; }
    else if (id === 'tres') { sonidoActual = sonidoTres; }
    else if (id === 'cuatro') { sonidoActual = sonidoCuatro; }
    else if (id === 'cinco') { sonidoActual = sonidoCinco; }
    else if (id === 'seis') { sonidoActual = sonidoSeis; }

    select('#' + id).addClass('animacionUno');

    setTimeout(() => {
        select('#' + id).removeClass('animacionUno');
    }, duracionLuz); 
    
    sonidoActual.play(); 
}

function manejarClickJugador() {
    if (!turnoComputadora) {
        let idClick = this.elt.id; 
        
        reproducirNota(idClick); 

        secuenciaJugador.push(idClick);
        let indiceActual = secuenciaJugador.length - 1;
        
        if (secuenciaJugador[indiceActual] !== secuenciaComputadora[indiceActual]) {
            
            if (vidas > 0) {
                vidas--;
                turnoComputadora = true; 
                secuenciaJugador = []; 
                
                subtitulo.html(`FALLASTE! Usaste 1 vida. Vidas restantes: ${vidas}. El patrón se repite.`);
                
                setTimeout(() => {
                    turnoComputadora = true; 
                    indiceSecuencia = 0;
                }, 1500); 
                
                return;
            }
            
            subtitulo.html('Patrón Erróneo! Puntuación final: ' + score);
            turnoComputadora = true; 
            setTimeout(reiniciarJuego, PAUSA_GAME_OVER); 
            return;
        }
        
        const esUltimoClick = (secuenciaJugador.length === secuenciaComputadora.length);
        
        if (esUltimoClick) {
            
            score += 50; 
            scoreDisplay.html(`Puntaje: ${score}`);
            
            if (nivel === maxNivel) { 
                subtitulo.html(`Ganaste! Puntuación final: ${score}`);
                turnoComputadora = true; 
                setTimeout(() => {
                    botonInicio.html('JUGAR DE NUEVO');
                    botonInicio.show();
                    nivel = 1; 
                }, PAUSA_VICTORIA); 
                return;
            }
            
            turnoComputadora = true; 
            nivel++; 
            subtitulo.html('Patrón Correcto!'); 
            
            setTimeout(iniciarRonda, PAUSA_MENSAJE_CORRECTO); 
        }
    }
}