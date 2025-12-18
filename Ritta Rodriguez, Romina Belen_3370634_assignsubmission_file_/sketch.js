let pantalla = "inicio";
let botonInicio;
let palabraIncompleta;
let input;
let botonVerificar;
let mensaje;
let nivel = 0;

let esperando = false;
let tiempoInicio = 0;
let tiempoAcierto = 0;
let mostrandoAcierto = false;

let imagenActual;

let container;
let espacioImagen;

let memesAcierto = [
    { img: "img/memeA1.jpeg", sonido: "sonido/A1.mp3" },
    { img: "img/memeA2.jpg", sonido: "sonido/A2.mp3" },
    { img: "img/memeA3.png", sonido: "sonido/A3.mp3" },
    { img: "img/memeA4.jpeg", sonido: "sonido/A4.mp3" },
    { img: "img/memeA5.png", sonido: "sonido/A5.mp3" }

];

let memesError = [
    { img: "img/memeE1.jpeg", sonido: "sonido/E1.mp3" },
    { img: "img/memeE2.jpg", sonido: "sonido/E2.mp3" },
    { img: "img/memeE3.png", sonido: "sonido/E3.mp3" },
    { img: "img/memeE4.jpeg", sonido: "sonido/E4.mp3" },
    { img: "img/memeE5.jpeg", sonido: "sonido/E5.mp3" },

];



let palabras = [
    { incompleta: "DI*EÑO", correcta: "DISEÑO" },
    { incompleta: "BAU*AUS", correcta: "BAUHAUS" },
    { incompleta: "HELV*TICA", correcta: "HELVETICA" },
    { incompleta: "A**E", correcta: "ARTE" },
    { incompleta: "*LLUSTR*TO*", correcta: "ILLUSTRATOR" },
    { incompleta: "M*TR*Z", correcta: "MATRIZ" },
    { incompleta: "EST*MPA*O", correcta: "ESTAMPADO" },
    { incompleta: "F*G*A", correcta: "FIGMA" },
    { incompleta: "SE*I*RAFI*", correcta: "SERIGRAFIA" },
    { incompleta: "H*ML", correcta: "HTML" },
    { incompleta: "LE*IBI*ID*D", correcta: "LEGIBILIDAD" },
    { incompleta: "V*CTO*", correcta: "VECTOR" },
    { incompleta: "L*GIA C*ARK", correcta: "LYGIA CLARK" },
    { incompleta: "S*ENC*L", correcta: "STENCIL" },
    { incompleta: "*OCE*O", correcta: "BOCETO" },
    { incompleta: "PR*GN*NC*A", correcta: "PREGNANCIA" },
    { incompleta: "CO*TRA*TE", correcta: "CONTRASTE" },
    { incompleta: "M* *DBO*ARD", correcta: "MOODBOARD" },
    { incompleta: "BR*EF", correcta: "BRIEF" },
    { incompleta: "MA*UE*A", correcta: "MAQUETA" },
    { incompleta: "PR*TO*IP*", correcta: "PROTOTIPO" },
    { incompleta: "M*LU*AN", correcta: "MCLUHAN" },
    { incompleta: "RE*DE*IZ*R", correcta: "RENDERIZAR" },
    { incompleta: "S*ETC*", correcta: "SKETCH" },
    { incompleta: "ST*RYBO* *D", correcta: "STORYBOARD" },
    { incompleta: "AC*ESIBILI*A*", correcta: "ACCESIBILIDAD" },
    { incompleta: "M*P*O", correcta: "MAPEO" },
    { incompleta: "PL*MA", correcta: "PLUMA" },
    { incompleta: "DI*", correcta: "DIV" },
    { incompleta: "P*I", correcta: "PAI" },
    { incompleta: "G*I*O", correcta: "GLIFO" },
    { incompleta: "*NC*USI*O", correcta: "INCLUSIVO" },
    { incompleta: "AFI* *HE", correcta: "AFICHE" },
    { incompleta: "R*TUL*", correcta: "ROTULO" },
    { incompleta: "CO* *AGE", correcta: "COLLAGE" },
    { incompleta: "PR*CE*O", correcta: "PROCESO" },
    { incompleta: "I*DEX", correcta: "INDEX" },
    { incompleta: "Z*P", correcta: "ZIP" },
    { incompleta: "FUN*IO*", correcta: "FUNCIÓN" },
    { incompleta: "C*ASS", correcta: "CLASS" },
    { incompleta: "GU*ENBE*G", correcta: "GUTENBERG" },
    { incompleta: "F*NZ*NE", correcta: "FANZINE" },
    { incompleta: "*IPO*RAFI*A", correcta: "TIPOGRAFIA" },
    { incompleta: "L*CV", correcta: "LDCV" },
    { incompleta: "S*NT*XIS", correcta: "SINTAXIS" },
    { incompleta: "PR*DUC*IÓN GR*FI*A 2D", correcta: "PRODUCCION GRAFICA 2D" },
    { incompleta: "C*MUNI*ACIÓ*", correcta: "COMUNICACION" },
    { incompleta: "EST*TI*A Y DIS*ÑO", correcta: "ESTETICA Y DISEÑO" },
    { incompleta: "I*DES*GN", correcta: "INDESIGN" },
    { incompleta: "PHOT*SHOP", correcta: "PHOTOSHOP" },
    { incompleta: "AF*INI*Y", correcta: "AFFINITY" },
    { incompleta: "V*SU*L ST*DIO C*DE", correcta: "VISUAL STUDIO CODE" },
    { incompleta: "CO*MPOSI*ON", correcta: "COMPOSICION" },
    { incompleta: "JE*ARQ*IA", correcta: "JERARQUIA" },
    { incompleta: "RES*LUCI*N", correcta: "RESOLUCION" },
    { incompleta: "S*METR*A", correcta: "SIMETRIA" },


];

function preload() {

    for (let i = 0; i < memesAcierto.length; i++) {
        memesAcierto[i].imagen = loadImage(memesAcierto[i].img);
        memesAcierto[i].audio = loadSound(memesAcierto[i].sonido);
    }


    for (let i = 0; i < memesError.length; i++) {
        memesError[i].imagen = loadImage(memesError[i].img);
        memesError[i].audio = loadSound(memesError[i].sonido);
    }
}



function setup() {
    noCanvas();

    container = select('#container');

    container.addClass("inicio");

    botonInicio = createButton('<img src="img/play.png">')
        .addClass("boton-inicio")
        .parent(container);

    botonInicio.mousePressed(iniciarJuego);


}

function draw() {
    if (esperando) {
        if (millis() - tiempoInicio > 1500) {
            esperando = false;
            mensaje.html("");




            if (imagenActual) {
                imagenActual.remove();
                imagenActual = null;
            }

            let fondo = select("body");
            fondo.removeClass("pierde");
            fondo.removeClass("acierta");

            let anterior = nivel;
            do {
                nivel = int(random(palabras.length));
            } while (nivel === anterior);

            palabraIncompleta.html(palabras[nivel].incompleta);
            input.value("");
        }
    }

    if (mostrandoAcierto) {
        if (millis() - tiempoAcierto > 1500) {
            mostrandoAcierto = false;


            mensaje.html("");

            let fondo = select("body");
            fondo.removeClass("acierta");



            if (imagenActual) {
                imagenActual.remove();
                imagenActual = null;
            }

            let anterior = nivel;
            do {
                nivel = int(random(palabras.length));
            } while (nivel === anterior);

            palabraIncompleta.html(palabras[nivel].incompleta);
            input.value("");
        }
    }

}

function mostrarMemeAcierto() {
    let index = int(random(memesAcierto.length));
    let meme = memesAcierto[index];

    if (imagenActual) imagenActual.remove();

    imagenActual = createImg(meme.img);
    imagenActual.parent(espacioImagen);
    imagenActual.addClass("chay-ganaste");

    meme.audio.play();
}

function mostrarMemeError() {
    let index = int(random(memesError.length));
    let meme = memesError[index];

    if (imagenActual) imagenActual.remove();

    imagenActual = createImg(meme.img);
    imagenActual.parent(espacioImagen);
    imagenActual.addClass("imagen-perdiste");

    meme.audio.play();
}


function iniciarJuego() {

    container.removeClass("inicio");

    pantalla = "juego";
    botonInicio.hide();

    let titulo = createElement("h1", "COMPLETAME TODA ÉSTA")
        .addClass("titulo-juego")
        .parent(container);


    let bloqueCentral = createDiv()
        .addClass("bloque-central")
        .parent(container);

    palabraIncompleta = createElement("h2", palabras[nivel].incompleta)
        .addClass("palabra-incompleta")
        .parent(bloqueCentral);

    let bloque = createDiv()
        .addClass("input-boton")
        .parent(bloqueCentral);

    input = createInput().parent(bloque);
    botonVerificar = createButton('<img src="img/avanzar.png">')
        .parent(bloque)
        .mousePressed(verificarPalabra);

    mensaje = createP("").parent(bloqueCentral);

    espacioImagen = createDiv()
        .addClass("espacioimagen")
        .parent(container);



}

function verificarPalabra() {
    let texto = input.value().trim().toUpperCase();
    let fondo = select("body");

    fondo.removeClass("pierde");
    fondo.removeClass("acierta");


    if (texto === palabras[nivel].correcta) {
        let frases = [
            "¡Vamos!",
            "¡Dale!",
            "¡Excelente!",
            "¡Muy Bien!",
            "¡Perfecto!"
        ];



        fondo.addClass("acierta");
        mensaje.html(random(frases));
        mostrandoAcierto = true;
        tiempoAcierto = millis();

        mostrarMemeAcierto();




    } else {

        mensaje.html("ERROR");
        fondo.addClass("pierde");
        esperando = true;
        tiempoInicio = millis();

        mostrarMemeError();

    }

}


function keyPressed() {
    if (keyCode === ENTER) {
        verificarPalabra();
    }
}