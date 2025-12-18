let contenedor;
let nubeUno;
let nubeDos;
let nubeTres;
let nubeCuatro;
let xgotaUno;
let ygotaUno;
let gotaUno;
let gotaDos;
let gotaTres;
let velocidad; 
let vaso;
let imagenesVaso = [
    "img/vaso0.png",
    "img/vaso1.png",
    "img/vaso2.png",
    "img/vaso3.png",
    "img/vaso4.png"
];
let nivelVaso = 0;

let nubefondoUno;
let nubefondoDos;
let nubefondoTres;
let nubefondoCuatro;


function setup() {
    noCanvas();

    contenedor = select('#flex-container');

    // Nubes que llueven

    nubeUno = select('#nubeUno');
    nubeDos = select ('#nubeDos')
    nubeTres = select ('#nubeTres')
    nubeCuatro = select ('#nubeCuatro')

    nubeUno.addClass('movimientoNubeUno');
    nubeUno.mousePressed(LlueveUno);

    nubeDos.addClass('movimientoNubeDos')
    nubeDos.mousePressed(LlueveDos);

    nubeTres.addClass('movimientoNubeTres')
    nubeTres.mousePressed(LlueveTres);

    nubeCuatro.addClass('movimientoNubeCuatro')
    nubeCuatro.mousePressed(LlueveCuatro)

    // Vaso

    vaso = select('#vaso');
    vx = vaso.position().x;
    vy = vaso.position().y;

    // Nubes del fondo(no llueven)

    nubefondoUno = select('#nubefondoUno')
    nubefondoDos = select('#nubefondoDos')
    nubefondoTres = select('#nubefondoTres')
    nubefondoCuatro = select('#nubefondoCuatro')

    nubefondoUno.addClass('fondoUno')
    nubefondoDos.addClass('fondoDos')
    nubefondoTres.addClass('fondoTres')
    nubefondoCuatro.addClass('fondoCuatro')

    
}

function LlueveUno(e) {

    let x = e.clientX;
    let y = e.clientY;

    let gota = createElement('div');
    gota.addClass('gotaUnoEstilo');
    gota.parent(contenedor);

    gota.position(x, y);

    velocidad = 6;

    let chequear = setInterval(() => {

        y += velocidad;
        gota.position(x, y);

        let vx = vaso.position().x;
        let vy = vaso.position().y;

        if (dist(x, y, vx + 30, vy + 20) < 40) {
            clearInterval(chequear);
            gota.remove();
            llenarVaso();
        }

        if (y > windowHeight) {
            clearInterval(chequear);
            gota.remove();
        }

    }, 20);
}


function LlueveDos(e) {
    let x = e.clientX;
    let y = e.clientY;

    let gota = createElement('div');
    gota.addClass('gotaDosEstilo');
    gota.parent(contenedor);
    gota.position(x, y);

    velocidad = 6;

    let chequear = setInterval(() => {
        y += velocidad;
        gota.position(x, y);

        let vx = vaso.position().x;
        let vy = vaso.position().y;

        if (dist(x, y, vx + 30, vy + 20) < 40) {
            clearInterval(chequear);
            gota.remove();
            llenarVaso();
        }

        if (y > windowHeight) {
            clearInterval(chequear);
            gota.remove();
        }

    }, 20);
}


function LlueveTres(e) {
    let x = e.clientX;
    let y = e.clientY;

    let gota = createElement('div');
    gota.addClass('gotaTresEstilo');
    gota.parent(contenedor);
    gota.position(x, y);

    velocidad = 6;

    let chequear = setInterval(() => {
        y += velocidad;
        gota.position(x, y);

        let vx = vaso.position().x;
        let vy = vaso.position().y;

        if (dist(x, y, vx + 30, vy + 20) < 40) {
            clearInterval(chequear);
            gota.remove();
            llenarVaso();
        }

        if (y > windowHeight) {
            clearInterval(chequear);
            gota.remove();
        }

    }, 20);
}

function LlueveCuatro(e) {
    let x = e.clientX;
    let y = e.clientY;

    let gota = createElement('div');
    gota.addClass('gotaDosEstilo');
    gota.parent(contenedor);
    gota.position(x, y);

    velocidad = 6;

    let chequear = setInterval(() => {
        y += velocidad;
        gota.position(x, y);

        let vx = vaso.position().x;
        let vy = vaso.position().y;

        if (dist(x, y, vx + 30, vy + 20) < 40) {
            clearInterval(chequear);
            gota.remove();
            llenarVaso();
        }

        if (y > windowHeight) {
            clearInterval(chequear);
            gota.remove();
        }

    }, 20);
}

function llenarVaso() {
    nivelVaso++;

    if (nivelVaso > 4) {
        nivelVaso = 0;  
    }

    vaso.style("background-image", `url(${imagenesVaso[nivelVaso]})`);
}




function draw() {  

}