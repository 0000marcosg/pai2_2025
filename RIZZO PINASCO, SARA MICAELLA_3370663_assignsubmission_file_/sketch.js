let sonidoClick;
let sonidoCaida;
let clicks = 0;
let rotura;
let imagenes = [
    'img/1.jpg',
    'img/2.jpg',
    'img/3.jpg',
    'img/4.jpg',
    'img/5.jpg',
    'img/6.jpg',
    'img/7.jpg',
    'img/8.jpg',
    'img/9.jpg',
    'img/10.jpg',
    'img/11.jpg',
    'img/12.jpg',
    'img/13.jpg',
    'img/14.jpg',
    'img/15.jpg',
    'img/16.jpg',
    'img/17.jpg',
    'img/18.jpg',
    'img/19.jpg',
    'img/20.jpg',
    'img/21.jpg',
    'img/22.jpg',
    'img/23.jpg',
    'img/24.jpg',
    'img/25.jpg',
    'img/26.jpg',
    'img/27.jpg',
    'img/28.jpg',
    'img/29.jpg',
    'img/30.jpg',
];
let paredActual;
let zIndexContador = 2;
let elMartillo; 

function setup() {
    noCanvas(); 
    
    paredActual = select('#primeraPared');
    
    elMartillo = select('#cursorMartillo');

    sonidoClick = loadSound('sonidos/click.mp3');
    sonidoCaida = loadSound('sonidos/caida.mp3');

    rotura = int(random(5, 10));
}

function draw() {

    if (elMartillo) {
        elMartillo.position(winMouseX - 20, winMouseY - 20);
    }
}

function mousePressed() {
    if (getAudioContext().state !== 'running') {
        getAudioContext().resume();
    }

    elMartillo.addClass('martilloGolpea');
    setTimeout(() => {
        elMartillo.removeClass('martilloGolpea');
    }, 100);

    contarClicks();
    
    if (sonidoClick.isLoaded()) {
        sonidoClick.play();
    }
    
    paredActual.addClass('paredVibra');
    setTimeout(() => {
        paredActual.removeClass('paredVibra');
    }, 200);

    if (clicks >= rotura) {
        generarNuevaPared();
        rotura = int(random(5, 10));
        clicks = 0;
    }
}

function generarNuevaPared() {
    if (sonidoCaida.isLoaded()) {
        sonidoCaida.play();
    }

    let nuevaPared = createDiv(); 
    nuevaPared.addClass('pared');
    nuevaPared.addClass('dos');
    
    nuevaPared.style('z-index', zIndexContador);
    zIndexContador++;

    let imagenRandom = random(imagenes);
    nuevaPared.style('background-image', `url('${imagenRandom}')`);
    
    nuevaPared.parent(select('.container'));

    apareceNueva(nuevaPared);
    
    paredActual = nuevaPared;
}


function contarClicks(){
    clicks = clicks + 1;
}

function apareceNueva(div) {
    void div.elt.offsetHeight; 
    div.addClass('dosAparece');
}