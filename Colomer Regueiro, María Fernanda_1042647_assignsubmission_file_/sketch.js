// Aquí podemos ver todas las variables globales que necesitamos para el juego, estas variables controlan el estado y comportamiento del juego
let nivel = 1;
let tiempoRestante = 60;
let tiempoInicial = 60;
let resueltos = 0;
let juegoActivo = true;
let ultimoTiempoActualizado = 0;

// Aquí podemos ver las variables para manejar los colores de los círculos
let colorBase = null;
let colorImpostor = null; // Aquí podemos guardar el color del círculo impostor
let circulosData = [];
let impostorIndex = -1; // Aquí podemos guardar el índice del círculo impostor

// Aquí podemos ver el historial de colores para que no se repitan los mismos colores seguidos
let historialColores = [];
let maxHistorial = 10; // Aquí podemos ver que solo se guardan los últimos 10 colores usados

// Aquí podemos ver las variables para los sonidos del juego
let sonidoError = null;
let sonidoDisponible = false;
let sonidoNext = null;
let sonidoNextDisponible = false;
let oscFallback = null;
let sonidoReloj = null;
let sonidoRelojDisponible = false;
let relojSubida = false; // Aquí podemos controlar la intensidad del reloj al final

// Aquí podemos ver las variables para acceder a los elementos HTML desde JavaScript
let contenedorCirculos = null;
let elementosTiempo = null; // Aquí podemos guardar el elemento para el tiempo restante
let elementoNivel = null;
let elementoResueltos = null;
let elementoMensajeFinal = null; // Aquí podemos ver la pantalla que aparece al terminar el juego
let botonReiniciar = null;

function preload() {
    // Aquí podemos cargar todos los archivos que necesitamos antes de que empiece el juego (sonidos)
    
    // Aquí podemos decirle a p5.js que vamos a cargar archivos en formato mp3 o wav
    soundFormats('mp3', 'wav');
    
    // Aquí podemos intentar cargar el sonido que queremos reproducir cuando el jugador se equivoque
    try {
        sonidoError = loadSound('sonidos/error.mp3', () => {
            // Aquí podemos marcar que el sonido está disponible si se carga correctamente
            sonidoDisponible = true;
        }, (err) => {
            // Aquí podemos mostrar un aviso y usar un sonido alternativo si no se puede cargar
            console.warn('No se pudo cargar sonidos/error.mp3, se usará fallback:', err);
            sonidoDisponible = false;
        });
    } catch (e) {
        // Aquí podemos guardar cualquier error al intentar cargar
        console.warn('loadSound lanzó excepción para error.mp3, se usará fallback', e);
        sonidoDisponible = false;
    }

    // Aquí podemos intentar cargar el sonido que se reproduce cuando pasamos de nivel
    try {
        sonidoNext = loadSound('sonidos/next_level.mp3', () => {
            // Aquí podemos actualizar la variable si se carga bien
            sonidoNextDisponible = true;
        }, (err) => {
            // Aquí podemos registrarlo y usar un sonido de respaldo si falla
            console.warn('No se pudo cargar sonidos/next_level.mp3, se usará fallback:', err);
            sonidoNextDisponible = false;
        });
    } catch (e) {
        // Aquí podemos capturar cualquier error inesperado
        console.warn('loadSound lanzó excepción para next_level.mp3, se usará fallback', e);
        sonidoNextDisponible = false;
    }

    // Aquí podemos cargar el sonido del reloj que va sonando mientras jugamos
    try {
        sonidoReloj = loadSound('sonidos/reloj.mp3', () => {
            // Aquí podemos marcar que el sonido del reloj está listo para usarse
            sonidoRelojDisponible = true;
        }, (err) => {
            // Aquí podemos avisar si no se carga, pero el juego seguirá funcionando sin ese sonido
            console.warn('No se pudo cargar sonidos/reloj.mp3, no habrá sonido de reloj:', err);
            sonidoRelojDisponible = false;
        });
    } catch (e) {
        // Aquí podemos registrar si hay un problema al cargar
        console.warn('loadSound lanzó excepción para reloj.mp3, no habrá sonido de reloj', e);
        sonidoRelojDisponible = false;
    }
}

function setup() {
    // Aquí podemos ver que se ejecuta una sola vez al inicio del programa, donde configuramos todo lo que necesitamos antes de que empiece el juego
    
    // Aquí podemos utilizar elementos HTML directamente
    select('body').style('margin', '0'); // Aquí podemos quitar los márgenes del body
    
    // Aquí podemos configurar p5.js para usar el modo de color HSB que nos facilita crear variaciones de colores
    colorMode(HSB, 360, 100, 100);
    
    // Aquí podemos obtener referencias a todos los elementos HTML que vamos a necesitar
    contenedorCirculos = select('#area_circulos'); // Aquí podemos ver donde aparecen los círculos
    elementosTiempo = select('#tiempo_restante'); // Aquí podemos ver donde se muestra el tiempo
    elementoNivel = select('#nivel_actual'); // Aquí podemos ver donde se muestra el nivel
    elementoResueltos = select('#resueltos'); // Aquí podemos ver donde se muestra cuántos niveles resolvimos
    elementoMensajeFinal = select('#mensaje_final'); // Aquí podemos ver la pantalla de fin de juego
    botonReiniciar = select('#boton_reiniciar'); // Aquí podemos ver el botón para reiniciar
    
    // Aquí podemos configurar el evento del botón: cuando hagan clic, llamamos a reiniciarPartida()
    botonReiniciar.mousePressed(reiniciarPartida);
    
    // Aquí podemos guardar el tiempo actual para poder actualizar el contador cada segundo
    ultimoTiempoActualizado = millis();
    
    // Aquí podemos crear un oscilador como plan alternativo para generar sonidos básicos si no pudimos cargar ninguno de los archivos de sonido
    if (!sonidoDisponible && !sonidoNextDisponible) {
        oscFallback = new p5.Oscillator('sine'); // Aquí podemos crear un oscilador de onda sinusoidal
        oscFallback.freq(440); // Aquí podemos configurarlo a 440 Hz
        oscFallback.amp(0); // Aquí podemos iniciarlo con volumen silenciado
        oscFallback.start(); // Aquí podemos arrancarlo para que esté listo cuando lo necesitemos
    }
    
    // Aquí podemos generar la primera pantalla de círculos para empezar a jugar
    generarPantalla();

    // Aquí podemos iniciar el sonido del reloj si está disponible
    if (sonidoRelojDisponible && sonidoReloj) {
        try {
            // Aquí podemos verificar si el sonido ya está reproduciéndose
            if (!(sonidoReloj.isPlaying && sonidoReloj.isPlaying())) {
                // Aquí podemos usar loop() para que el sonido se repita continuamente
                if (sonidoReloj.loop) {
                    sonidoReloj.loop();
                } else {
                    sonidoReloj.play();
                }
            }
            // Aquí podemos configurar la velocidad de reproducción normal
            if (sonidoReloj.rate) sonidoReloj.rate(1);
            if (sonidoReloj.setVolume) sonidoReloj.setVolume(0.25);
            relojSubida = false; // Aquí podemos ver que todavía no activamos la intensidad del reloj
        } catch (e) {
            console.warn('No se pudo iniciar sonidoReloj al empezar', e);
        }
    }
}

function draw() {
    // Aquí podemos ver que la función draw() se ejecuta 60 veces por segundo (60 FPS)
    // Aquí podemos actualizar el tiempo y verificar el estado del juego
    
    // Aquí podemos salir de la función sin hacer nada si el juego no está activo
    if (!juegoActivo) {
        return;
    }
    
    // Aquí podemos actualizar el tiempo cada segundo (cada 1000 milisegundos)
    let tiempoActual = millis(); // Aquí podemos obtener el tiempo actual en milisegundos
    if (tiempoActual - ultimoTiempoActualizado >= 1000) {
        tiempoRestante--; // Aquí podemos restarle un segundo al tiempo restante
        elementosTiempo.html(tiempoRestante + 's'); // Aquí podemos actualizar el HTML con el nuevo tiempo
        ultimoTiempoActualizado = tiempoActual; // Aquí podemos guardar cuándo hicimos esta actualización
        
        // Aquí podemos verificar si se acabó el tiempo
        if (tiempoRestante <= 0) {
            terminarPartida(); // Aquí podemos terminar el juego si llegamos a 0
        }
        
        // Aquí podemos aumentar la intensidad del reloj cuando quedan solo 10 segundos
        if (tiempoRestante <= 10 && !relojSubida) {
            relojSubida = true; // Aquí podemos marcar que ya activamos la intensidad
            if (sonidoRelojDisponible && sonidoReloj) {
                try {
                    // Aquí podemos acelerar la velocidad del sonido del reloj
                    if (sonidoReloj.rate) sonidoReloj.rate(1.6);
                    // Aquí podemos subir el volumen para que se note más la urgencia
                    if (sonidoReloj.setVolume) sonidoReloj.setVolume(0.5);
                    // Aquí podemos reiniciarlo si por alguna razón se detuvo
                    if (sonidoReloj.isPlaying && !sonidoReloj.isPlaying()) {
                        sonidoReloj.play();
                    }
                } catch (e) {
                    // Aquí podemos usar el oscilador alternativo si hay un error con el sonido
                    console.warn('No se pudo aumentar intensidad de reloj, fallback', e);
                    if (oscFallback) {
                        oscFallback.freq(900); // Aquí podemos subir la frecuencia a 900 Hz
                        oscFallback.amp(0.6, 0.05); // Aquí podemos subir el volumen gradualmente
                    }
                }
            } else {
                // Aquí podemos usar el oscilador si el sonido del reloj no está disponible
                if (oscFallback) {
                    oscFallback.freq(900);
                    oscFallback.amp(0.6, 0.05);
                }
            }
        }
    }
}

function generarPantalla() {
    // Aquí podemos ver la función que genera una nueva pantalla de círculos para el nivel actual
    
    // Aquí podemos evitar generar pantalla si el juego no está activo
    if (!juegoActivo) return;
    
    // Aquí podemos limpiar primero los círculos de la pantalla anterior, solo eliminamos las filas de círculos, no el mensaje final
    try {
        let nodoCont = contenedorCirculos.elt; // Aquí podemos obtener el elemento del DOM
        let filasPrevias = nodoCont.querySelectorAll('.fila_circulos'); // Aquí podemos buscar todas las filas anteriores
        filasPrevias.forEach(f => f.remove()); // Aquí podemos eliminar cada fila
    } catch (e) {
        // Aquí podemos limpiar solo las filas manualmente si hay algún error
        console.warn('Error limpiando filas:', e);
    }
    
    // Aquí podemos calcular cuántas filas y columnas necesitamos según el nivel
    // La secuencia es: (2,2), (2,3), (3,3), (3,4), (4,4), (4,5)...
    // Aquí podemos empezar con 2 filas y 2 columnas para el nivel 1
    let filas = 2;
    let columnas = 2;
    
    // Aquí podemos alternar entre aumentar columnas y filas por cada nivel que avanzamos
    for (let i = 1; i < nivel; i++) {
        if (i % 2 === 1) {
            // Aquí podemos aumentar las columnas si i es impar
            columnas++;
        } else {
            // Aquí podemos aumentar las filas si i es par
            filas++;
        }
    }
    
    // Aquí podemos limitar el máximo de filas a 6 y columnas a 7 para mantener el juego controlado
    filas = constrain(filas, 1, 6);
    columnas = constrain(columnas, 1, 7);

    let cantidadTotal = filas * columnas; // Aquí podemos calcular cuántos círculos necesitamos en total // Calculo cuántos círculos necesito en total

    // Aquí podemos calcular el tamaño que deben tener los círculos para que quepan bien
    // Aquí podemos obtener las dimensiones del contenedor donde van los círculos
    let contRect = null;
    try {
        let nodo = select('#area_circulos').elt;
        contRect = nodo.getBoundingClientRect(); // Aquí podemos obtener el ancho y alto disponible
    } catch (e) {
        // Aquí podemos usar valores por defecto si falla
        contRect = { width: windowWidth * 0.9, height: 360 };
    }

    let paddingHorizontal = 25; // Aquí podemos dejar espacio en los bordes (igual al CSS)
    let availableWidth = contRect.width - paddingHorizontal * 2; // Aquí podemos calcular el ancho útil
    let availableHeight = contRect.height - paddingHorizontal * 2; // Aquí podemos calcular el alto útil

    // Aquí podemos calcular el espacio (gap) entre círculos de forma dinámica
    let gap = constrain( Math.max(6, Math.floor(availableWidth / 60) ), 6, 40);

    // Aquí podemos calcular el tamaño máximo por el ancho y por el alto disponible
    let tamanoMaxPorAncho = (availableWidth - (columnas - 1) * gap) / columnas;
    let tamanoMaxPorAlto = (availableHeight - (filas - 1) * gap) / filas;
    // Aquí podemos usar el menor de los dos para asegurar que quepan todos los círculos
    let tamanoCirculo = floor(constrain(min(tamanoMaxPorAncho, tamanoMaxPorAlto), 18, 80));
    
    // Aquí podemos generar el color base para la mayoría de los círculos
    // Aquí podemos usar el sistema HSB para trabajar más fácil con colores
    let h, s, b; // Aquí podemos ver las variables para matiz, saturación y brillo
    let intentos = 0;
    
    // Aquí podemos intentar generar un color que no sea muy parecido a los últimos que usamos
    do {
        h = random(0, 360); // Matiz: cualquier color del arcoiris (0 a 360 grados)
        s = random(60, 100); // Saturación: colores vivos (60 a 100%)
        b = random(60, 100); // Aquí podemos definir el brillo: colores ni muy oscuros ni muy claros
        intentos++;
        
        // Aquí podemos verificar que este color sea diferente a los que usamos recientemente
        var ok = true;
        for (let pc of historialColores) {
            let dh = abs(h - pc.h); // Aquí podemos calcular la diferencia de matiz
            dh = min(dh, 360 - dh); // Aquí podemos considerar que el círculo de colores es circular
            if (dh < 25) { // Aquí podemos verificar si es muy parecido (menos de 25 grados de diferencia)
                ok = false; // Aquí podemos rechazarlo porque necesitamos uno más diferente
                break;
            }
        }
        if (ok) break; // Aquí podemos salir del bucle si encontramos un color suficientemente diferente
    } while (intentos < 50); // Aquí podemos intentar hasta 50 veces
    
    colorBase = color(h, s, b); // Aquí podemos guardar el color base que vamos a usar
    
    // Aquí podemos agregar este color al historial para no repetirlo en las próximas pantallas
    historialColores.push({ h: h, s: s, b: b });
    if (historialColores.length > maxHistorial) historialColores.shift(); // Aquí podemos eliminar el más antiguo si ya tenemos muchos // Elimino el más antiguo si ya tengo muchos

    // Aquí podemos generar el color del círculo impostor, que tiene que ser parecido al color base pero lo suficientemente diferente para distinguirlo
    
    // Aquí podemos darle un pequeño desplazamiento en el matiz (entre 4 y 8 grados)
    let hImpostor = (h + random(4, 8)) % 360;
    
    // Aquí podemos aumentar la saturación para que destaque un poco más (entre 10% y 25% más)
    let sImpostor = constrain(s * random(1.10, 1.25), 0, 100);
    
    // Aquí podemos hacer el impostor más brillante para que sea más visible (entre 12% y 120% más brillo)
    let bImpostor = constrain(b * random(1.12, 2.20), 0, 100);
    
    colorImpostor = color(hImpostor, sImpostor, bImpostor); // Aquí podemos crear el color impostor
    
    // Aquí podemos elegir al azar cuál de todos los círculos será el impostor
    impostorIndex = floor(random(cantidadTotal));
    
    // Aquí podemos preparar un array con la información de cada círculo
    circulosData = [];
    for (let i = 0; i < cantidadTotal; i++) {
        circulosData.push({
            indice: i, // Aquí podemos guardar el número de este círculo
            esImpostor: (i === impostorIndex) // Aquí podemos indicar si es el impostor o no
        });
    }
    
    // Aquí podemos crear los círculos visualmente, organizados en filas
    for (let fila = 0; fila < filas; fila++) {
        // Aquí podemos crear un div para cada fila de círculos
        let divFila = createElement('div');
        divFila.class('fila_circulos'); // Aquí podemos asignarle la clase CSS
        divFila.parent(contenedorCirculos); // Aquí podemos colocarlo dentro del contenedor principal

        // Aquí podemos crear cada círculo de esta fila
        for (let col = 0; col < columnas; col++) {
            let indiceCirculo = fila * columnas + col; // Aquí podemos calcular el índice único de este círculo
            if (indiceCirculo >= cantidadTotal) break;

            let esImpostor = (indiceCirculo === impostorIndex); // Aquí podemos verificar si este es el impostor

            // Aquí podemos crear un div para este círculo
            let divCirculo = createElement('div');
            divCirculo.class('circulo'); // Aquí podemos asignarle la clase CSS
            divCirculo.id('circulo_' + indiceCirculo); // Aquí podemos darle un ID único

            // Aquí podemos aplicar el tamaño que calculamos anteriormente
            let tamanoAjustado = tamanoCirculo;
            let gapAjustado = gap;
            
            divCirculo.style('width', tamanoAjustado + 'px');
            divCirculo.style('height', tamanoAjustado + 'px');
            divCirculo.style('--gap-dinamico', gapAjustado + 'px'); // Aquí podemos usar una variable CSS personalizada // Variable CSS personalizada

            // Aquí podemos asignar el color a este círculo con una pequeña variación aleatoria, para que no todos sean exactamente iguales
            let c;
            if (esImpostor) {
                // Aquí podemos usar el color impostor con una pequeña variación si es el impostor
                let hj = (hImpostor + random(-1.2, 1.2) + 360) % 360; // Aquí podemos aplicar el matiz con variación mínima
                let sj = constrain(sImpostor + random(-1.5, 1.5), 0, 100); // Aquí podemos aplicar la saturación con variación
                let bj = constrain(bImpostor + random(-1.5, 1.5), 0, 100); // Aquí podemos aplicar el brillo con variación
                c = color(hj, sj, bj);
            } else {
                // Aquí podemos usar el color base con variación si es un círculo normal
                let hc = (h + random(-3, 3) + 360) % 360;
                let sc = constrain(s + random(-3, 3), 0, 100);
                let bc = constrain(b + random(-3, 3), 0, 100);
                c = color(hc, sc, bc);
            }
            
            // Aquí podemos convertir el color de HSB a RGB para usarlo en CSS
            let rgbColor = "rgb(" + c._getRed() + "," + c._getGreen() + "," + c._getBlue() + ")";
            divCirculo.style('background-color', rgbColor);

            // Aquí podemos configurar qué pasa cuando el jugador hace clic en este círculo
            divCirculo.mousePressed(() => {
                return onClickCirculo(indiceCirculo);
            });

            divCirculo.parent(divFila); // Aquí podemos agregar el círculo a su fila
        }
    }
    
    // Aquí podemos actualizar el número de nivel en la interfaz
    elementoNivel.html(nivel);
}

function onClickCirculo(indice) {
    // Aquí podemos ver la función que se ejecuta cuando el jugador hace clic en un círculo
    
    // Aquí podemos evitar hacer nada si el juego ya terminó
    if (!juegoActivo) return false;
    
    // Aquí podemos obtener el elemento HTML del círculo que se hizo clic
    let circulo = select('#circulo_' + indice);
    
    // Aquí podemos verificar si el círculo clickeado es el impostor
    if (indice === impostorIndex) {
        // Aquí podemos ver que el jugador encontró el círculo correcto
        circulo.addClass('anim_exito'); // Aquí podemos agregar una animación de éxito
        
        // Aquí podemos intentar reproducir el sonido de victoria/siguiente nivel
        if (sonidoNextDisponible && sonidoNext) {
            try {
                // Aquí podemos detenerlo primero si el sonido ya estaba sonando
                if (sonidoNext.isPlaying && sonidoNext.isPlaying()) {
                    sonidoNext.stop();
                }
                // Aquí podemos darle una velocidad ligeramente aleatoria para variedad
                if (sonidoNext.rate) {
                    let velocidad = random(0.95, 1.15);
                    sonidoNext.rate(velocidad);
                }
                sonidoNext.play(); // Aquí podemos reproducir el sonido
            } catch (e) {
                // Aquí podemos usar el oscilador como respaldo si falla el sonido
                console.warn('Error al reproducir next_level, usando fallback', e);
                if (oscFallback) {
                    // Aquí podemos crear una tonalidad ascendente corta que suena a victoria
                    oscFallback.freq(800);
                    oscFallback.amp(0.35, 0.01);
                    setTimeout(() => oscFallback.freq(1100), 120);
                    setTimeout(() => oscFallback.amp(0, 0.2), 300);
                }
            }
        } else {
            // Aquí podemos usar el oscilador de respaldo si no hay sonido cargado
            if (oscFallback) {
                oscFallback.freq(800);
                oscFallback.amp(0.35, 0.01);
                setTimeout(() => oscFallback.freq(1100), 120);
                setTimeout(() => oscFallback.amp(0, 0.2), 300);
            }
        }
        
        // Aquí podemos esperar un poco (600 ms) para que se vea la animación, y luego pasamos al siguiente nivel
        setTimeout(() => {
            // Aquí podemos verificar que el juego siga activo antes de continuar
            if (!juegoActivo) return;
            
            resueltos++; // Aquí podemos incrementar el contador de pantallas resueltas
            elementoResueltos.html(resueltos); // Aquí podemos actualizar el HTML
            nivel++; // Aquí podemos subir de nivel
            generarPantalla(); // Aquí podemos generar una nueva pantalla con más círculos
        }, 600);
    } else {
        // Aquí podemos ver que el jugador hizo clic en un círculo equivocado
        circulo.addClass('anim_error'); // Aquí podemos aplicar una animación de error (sacudida)
        
        // Aquí podemos intentar reproducir el sonido de error
        if (sonidoDisponible && sonidoError) {
            try {
                // Aquí podemos detenerlo primero si ya estaba sonando
                if (sonidoError.isPlaying && sonidoError.isPlaying()) {
                    sonidoError.stop();
                }
                // Aquí podemos darle una velocidad ligeramente aleatoria
                if (sonidoError.rate) {
                    let velocidad = random(0.9, 1.25);
                    sonidoError.rate(velocidad);
                }
                sonidoError.play(); // Aquí podemos reproducir el sonido de error
            } catch (e) {
                // Aquí podemos usar el oscilador de respaldo si falla
                console.warn('Error al reproducir sonidoError, usando fallback', e);
                if (oscFallback) {
                    // Aquí podemos crear un sonido áspero aleatorio que indica error
                    oscFallback.freq(random(350, 700));
                    oscFallback.amp(0.45, 0.02);
                    setTimeout(() => oscFallback.amp(0, 0.15), 150);
                }
            }
        } else {
            // Aquí podemos usar el oscilador si no hay sonido de error cargado
            if (oscFallback) {
                oscFallback.freq(random(350, 700));
                oscFallback.amp(0.45, 0.02);
                setTimeout(() => oscFallback.amp(0, 0.15), 150);
            }
        }

        // Aquí podemos quitar la animación después de un tiempo para que el jugador pueda intentar de nuevo
        setTimeout(() => {
            // Aquí podemos quitar la animación solo si el círculo aún existe
            if (circulo && circulo.elt) {
                circulo.removeClass('anim_error');
            }
        }, 400);
    }
    
    return false; // Aquí podemos evitar comportamientos predeterminados del evento
}

function terminarPartida() {
    // Aquí podemos ver la función que se ejecuta cuando se acaba el tiempo
    console.log('terminarPartida() invoked - mostrando pantalla final y deteniendo audio');
    
    juegoActivo = false; // Aquí podemos marcar que el juego ya no está activo
    
    // Aquí podemos poner el tiempo en 0 en la interfaz
    if (elementosTiempo) elementosTiempo.html(0);

    // Aquí podemos mostrar el panel final con los resultados
    if (!elementoMensajeFinal || elementoMensajeFinal.elt == null) {
        elementoMensajeFinal = select('#mensaje_final'); // Aquí podemos buscar el elemento por si no lo teníamos
    }
    if (elementoMensajeFinal) {
        elementoMensajeFinal.removeClass('oculto'); // Aquí podemos quitar la clase que lo oculta
        
        // Aquí podemos forzar algunos estilos para asegurar que se vea correctamente
        try {
            elementoMensajeFinal.style('display', 'flex');
            elementoMensajeFinal.elt.style.zIndex = 2000; // Aquí podemos colocarlo por encima de todo
            elementoMensajeFinal.elt.style.pointerEvents = 'auto'; // Aquí podemos permitir que se pueda hacer clic
        } catch (e) {
            // Aquí podemos ver que si hay error, no es crítico
        }
    }
    
    // Aquí podemos mostrar cuántas pantallas resolvió el jugador
    select('#puntuacion_final').html(resueltos);

    // Aquí podemos detener el sonido del reloj que estaba sonando
    if (sonidoReloj && typeof sonidoReloj.isPlaying === 'function') {
        try {
            if (sonidoReloj.isPlaying() && typeof sonidoReloj.stop === 'function') {
                sonidoReloj.stop(); // Aquí podemos detenerlo
            }
        } catch (e) {
            console.warn('No se pudo detener sonidoReloj', e);
        }
    }
    
    // Aquí podemos silenciarlo también si estamos usando el oscilador de respaldo
    if (oscFallback) {
        try {
            oscFallback.amp(0, 0.1); // Aquí podemos bajar el volumen gradualmente
            
            // Aquí podemos detenerlo opcionalmente para liberar recursos del sistema
            if (typeof oscFallback.stop === 'function') {
                // Aquí podemos esperar un poco para que termine el fade-out antes de detenerlo
                setTimeout(() => {
                    try { oscFallback.stop(); } catch (e) { }
                }, 120);
            }
        } catch (e) {
            console.warn('No se pudo silenciar oscFallback', e);
        }
    }
}

function reiniciarPartida() {
    // Aquí podemos ver la función para reiniciar el juego desde el principio
    
    // Aquí podemos resetear todas las variables a sus valores iniciales
    nivel = 1;
    tiempoRestante = 60;
    tiempoInicial = 60;
    resueltos = 0;
    ultimoTiempoActualizado = millis();
    
    // Aquí podemos actualizar la interfaz con los valores iniciales
    elementosTiempo.html(tiempoRestante + 's');
    elementoNivel.html(nivel);
    elementoResueltos.html(resueltos);
    
    // Aquí podemos ocultar el mensaje final de juego terminado
    elementoMensajeFinal.addClass('oculto');
    try {
        elementoMensajeFinal.style('display', 'none');
    } catch (e) {}
    
    // Aquí podemos marcar que el juego está activo ANTES de generar la pantalla
    juegoActivo = true;
    
    // Aquí podemos generar una nueva pantalla para empezar a jugar
    generarPantalla();

    // Aquí podemos reiniciar el sonido del reloj desde el principio
    relojSubida = false; // Aquí podemos resetear la intensidad del reloj
    if (sonidoRelojDisponible && sonidoReloj) {
        try {
            // Aquí podemos detenerlo si estaba sonando
            if (sonidoReloj.isPlaying && sonidoReloj.isPlaying()) {
                sonidoReloj.stop();
            }
            // Aquí podemos iniciarlo de nuevo en modo loop
            if (sonidoReloj.loop) {
                sonidoReloj.loop();
            } else {
                sonidoReloj.play();
            }
            // Aquí podemos configurar la velocidad normal
            if (sonidoReloj.rate) sonidoReloj.rate(1);
            // Aquí podemos poner el volumen bajo al inicio
            if (sonidoReloj.setVolume) sonidoReloj.setVolume(0.25);
        } catch (e) {
            console.warn('No se pudo reiniciar sonidoReloj', e);
        }
    }
}

function keyPressed() {
    // Aquí podemos ver la función que se ejecuta cuando el jugador presiona una tecla
    
    // Aquí podemos reiniciar el juego si presiona la tecla R (mayúscula o minúscula)
    if (key === 'r' || key === 'R') {
        reiniciarPartida();
        return false; // Aquí podemos evitar el comportamiento predeterminado de la tecla
    }
    
    // Aquí podemos reiniciar el juego si presionamos la barra espaciadora y el juego terminó
    if (key === ' ' && !juegoActivo) {
        reiniciarPartida();
        return false;
    }
    
    return false;
}

function windowResized() {
    // Aquí podemos ver la función para cuando el jugador cambia el tamaño de la ventana
    
    // Aquí podemos regenerar la pantalla para recalcular los tamaños de los círculos según el nuevo espacio disponible si el juego está activo
    if (juegoActivo) {
        generarPantalla();
    }
}



































