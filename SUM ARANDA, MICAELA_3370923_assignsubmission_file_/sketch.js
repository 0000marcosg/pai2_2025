let biti1;

let biti2, biti3;
let biti4, biti5, biti6, biti7;

let animando = false;
let contadorAnim = 0;

let nivel1, nivel2, nivel3;

let encontradosNivel2 = 0;
let encontradosNivel3 = 0;

let nivelActual = 1;
let cargandoNivel = false;

let sonidoWin;
let sonidoBurbuja;

function setup() {
    sonidoWin = loadSound('sonido/roblox win sound effect.mp3');
    sonidoBurbuja = loadSound('sonido/ruiditoburbuja.mp3');

    // NIVEL 1 variable
    biti1 = select("#biti1");

    // NIVEL 2 variables
    biti2 = select("#biti2");
    biti3 = select("#biti3");

    // NIVEL 3 variables
    biti4 = select("#biti4");
    biti5 = select("#biti5");
    biti6 = select("#biti6");
    biti7 = select("#biti7");

    // NIVELES
    nivel1 = select("#nivel-1");
    nivel2 = select("#nivel-2");
    nivel3 = select("#nivel-3");

    // NIVEL 1
    biti1.mousePressed(function() {
        sonidoPop(sonidoBurbuja);
        biti1.addClass("saltito");
        animando = true;
        contadorAnim = 0;

        // Guardamos la función que pasa al nivel 2
        cargandoNivel = function() {
            pasarANivel2();
        };
    });

    // NIVEL 2
    biti2.mousePressed(function() {
        sonidoPop(sonidoBurbuja);
        biti2.addClass("saltito");
        animando = true;
        contadorAnim = 0;

        // Guardamos función que se ejecutará al terminar la animación
        cargandoNivel = function() {
            biti2.addClass("oculto");      // ahora sí ocultarlo
            encontradosNivel2++;
            if (encontradosNivel2 == 2) {  // si es el último, pasar de nivel
                pasarANivel3();
            }
        };
    });

    biti3.mousePressed(function() {
        sonidoPop(sonidoBurbuja);
        biti3.addClass("saltito");
        animando = true;
        contadorAnim = 0;

        cargandoNivel = function() {
            biti3.addClass("oculto");
            encontradosNivel2++;
            if (encontradosNivel2 == 2) {
                pasarANivel3();
            }
        };
    });

    // NIVEL 3
    biti4.mousePressed(function() {
        sonidoPop(sonidoBurbuja);
        biti4.addClass("saltito");
        animando = true;
        contadorAnim = 0;

        cargandoNivel = function() {
            biti4.addClass("oculto");
            encontradosNivel3++;
            if (encontradosNivel3 == 4) {
                mostrarMensajeFinal();
            }
        };
    });

    biti5.mousePressed(function() {
        sonidoPop(sonidoBurbuja);
        biti5.addClass("saltito");
        animando = true;
        contadorAnim = 0;

        cargandoNivel = function() {
            biti5.addClass("oculto");
            encontradosNivel3++;
            if (encontradosNivel3 == 4) {
                mostrarMensajeFinal();
            }
        };
    });

    biti6.mousePressed(function() {
        sonidoPop(sonidoBurbuja);
        biti6.addClass("saltito");
        animando = true;
        contadorAnim = 0;

        cargandoNivel = function() {
            biti6.addClass("oculto");
            encontradosNivel3++;
            if (encontradosNivel3 == 4) {
                mostrarMensajeFinal();
            }
        };
    });

    biti7.mousePressed(function() {
        sonidoPop(sonidoBurbuja);
        biti7.addClass("saltito");
        animando = true;
        contadorAnim = 0;

        cargandoNivel = function() {
            biti7.addClass("oculto");
            encontradosNivel3++;
            if (encontradosNivel3 == 4) {
                mostrarMensajeFinal();
            }
        };
    });
}

function draw() {
    // animación de salto
    if (animando) {
        contadorAnim++;
        if (contadorAnim > 45) {
            // quitar clase "saltito" de todos los bitis
            biti1.removeClass("saltito");
            biti2.removeClass("saltito");
            biti3.removeClass("saltito");
            biti4.removeClass("saltito");
            biti5.removeClass("saltito");
            biti6.removeClass("saltito");
            biti7.removeClass("saltito");

            animando = false;

            // Ejecutar función pendiente si existe
            if (cargandoNivel) {
                cargandoNivel(); // pasa al nivel
                cargandoNivel = false; // reset para que se pueda repetir
            }
        }
    }

    // posiciones en % respecto al contenedor de la imagen
    if (nivelActual == 1) {
        biti1.style("left", "60%");
        biti1.style("top",  "50%");
    }

    if (nivelActual == 2) {
        biti2.style("left", "25%");
        biti2.style("top",  "30%");

        biti3.style("left", "87%");
        biti3.style("top",  "80%");
    }

    if (nivelActual == 3) {
        biti4.style("left", "40%");
        biti4.style("top",  "30%");

        biti5.style("left", "20%");
        biti5.style("top",  "15%");

        biti6.style("left", "67%");
        biti6.style("top",  "5%");

        biti7.style("left", "70%");
        biti7.style("top",  "80%");
    }
}

function pasarANivel2() {
    sonidoWin.play();
    nivelActual = 2;

    // ocultar nivel 1
    nivel1.removeClass("activo");
    nivel1.addClass("oculto");

    // mostrar nivel 2
    nivel2.removeClass("oculto");
    nivel2.addClass("activo");

    // cambiar texto
    select("#nivelinfo").html("Nivel: 2");

    // cambiar fondo
    select("#fondo").attribute("src", "imagenes/nivel2.jpg");
}

function pasarANivel3() {
    sonidoWin.play();                         
    nivelActual = 3;

     // ocultar nivel 2
    nivel2.addClass("oculto");

    // mostrar nivel 2
    nivel3.removeClass("oculto");
    nivel3.addClass("activo");

    // cambiar texto
    select("#nivelinfo").html("Nivel: 3");

    // cambiar fondo
    select("#fondo").attribute("src", "imagenes/nivel3.jpg");
}

function mostrarMensajeFinal() {
    // mostrar popup inmediatamente
    select("#popup-final").removeClass("oculto");
    select("#nivelinfo").html("¡Completado!");

    // reproducir sonido de victoria
    if (sonidoWin.isPlaying()) {
        sonidoWin.stop();
    }
    sonidoWin.play();
}

function sonidoPop(sonidoBurbuja) {
    if (sonidoBurbuja.isPlaying()) {
        sonidoBurbuja.stop();  // Detener si ya estaba sonando
    }
    sonidoBurbuja.play();      // Reproducir
}