let circulo;
let tamañoInicial = 1900; 
let tamañoCirculo = tamañoInicial;

let reduciendo = false;
let pausa = false;

let reduccionVelocidad = 20;
let pausaDuracion = 200

let colorCirculo;
let colorFondo;

let subtitulo;
let contador = 0;
let record = 0;
let contadorActual;
let intervaloTiempo;

pantallaInicial

let sonido;




 
/*----------------------------------------------------------------------*/
function setup() {
    noCanvas()
    /*sonido de https://freesound.org/*/
    sonido= loadSound('sonidos/burbuja1.wav')

    /*llamar al circulo*/
    circulo = select("#circulo");

    /*Colores iniciales*/
    colorCirculo = colorRandom();
    colorFondo = colorRandom()
    actualizarColores();

    /*tamaño inicial circulo*/
    circulo.style("width", tamañoCirculo + "px");
    circulo.style("height", tamañoCirculo + "px");

    /*click al circulo*/
    circulo.mousePressed(() => {
        if (!reduciendo) {
            iniciarReduccion();
        } else {
            moverYCambiar();
        }
    });
  
    /*mostrar en pantalla el record y el contador*/
    subtitulo = createElement('h3', 'Récord:')
    .parent('container')
    .addClass('estiloRecord')
    .addClass('poppins-regular')
    .style('margin', '3px 0px')
    .style('margin-top', '20px')
    .style('margin-right', '30px')
    .style('margin-top', '30px');

    contadorActual = createElement('h3', 'Tiempo:')
    .parent('container').addClass('estiloRecord')
    .addClass('poppins-regular')
    .style('margin', '3px 0')
    .style('margin-top', '2px')
    .style('margin-right', '30px');

    /*ocultar pantalla inicial*/
    let pantallaInicial = select("#pantallaInicial");
    pantallaInicial.mousePressed(() => {
    pantallaInicial.addClass('oculto');

    });

}

/*----------------------------------------------------------------------*/
function draw() {
/*mientras estas jugando*/
    if (reduciendo) {
        if (!pausa) {
        tamañoCirculo -= reduccionVelocidad;
            circulo.style("width", tamañoCirculo + "px");
            circulo.style("height", tamañoCirculo + "px");

            /*volver a empezar*/ 
            if (tamañoCirculo <= 0) {
                {sonido.play();}
                reduciendo = false;
                colorCirculo = colorFondo;
                colorFondo = colorRandom();
                actualizarColores();

                tamañoCirculo = tamañoInicial;
                circulo.style("width", tamañoCirculo + "px");
                circulo.style("height", tamañoCirculo + "px");
                circulo.style("top", "50%");
                circulo.style("left", "50%");
                circulo.style("transform", "translate(-50%, -50%)");;


/*como usar intervalo https://www.w3schools.com/jsref/met_win_setinterval.asp*/

            clearInterval(intervaloTiempo);

        /* nuevo record*/
        if (contador > record) {
        record=contador;
        subtitulo.html('Récord: ' + record);
        }
        contador = 0;
        contadorActual.html('Tiempo: 0');
        }
    
    
        }
    }
}

/*----------------------------------------------------------------------*/
/*contador de tiempo*/
function contarTiempo() {
    if (reduciendo) {
        contador = contador + 1;
        contadorActual.html('Tiempo: ' + contador);
    }
}

/*----------------------------------------------------------------------*/
function iniciarReduccion() {
    reduciendo = true;
    contador = 0;
    contadorActual.html('Tiempo: 0'); 

/*hacer que el tiempo se pueda ver */
if (intervaloTiempo) clearInterval(intervaloTiempo);
    intervaloTiempo = setInterval(contarTiempo, 100);
}

/*----------------------------------------------------------------------*/
function moverYCambiar() {
    /*cambiar posicion del circulo*/
    let nuevaX = random(0, windowWidth - tamañoCirculo);
    let nuevaY = random(0, windowHeight - tamañoCirculo);
    circulo.position(nuevaX, nuevaY);
    circulo.style("transform", "none");

    /* Pausa de reducción*/
    pausa = true;
    setTimeout(() => pausa = false, pausaDuracion);
}

/*----------------------------------------------------------------------*/
/*color del fondo es el nuevo clolor del circulo*/
function actualizarColores() {
    circulo.style("background-color", colorCirculo);
    select('body').style("background-color", colorFondo);
}
/*color random*/
function colorRandom() {
    let r = floor(random(256));
    let g = floor(random(256));
    let b = floor(random(256));
    return "rgb(" + r + "," + g + "," + b + ")";
}

