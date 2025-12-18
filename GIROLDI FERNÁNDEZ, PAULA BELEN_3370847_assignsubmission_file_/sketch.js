let sonido;
let puntaje = 0;
let proximoPezEn = 7;
let tamañoPez = 230;

let listaImagenes = [
    "img/pez.png",
    "img/pez2.png",
    "img/pez3.png",
    "img/pez4.png",
    "img/pez5.png"
];

function preload() {
    sonido = loadSound('sonidos/audiowpp.mpeg');
}

function setup() {
    select('body').addClass('colorFondo');
    select('#titulo').addClass('estiloTitulo');

    ajustarTamaños();
    nuevaPosicion(select('#pez'));

    select('#pez').mousePressed(() => pezTocado(select('#pez')));
    select('#pez').touchStarted(() => pezTocado(select('#pez')));
}

function draw() {
    let gato = select('#mouse');
    gato.position(mouseX - 105, mouseY +80);  
}

function windowResized() {
    ajustarTamaños();
}

function ajustarTamaños() {
    if (windowWidth <= 480) {
        tamañoPez = 120;
    } else if (windowWidth <= 768) {
        tamañoPez = 160;
    } else {
        tamañoPez = 230;
    }

    let todosLosPeces = selectAll('#pez, .pez-extra');
    for (let p of todosLosPeces) {
        p.size(tamañoPez, tamañoPez);
    }
}

function nuevaPosicion(elemento) {
    let margen = 100;
    let nuevaX = random(margen, windowWidth - tamañoPez - margen);
    let nuevaY = random(margen, windowHeight - tamañoPez - margen);
    elemento.position(nuevaX, nuevaY);
}

function playSonido() {
    if (!sonido.isPlaying()) {
        sonido.play();
    }
}

function pezTocado(pezElemento) {
    puntaje++;
    select('#puntuacion').html('Puntos: ' + puntaje);
    nuevaPosicion(pezElemento);
    playSonido();

    if (puntaje >= proximoPezEn) {
        crearPezExtra();
        proximoPezEn += 5;
    }
}

function crearPezExtra() {
    let imgPath = random(listaImagenes);
    let pezNuevo = createImg(imgPath, 'pez extra');
    pezNuevo.addClass('pez-extra');
    pezNuevo.size(tamañoPez, tamañoPez);
    nuevaPosicion(pezNuevo);

    pezNuevo.mousePressed(() => pezTocado(pezNuevo));
    pezNuevo.touchStarted(() => pezTocado(pezNuevo));
}