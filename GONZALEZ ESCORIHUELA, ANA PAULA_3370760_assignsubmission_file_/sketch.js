const MAXIMOS_OBJETOS = 6;
const MAXIMA_VELOCIDAD = 3;

const CANTIDAD_OBJETOS_BUENOS = 5;
const CANTIDAD_OBJETOS_MALOS = 4;

const TAMANO_OBJETOS = 60;

let elementos = [];
let barra;
let puntosAcumulados;
let fondoBlur;
let bienvenida;

let puntos = 0;
let started = false;


function setup() {
    barra = select('#barra');       
    esconder(barra);

    play = select('#play');           
    play.mousePressed(empezarJuego);   // escucha el click del mouse en p5

    fondoBlur = select("#fondoBlur");  
    mostrar(fondoBlur)

    puntosAcumulados = select("#puntosAcumulados") 
    esconder(puntosAcumulados);
    
    puntaje = select('#puntaje');     
    bienvenida = select("#bienvenida");
}

function esconder(objeto) {
    objeto.addClass('esconder');       // agrega una clase CSS a un elemento html
}

function mostrar(objeto) {
    objeto.removeClass('esconder');     // elimina una clase CSS a un elemento html
}

function empezarJuego() {
    esconder(fondoBlur);
    esconder(bienvenida);
    esconder(puntaje);

    mostrar(barra);
    mostrar(puntosAcumulados);
    
    puntos = 0;

    for (let i = 0; i < MAXIMOS_OBJETOS; i++) {
        if (elementos[i]) {
            elementos[i].remove();      // elimina el elemento del html
            elementos[i] = undefined;
        }
    }
    started = true;
}

// mouseMoved() se llama cada vez que se mueve el mouse
function mouseMoved() {
    barra.position(mouseX, barra.position().y); 
    // position(): mueve el elemento html en el eje x e y
    // valor en tiempo real de la posición X del mouse
}

function terminarJuego() {
    started = false;
    esconder(puntosAcumulados);

    mostrar(fondoBlur);
    mostrar(puntaje)
    puntaje.html("¡Lograste " + puntos + " puntos!"); // html(): cambia el contenido del elemento
}

function draw() {
    if (!started) return;

    puntosAcumulados.html("Puntos: " + puntos);

    for (let i = 0; i < MAXIMOS_OBJETOS; i++) {
        const objeto = elementos[i];
        if (!objeto) { 

            if (random(0, 1) < 0.5) { // random(): genera números aleatorios
                const indiceRandomDelObjeto = Math.round(random(1, CANTIDAD_OBJETOS_BUENOS));
                elementos[i] = createImg("img/buenos/" + indiceRandomDelObjeto + ".png");
                // createImg(): crea un elemento fde tipo <img>  en el html
                elementos[i].tipo = "bueno";
            } else {
                const indiceRandomDelObjeto = Math.round(random(1, CANTIDAD_OBJETOS_MALOS));
                elementos[i] = createImg("img/malos/" + indiceRandomDelObjeto + ".png"); 
                elementos[i].tipo = "malo";
            }

            elementos[i].size(TAMANO_OBJETOS, TAMANO_OBJETOS);  
            // size(): cambia el tamaño del elemento html creado

            const posicionAleatoriaEjeX = random(0, windowWidth - 30);
            // windowWidth: devuelve el ancho de la ventana del navegador

            elementos[i].position(posicionAleatoriaEjeX, random(-1200, 0));
        } else {

            const objetoPosicion = elementos[i].position();

            const velocidad = random(1, MAXIMA_VELOCIDAD);

            elementos[i].position(objetoPosicion.x, objetoPosicion.y + velocidad);

            if (objetoPosicion.y > windowHeight) { // windowHeight: alto de la ventana
                if (elementos[i].tipo == "malo") terminarJuego();

                elementos[i].remove();
                elementos[i] = undefined;
            }
        }

    }

    elementos.forEach((el, i) => {
        if (!el) return;

        const ex = el.position().x; 
        const ey = el.position().y; 

        const ew = TAMANO_OBJETOS;
        const eh = TAMANO_OBJETOS;

        const bx = barra.position().x; 
        const by = barra.position().y;

        const bw = 100;
        const bh = 20;

        if (bx < ex + ew && bx + bw > ex && by < ey + eh && by + bh > ey) {

            if (el.tipo === "malo") puntos++;
            else if (el.tipo === "bueno") terminarJuego();

            el.remove();
            elementos[i] = undefined;
        }
        
    });

}
