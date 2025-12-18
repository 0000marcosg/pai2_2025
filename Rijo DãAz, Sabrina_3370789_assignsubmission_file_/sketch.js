let sonidoPaloma, sonidoGato, sonidoPez2;

function preload() {
    sonidoPaloma = loadSound('recursos/sonido_paloma.mp3');
    sonidoGato = loadSound('recursos/sonido_gato.mp3');
    sonidoPez2 = loadSound('recursos/sonido_pez.mp4');
}

function setup() {
    select('#paloma').mousePressed(animarPaloma);
    select('#gato').mousePressed(animarGato);
    select('#pez').mousePressed(animarPez);
    select('#tortuga').mousePressed(animarTortuga);
    select('#pez2').mousePressed(animarPez2);
    select('#pez3').mousePressed(animarPez3);
    select('#gato2').mousePressed(animarGato2);
    select('#gato3').mousePressed(animarGato3);
}

function animarPaloma() {
    if (sonidoPaloma.isLoaded()) 
        sonidoPaloma.play();
}

function animarGato() {
    if (sonidoGato.isLoaded()) 
        sonidoGato.play();
}

function animarPez() {
    let pez = select('#pez');
    pez.addClass('animacionPez');
    setTimeout(() => pez.removeClass('animacionPez'), 2000);
}

function animarTortuga() {
    let t = select('#tortuga');
    t.addClass('animacionTortuga');
    setTimeout(() => t.removeClass('animacionTortuga'), 5000);
}

function animarPez2() {
    if (sonidoPez2.isLoaded()) sonidoPez2.play();
}

function animarPez3() {
    let pez3 = select('#pez3');
    pez3.toggleClass('colorPez3');
}
function animarGato2(){
   select('#gato2').position(random(200, windowWidth) - 200 ,random(200, windowHeight) - 200); 
}
function animarGato3() {
    let g3 = select('#gato3');
    g3.addClass('animacionGato3');
    setTimeout(() => g3.removeClass('animacionGato3'), 2000);
}
