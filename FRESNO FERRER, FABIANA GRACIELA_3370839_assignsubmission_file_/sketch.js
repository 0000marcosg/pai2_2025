let contador = 0;
let tamañoGlobo = 200;
let mensaje;
let nivel = 0;        
let ultimosNumeros = 0;
let flash; 
let ciclo = 0;  
let pop, inflate;

function setup() {

    pop = loadSound('sonidos/balloonpop-83760.mp3');
    inflate = loadSound('sonidos/balloon-inflate-2-184053.mp3');

    select('#uno').addClass('contador');
    select('#dos').addClass('globo');

    select('#dos').html('<img src="img/globoazul.png">');

    select('#dos').mousePressed(sumador);

    actualizarTamaño();

    cambiarGlobo(0);
}

    // FUNCIONES //

function actualizarTamaño() {
    select('#dos img').style('width', tamañoGlobo + 'px');
    select('#dos img').style('height', tamañoGlobo + 'px');
}

function cambiarGlobo(nivel) {
    
    select('#dos img').removeClass('moverHorizontal');
    select('#dos img').removeClass('moverDiagonal');

    if (nivel === 0) {
        select('#dos').html('<img src="img/globoazul.png">');
        select('body').style('background-image', 'url("img/fondo-0.jpeg")');
        select('body').style('background-size', 'cover');
        select('body').style('background-position', 'center');
    }

    if (nivel === 1) {
        select('#dos').html('<img src="img/globoamarillo.png">');
        select('#dos img').addClass('moverHorizontal');
        select('body').style('background-image', 'url("img/fondo-1.jpeg")');
        select('body').style('background-size', 'cover');
        select('body').style('background-position', 'center');
    }

    if (nivel === 2) {
        select('#dos').html('<img src="img/globorosa.png">');
        select('#dos img').addClass('moverDiagonal');
        select('body').style('background-image', 'url("img/fondo-2.jpg")');
        select('body').style('background-size', 'cover');
        select('body').style('background-position', 'center');
    }

    actualizarTamaño();

}

function sumador() {
    contador++;
    select('#uno').html(contador);

    // NIVELES //

    ciclo = contador % 600;

    if (ciclo < 200) {
        nivel = 0;

    } else if (ciclo < 400) {
        nivel = 1;

    } else {
        nivel = 2;   
    }

    // ÚLTIMOS 10 CLICS //

ultimosNumeros = contador % 200;

if (ultimosNumeros >= 190) {
    select('#uno').style('color', 'red');
    select('#uno').addClass('latir');
    select('#dos img').addClass('temblar');

} else {
    select('#uno').style('color', 'black');
    select('#uno').removeClass('latir');
    select('#dos img').removeClass('temblar');
}
    // AUMENTAR EL TAMAÑO DEL GLOBO //

    if (contador % 5 === 0) {
        tamañoGlobo += 16;
        actualizarTamaño();

    if (inflate.isPlaying()) { 
            inflate.stop(); 
        }
            inflate.play();
    }

    // POP //

    if (ultimosNumeros === 0) {

        mensaje = createElement('h1', '¡POP!').addClass('mensaje').addClass('desaparecer');

    if (pop.isPlaying()) { 
            pop.stop(); 
        }
            pop.play();

        flash = createDiv('').addClass('flash');
        setTimeout(()=>flash.remove(), 300);

    // ReINICIO DEL GLOBO CADA 200 CLICS //

        tamañoGlobo = 200;

    // CAMBIAR GLOBO SEGÚN NIVEL

        cambiarGlobo(nivel);

        setTimeout(() => {
            mensaje.remove();
            mensaje = null;
        }, 3000);
}

    // REINICIO //

    if (contador % 600 === 0) {
        contador = 0;
        tamañoGlobo = 200;
        cambiarGlobo(0);
    }
}




