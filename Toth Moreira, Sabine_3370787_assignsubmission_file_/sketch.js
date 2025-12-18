const nombrePagina = window.location.pathname.split('/').pop()?.toLowerCase() || '';
const mood = obtenerMoodDesdeRuta(nombrePagina);

// GITHUB URL 
const configuracionesPorMood = {
    chill: {
        urlBaseAudio: 'https://raw.githubusercontent.com/sabitoth/pai/main/chill', // Carpeta base de audios
        urlBaseImagen: 'https://raw.githubusercontent.com/sabitoth/pai/main/chill', // Carpeta base de img
        patronAudio: '%LETRA%.mp3', // Patron para generar el nombre del archivo de audio
        patronImagen: '%LETRA%.jpg', // Patron para generar el nombre del archivo de img
    },
    party: {
        urlBaseAudio: 'https://raw.githubusercontent.com/sabitoth/pai/main/party',
        urlBaseImagen: 'https://raw.githubusercontent.com/sabitoth/pai/main/party',
        patronAudio: '%LETRA%.mp3',
        patronImagen: '%LETRA%.jpg',
    },
    sad: {
        urlBaseAudio: 'https://raw.githubusercontent.com/sabitoth/pai/main/sad',
        urlBaseImagen: 'https://raw.githubusercontent.com/sabitoth/pai/main/sad',
        patronAudio: '%LETRA%.mp3',
        patronImagen: '%LETRA%.jpg',
    },
};

// Selecciona la configuración actual según el mood
const configuracionActual = configuracionesPorMood[mood] || {};
const urlBaseAudio = configuracionActual.urlBaseAudio || null;
const patronAudio = configuracionActual.patronAudio || '%LETRA%.mp3';
const urlBaseImagen = configuracionActual.urlBaseImagen || urlBaseAudio;
const patronImagen = configuracionActual.patronImagen || '%LETRA%.jpg';

let elementoBody = null; // El <body> del sitio (para cambiarle el fondo)
let indicadorTeclado = null; // Gif que muestra instrucciones
let indicadorEspacio = null; // Gif que muestra instrucciones
let sonidoActual = null;  // El sonido que está sonando
let urlFondoActual = ''; // La img de fondo
let letraActual = ''; // La última letra que se apreto

// Cambia la imagen del indicador de tecla si ya hay una cancion sonando o hay que tocar una tecla
function mostrarIndicador(tecla) {
    if (tecla === ' ') {
        indicadorTeclado.hide();
        setTimeout(() => {
            indicadorEspacio.show();
        }, 2000); // Retraso de 10 segundos antes de mostrar el indicador de espacio
    } else {
        indicadorEspacio.hide();
        indicadorTeclado.show();
    }
}

// Cambia la img de fondo
function establecerFondoImagen(url) {
    urlFondoActual = url;
    if (elementoBody) {
        elementoBody.style('background-image', `url("${urlFondoActual}")`); 
        elementoBody.style('background-size', 'contain'); // La imagen se ajusta al tamaño de la pantalla
        elementoBody.style('background-position', 'center'); // Centra la img
        elementoBody.style('background-repeat', 'no-repeat'); // No se repite
    }
}

// Saca la img de fondo
function limpiarFondo() {
    urlFondoActual = '';
    if (elementoBody) {
        elementoBody.style('background-image', '');
    }
}

// Crea la dirección URL de una canción según la letra 
function construirUrlCancion(letra) {
    if (!urlBaseAudio) {
        return null;
    }
    const letraMayuscula = letra.toUpperCase(); // Mayúscula
    const nombreArchivo = patronAudio.split('%LETRA%').join(letraMayuscula); // Reemplaza %LETRA% por la letra
    const nombreCodificado = encodeURIComponent(nombreArchivo); // Asegura que el nombre funcione en la URL
    return `${urlBaseAudio}/${nombreCodificado}`; // Une la carpeta base con el nombre del archivo
}

// Hace lo mismo que la función anterior pero para la img de fondo
function construirUrlImagen(letra) {
    if (!urlBaseImagen) {
        return null;
    }
    const letraMayuscula = letra.toUpperCase();
    const nombreArchivo = patronImagen.split('%LETRA%').join(letraMayuscula);
    const nombreCodificado = encodeURIComponent(nombreArchivo);
    return `${urlBaseImagen}/${nombreCodificado}`;
}

// Sonido
function iniciarReproduccionSonido(sonido) {
    if (sonidoActual && sonidoActual !== sonido) {
        sonidoActual.stop();
    } // Si ya hay un sonido y es distinto al nuevo lo para
    sonidoActual = sonido;
    sonidoActual.onended(() => {
        if (sonidoActual === sonido) {
            sonidoActual = null;
            letraActual = '';
            limpiarFondo();
            mostrarIndicador();
        } // Cuando termina la cancion limpia todo
    });
    sonidoActual.play(); // Reproduce el sonido
    mostrarIndicador(' ');
}

// Si no se encuentra la img ajusta el indicador
function manejarFalloImagen() {
    if (sonidoActual && sonidoActual.isPlaying()) {
        mostrarIndicador(' ');
    } else {
        mostrarIndicador();
    }
}

// Intenta cargar la imagen de fondo
function cargarImagenDeFondo(url, letra) {
    loadImage(
        url,
        () => {
            if (letraActual === letra) {
                establecerFondoImagen(url);
            } // Si carga bien
        },
        () => {
            if (letraActual === letra) {
                limpiarFondo();
                manejarFalloImagen();
            }  // Si no funciona
        }
    );
}

// Esta función se encarga de todo el proceso cuando se presiona una letra
function solicitarSonidoParaLetra(letra) {
    letraActual = letra;

    const urlCancion = construirUrlCancion(letra); // Crea las URLs del sonido 
    const urlImagen = construirUrlImagen(letra); // Crea las URLs las img

    limpiarFondo(); // Saca el fondo anterior

    if (urlImagen) {
        cargarImagenDeFondo(urlImagen, letra);
    }  // Carga la nueva img

    if (!urlCancion) {
        mostrarIndicador();
        return;
    }  // Si no existe la cancion vuelve al gif del teclado

    if (getAudioContext().state !== 'running') {
        userStartAudio();
    }

    // Carga y reproduce el sonido
    loadSound(
        urlCancion,
        (sonidoCargado) => {
            if (letraActual === letra) {
                iniciarReproduccionSonido(sonidoCargado);
            }
        },
        () => {
            if (letraActual === letra) {
                mostrarIndicador();
            }
        }
    );
}

// Para la cancion y limpia todo
function detenerReproduccionActual() {
    if (sonidoActual && sonidoActual.isPlaying()) {
        sonidoActual.stop();
    }
    sonidoActual = null;
    letraActual = '';
    limpiarFondo();
    mostrarIndicador();
}

function setup() {
    soundFormats('mp3'); // MP3
    elementoBody = select('body'); // Guarda el body del sitio
    indicadorTeclado = select('#indicador-teclado');
    indicadorEspacio = select('#indicador-espacio');
    indicadorEspacio.hide();
    mostrarIndicador();
}

// Se ejecuta cuando se escribe una letra
function keyTyped() {
    if (!mood) {
        return;
    } // Si no hay mood no hace nada

    const teclaPresionada = key?.toLowerCase() || '';

    if (!/^[a-z]$/.test(teclaPresionada)) {
        return;
    } 

    // Llama a la función para reproducir la cancion que es
    solicitarSonidoParaLetra(teclaPresionada);
}

// Si la tecla es ESPACIO detiene la canción
function keyPressed(event) {
    const esEspacio = key === ' ' || keyCode === 32;
    if (esEspacio) {
        detenerReproduccionActual();
    }
}

// detecta el mood según el nombre del archivo
function obtenerMoodDesdeRuta(nombreArchivo) {
    if (nombreArchivo.includes('chill')) {
        return 'chill';
    }
    if (nombreArchivo.includes('party')) {
        return 'party';
    }
    if (nombreArchivo.includes('sad')) {
        return 'sad';
    }
}
