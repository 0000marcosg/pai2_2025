let totalCajas = 16;
let indiceCorrecto;
let colorBase;
let colorDiferente;
let sonidoCorrecto;
let sonidoIncorrecto;

let dificultad = 46;      
let minDificultad = 6;     
let maxDificultad = 46;

let nivel = 1;
let nivelMaximo = 20;

let sonidoVictoria;  
let sonidoVictoriaYaSono = false;

let modo = "facil"; //facil es default



function preload() {
    sonidoCorrecto = loadSound('sonido/correcto.mp3');
    sonidoIncorrecto = loadSound('sonido/wompwomp.mp3');
    sonidoVictoria = loadSound('sonido/yippee!.mp3');
}

function setup() {
    

// tutorial imagen aparece   
    setTimeout(() => {
        let intro = document.getElementById('tutorial-img');
        let page = document.getElementById('contenido-de-la-pagina');

        intro.classList.add('hidden');
        page.classList.add('visible');

        // eliminar imagen
        setTimeout(() => intro.remove(), 1200);

    }, 5000);





// juego comienza

    if (nivel == 1) {
        select('#Juego-Completado').html ("<h1>¡Comienza!</h1>");
    }

// divs de cajas y verificadores

    noCanvas(); 
    select('body').addClass('body');
    select('#flex-container').addClass('flex-container');
    select('#titulo').addClass('titulo');
    select('#cajas').addClass('grid4x4');
    select('#Juego-Completado').addClass('Juego-Completado');

    select('#uno').addClass('cajaUno');
    select('#dos').addClass('cajaDos');
    select('#tres').addClass('cajaTres');
    select('#cuatro').addClass('cajaCuatro');
    select('#cinco').addClass('cajaCinco');
    select('#seis').addClass('cajaSeis');
    select('#siete').addClass('cajaSiete');
    select('#ocho').addClass('cajaOcho');
    select('#nueve').addClass('cajaNueve');
    select('#diez').addClass('cajaDiez');
    select('#once').addClass('cajaOnce');
    select('#doce').addClass('cajaDoce');
    select('#trece').addClass('cajaTrece');
    select('#catorce').addClass('cajaCatorce');
    select('#quince').addClass('cajaQuince');
    select('#dieciseis').addClass('cajaDieciseis');

    select('#uno').mousePressed(() => verificarCaja(0));
    select('#dos').mousePressed(() => verificarCaja(1));
    select('#tres').mousePressed(() => verificarCaja(2));
    select('#cuatro').mousePressed(() => verificarCaja(3));
    select('#cinco').mousePressed(() => verificarCaja(4));
    select('#seis').mousePressed(() => verificarCaja(5));
    select('#siete').mousePressed(() => verificarCaja(6));
    select('#ocho').mousePressed(() => verificarCaja(7));
    select('#nueve').mousePressed(() => verificarCaja(8));
    select('#diez').mousePressed(() => verificarCaja(9));
    select('#once').mousePressed(() => verificarCaja(10));
    select('#doce').mousePressed(() => verificarCaja(11));
    select('#trece').mousePressed(() => verificarCaja(12));
    select('#catorce').mousePressed(() => verificarCaja(13));
    select('#quince').mousePressed(() => verificarCaja(14));
    select('#dieciseis').mousePressed(() => verificarCaja(15));



// seleccionar modo facil o dificil
    let radios = document.getElementsByName("modo");
    radios.forEach(radio => {
        radio.addEventListener("change", () => {
            modo = radio.value;
            nuevaRonda();
        });
    });





    nuevaRonda();
}


// dificultad fija en modo facil
function saltoFijo(valor) {
    return random([valor - dificultad, valor + dificultad]);
}


function nuevaRonda() {
// generar colores
    r = random(50, 255);
    g = random(50, 255);
    b = random(50, 255);
    colorBase = color(r, g, b);
    
    let rd, gd, bd;
    
    // modo facil
    if (modo === "facil") {
        rd = saltoFijo(r);
        gd = saltoFijo(g);
        bd = saltoFijo(b);
    }

    // modo dificil
    else {
        rd = r + random(-dificultad, dificultad);
        gd = g + random(-dificultad, dificultad);
        bd = b + random(-dificultad, dificultad);
    }

    colorDiferente = color(
        constrain(rd, 0, 255),
        constrain(gd, 0, 255),
        constrain(bd, 0, 255)
    );

    indiceCorrecto = floor(random(16));

    ids = [
        '#uno','#dos','#tres','#cuatro','#cinco','#seis','#siete','#ocho',
        '#nueve','#diez','#once','#doce','#trece','#catorce','#quince','#dieciseis'
    ];

    i = 0;
    while (i < 16) {
        select(ids[i]).style('background-color', colorBase.toString('#rrggbb'));
        i = i + 1;
    }

    select(ids[indiceCorrecto]).style('background-color', colorDiferente.toString('#rrggbb'));

    // Mostrar dificultad


    select('#titulo').html ("<h1>Nivel:" + nivel + "</h1>");

}


    // verificar caja-aplicar sonido-cambiar dificultad
function verificarCaja(indice) {
    userStartAudio();

    if (indice === indiceCorrecto) {
        reproducirSonido(sonidoCorrecto);
        if (nivel < nivelMaximo) nivel += 1;
        if (dificultad > minDificultad) dificultad -= 2;
    }

    else {
        reproducirSonido(sonidoIncorrecto);
        if (nivel > 1) nivel = 1;
        if (dificultad < maxDificultad) dificultad = 46;
        sonidoVictoriaYaSono = false;
    }
    
    if (nivel === nivelMaximo && sonidoVictoriaYaSono === false) {
        if (sonidoVictoria) sonidoVictoria.play();
        sonidoVictoriaYaSono = true;
    }

    if (nivel < nivelMaximo) {
        select('#Juego-Completado').html ("<h1>Aún queda, ¡Sigue!</h1>");
    }
        if (nivel == 1) {
        select('#Juego-Completado').html ("<h1>Lástima :(</h1>");
    }
    if (nivel === nivelMaximo) {
        select('#Juego-Completado').html ("<h1>¡Felicidades! A seguir jugando :D</h1>");
    }

    nuevaRonda();
}


    // reproducir sonido
function reproducirSonido(sonido){
    if (!sonido) return;
    if (sonido.isPlaying()) sonido.stop();
    sonido.play();
}