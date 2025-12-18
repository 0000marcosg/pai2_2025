let sonidos = {};
let contador = 0;

let tiempo = 0;
let timer = null;

const TOTAL_ANIMALES = 10;

function setup() {
    soundFormats('mp3');

    contador = 0;
    actualizarContador();
    
    /*--Archivos de sonido PRADERA--*/
    
    sonidos = {
        animal1: loadSound('sonidos/hormiga.mp3'),
        animal2: loadSound('sonidos/arana.mp3'),
        animal3: loadSound('sonidos/mosquito.mp3'),
        animal4: loadSound('sonidos/abeja.mp3'),
        animal5: loadSound('sonidos/mosca.mp3'),
        animal6: loadSound('sonidos/rana2.mp3'),
        animal7: loadSound('sonidos/rana.mp3'),
        animal8: loadSound('sonidos/buho.mp3'),
        animal9: loadSound('sonidos/carpincho.mp3'),
        animal10: loadSound('sonidos/grillo.mp3'),

    /*--Archivos de sonido CALLEJON--*/

    animal1: loadSound('sonidos/hormiga.mp3'),
        animal11: loadSound('sonidos/gato1.mp3'),
        animal12: loadSound('sonidos/gato2.mp3'),
        animal13: loadSound('sonidos/gato3.mp3'),
        animal14: loadSound('sonidos/gato4.mp3'),
        animal15: loadSound('sonidos/gato5.mp3'),
        animal16: loadSound('sonidos/rata1.mp3'),
        animal17: loadSound('sonidos/rata2.mp3'),
        animal18: loadSound('sonidos/rata3.mp3'),
        animal19: loadSound('sonidos/rata4.mp3'),
        animal20: loadSound('sonidos/perro.mp3'),

    };

    /*-- Evento para todos los animales--*/
    let animales = document.querySelectorAll('.animal');
    animales.forEach(animal => {
        animal.addEventListener('click', () => playSonido(animal));
        animal.dataset.clicked = 'false';
    });

    moverAnimales();
    tiempo = 0;
    document.getElementById("crono").innerText = "Tiempo: 0 s";


}

/*--Inicio cronometro--*/

function iniciarCronometro() {
    clearInterval(timer);

    tiempo = 0;
    document.getElementById("crono").innerText = "Tiempo: 0 s";

    timer = setInterval(() => {
        tiempo++;
        document.getElementById("crono").innerText = "Tiempo: " + tiempo + " s";
    }, 1000);
}

/*--Contador que se reinicia al tocar el boton de volver a buscar--*/

function actualizarContador() {
    const el = document.getElementById("contador");
    if (el) el.innerText = "Animales encontrados: " + contador + "/" + TOTAL_ANIMALES;
}

/*--Funcion sonido de los animales--*/

function playSonido(animal) {
    if (animal.dataset.clicked === "true") return;

    animal.dataset.clicked = "true";
    animal.style.opacity = "1";

    contador++;
    document.getElementById("contador").innerText =
    "Animales encontrados: " + contador + "/" + TOTAL_ANIMALES;

    if (contador === TOTAL_ANIMALES) {
        clearInterval(timer);
    }

    let sonido = sonidos[animal.id];
    if (sonido && sonido.isLoaded()) {
        if (sonido.isPlaying()) sonido.stop();
        sonido.play(0, 1, 0.05, 0, 2.5);
    }

    /*--El animal desaparece despues de 1.5 segundos y se desactiva--*/

    setTimeout(() => {
        animal.style.opacity = "0";
        animal.style.pointerEvents = "none";
    }, 1500);
}

/*--Reinicia la posicion de los animales--*/

function moverAnimales() {

    contador = 0;
    actualizarContador();

    iniciarCronometro(); 

    const animales = document.querySelectorAll('.animal');
    animales.forEach(animal => {
        const top = Math.random() * 80;
        const left = Math.random() * 80;
        animal.style.position = "absolute";
        animal.style.top = top + '%';
        animal.style.left = left + '%';
        animal.style.pointerEvents = "auto";
        animal.dataset.clicked = "false";
        animal.style.opacity = "0";
    });


/*--Pausa cualquier sonido activo al seleccionar otro animal--*/

    for (let key in sonidos) {
      if (sonidos[key].isPlaying()) sonidos[key].stop();
    }
}
