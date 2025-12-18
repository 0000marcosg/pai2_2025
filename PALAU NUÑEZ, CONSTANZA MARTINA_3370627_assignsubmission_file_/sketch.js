// variables ventanas password
let ancho_ventana_pass;
let alto_ventana_pass;

// Función para calcular tamaños responsive
function calcularTamañosResponsivos() {
    // Para ventanas password
    ancho_ventana_pass = Math.min(300, windowWidth * 0.9);
    alto_ventana_pass = 200;
    
    // Para captcha
    ancho_ventana_captchas = Math.min(400, windowWidth * 0.85);
    alto_ventana_captchas = Math.min(400, windowHeight * 0.8);
    
    // Para fly
    flyWidth = Math.min(60, windowWidth * 0.1);
    
    // Para error404
    error404Width = Math.min(800, windowWidth * 0.9);
}

let textosVentanasPassword = [
    { id: 1, texto: "Pista 1: La contraseña no debe contener letras" },
    { id: 2, texto: "Pista 2: Son tres números" },
    { id: 3, texto: "Pista 3: Aparece cuando algo no anda" },
    { id: 4, texto: "Pista 4: Su presencia anuncia un error" },
    { id: 5, texto: "Pista 5: Símbolo del fracaso en la red" },
    { id: 6, texto: "Pista 6: Imposible de olvidar para quien navega." },
    { id: 7, texto: "Pista 7: Tres números odiados por todos" },
];

let contador_ventana_password = 0;
let ventanaActual;
let existePopup = false; // para saber si lo tengo que crear o no o bloquear el campo password
let inputpassword; //para detectar el campo contraseña con un tab
let finpistaspassword = false;
let finpasswordcorrecta = false;
let fincaptcha1 = false;
let inputrobot;
let inputacceder, textoLink;
let ancho_ventana_captchas;
let alto_ventana_captchas;


// ** variables del primer captcha de colores **************
let coloresCaptcha = [];
let idcolor;
let tamCuadrado;
function calcularTamCuadrado() {
    tamCuadrado = Math.min(100, windowWidth * 0.15);
}

let margenx;
function calcularMargenx() {
    margenx = (ancho_ventana_captchas - 2 * tamCuadrado) / 3
}

// posiciones de los cuadrados para el primer captcha, captcha color.
let c1_posx, c1_posy, c2_posx, c2_posy, c3_posx, c3_posy, c4_posx, c4_posy;

function calcularPosicionesCuadrados() {
    c1_posx = margenx;
    c1_posy = 80;
    c2_posx = c1_posx + tamCuadrado + margenx;
    c2_posy = 80;
    c3_posx = margenx;
    c3_posy = c1_posy + tamCuadrado + 80;
    c4_posx = c1_posx + tamCuadrado + margenx;
    c4_posy = c1_posy + tamCuadrado + 80;
}
// ********************************************************


// ** variables del contraseña correcta o incorrecta **************
let passwordOk = "404"  //ahre esta seguridad :D
let sonidoCorrecto, sonidoCasiCorrecto, sonidoIncorrecto;

/** variables de la mosca */
let ventanaMosca,ventanaKill;
let flyImg, killflyImg;
let flyX;        // Posición X de la mosca
let flyY;        // Posición Y de la mosca
let flySpeedX;   // Velocidad en el eje X
let flySpeedY;   // Velocidad en el eje Y
let flyWidth;    // ancho de la mosca (responsive)
let flyHeight;   // alto de la mosca

let finciclomosca = false; //  para saber si la mosca está viva
let iskillflyImgActive = false; //  para saber si el killflyImg se dibuja

//variables de video
let ventanavideo;
let video1;
let finvideo1 = true;
let videorandom = [
    { ruta: 'videos/disparos.mp4' },
    { ruta: 'videos/rosalia.mp4' },
    { ruta: 'videos/poste.mp4' }
];
let idvideo = 0;
// contenedor HTML del popup de video
let videoContainer = null;
let inputTextAcceder;

//error 404
let ventanaError404, error404X,error404Y,error404SpeedX,error404SpeedY,error404Height,Error404Img;
let error404Width;        
let draw404 = false;



//https://p5js.org/reference/p5/loadSound/
function preload() {
    //carga sonidos
    soundFormats('mp3', 'ogg');
    sonidoCorrecto = loadSound('sounds/sfx-victory1.mp3');
    sonidoCasiCorrecto = loadSound('sounds/sfx-boing5.mp3');
    sonidoIncorrecto = loadSound('sounds/sfx-defeat1.mp3');

    //carga imagenes
    killflyImg = loadImage('images/kill.png');
    flyImg = loadImage('images/fly.png');

     Error404Img = loadImage('images/error404.png');
}

function setup() {

    // tamaños responsive
    calcularTamañosResponsivos();
    calcularTamCuadrado();
    calcularMargenx();
    calcularPosicionesCuadrados();

    // inicializa cosas para password
    inputpassword = select('#contrasena');
    inputpassword.mousePressed(crearVentanaPassword);
    inputpassword.input(verificarContrasena);


    // inicializa primer captcha
    inputrobot = select('#robot');
    inputrobot.changed(crearVentanaCaptcha1);
    inputrobot.attribute('disabled', true);
    coloresCaptcha = [
        { nombre: "ROJO", color: color(255, 0, 0) },
        { nombre: "AZUL", color: color(0, 0, 255) },
        { nombre: "VERDE", color: color(0, 200, 0) },
        { nombre: "AMARILLO", color: color(255, 255, 0) }
    ];
    coloresCaptcha = shuffle(coloresCaptcha); //los ordena diferente siempre
    console.log(coloresCaptcha);
    idcolor = floor(random(0, coloresCaptcha.length)); //elije un ganador random
    console.log(idcolor);
    console.log(coloresCaptcha[idcolor].nombre)


    //inicializa el link de acceder
    inputacceder = select('#acceder');
    inputacceder.attribute('disabled', true);
    textoLink = select('#texto-link');
    inputacceder.mousePressed(crearVentanaVideo);


    //inicializa la vetana mosca
    crearkillflyImg();
    crearMosca();

    inputTextAcceder = select('#link-simulado');
    inputTextAcceder.mousePressed(crearVentana404);

}

// agrego esto porque no me funciona el responsive, no se si estan bien en el css.
//https://p5js.org/reference/p5/windowResized/
function windowResized() {
    // Recalcular tamaños responsive
    calcularTamañosResponsivos();
    calcularTamCuadrado();
    calcularMargenx();
    calcularPosicionesCuadrados();
    
    if (ventanaActual) {
        centrarVentana(ventanaActual);
    }
    
    // Redimensiona canvas de p5 
    if (ventanaMosca) {
        ventanaMosca.size(windowWidth, windowHeight);
    }
    if (ventanaKill) {
        ventanaKill.size(windowWidth, windowHeight);
    }
    if (ventanaError404) {
        ventanaError404.size(windowWidth, windowHeight);
    }
}

function centrarVentana(canvasElement) {
    let ancho = ancho_ventana_captchas;
    let alto = alto_ventana_captchas;
    let xPos = (windowWidth - ancho) / 2;
    let yPos = (windowHeight - alto) / 2;

    canvasElement.position(xPos, yPos);
}


function draw() {

    //lo dibuja todo el tiempo si es que estan en el cilco mosca
    if (!finciclomosca) {
        clear();
        background(0, 0, 0, 127);
        let offsetX = 10;
        let offsetY = 10;
        image(killflyImg, mouseX - offsetX, mouseY - offsetY);

        image(flyImg, flyX, flyY, flyWidth, flyHeight);

        // actualiza la posición de la mosca
        flyX += flySpeedX;
        flyY += flySpeedY;

        // rebote acostado
        if (flyX + flyWidth >= width || flyX <= 0) {
            flySpeedX *= -1;
        }

        // rebote vertical
        if (flyY + flyHeight >= height || flyY <= 0) {
            flySpeedY *= -1;
        }
    }
    if (video1) {
        if (ventanavideo) {
            if (ventanavideo.elt && ventanavideo.elt.tagName === 'CANVAS') {
                ventanavideo.drawingContext.drawImage(video1.elt, 0, 0, ventanavideo.width, ventanavideo.height);
                dibujarVentanaVideo();
            }
        }
    }

    if (draw404) {
        clear();
        image(Error404Img, error404X, error404Y, error404Width, error404Height);

        error404X += 5;
        

        // rebote acostado
        if (error404X - error404Width >= width ) {
            draw404 = false;
            // refresca la página
            location.reload();
        }

    }


}


// cuando el mouse entra en el cava muestra el matamosca, sino no
function mouseEntered() {
    iskillflyImgActive = true;
}

// función para cuando el ratón sale del canvas
function mouseExited() {
    iskillflyImgActive = false;
}
/*
   ****** LAS PASSWORDS ****************************
 */

function crearVentanaPassword() {

    if (!finpistaspassword) {
        inputpassword.attribute('disabled', true);

        ventanaActual = createCanvas(ancho_ventana_pass, alto_ventana_pass);
        ventanaActual.id('ventana-popup'); // le pongo un id para ponerle el estilo en el css
        // Posición aleatoria
        let xPos = random(0, windowWidth - ancho_ventana_pass - 150);
        let yPos = random(150, windowHeight - alto_ventana_pass - 150);

        ventanaActual.position(xPos, yPos);
        textAlign(CENTER, CENTER);

        dibujarVentanaPassword();
    }
}

function dibujarVentanaPassword() {
    fill(50);
    textSize(18);

    let textowindowpassword = textosVentanasPassword[contador_ventana_password].texto;
    text(textowindowpassword, 10, 10, width - 20, height - 20);

    // Botón de Cierre ('X')
    let tamBoton = 20;
    let bx = ancho_ventana_pass - tamBoton;
    let by = 0;

    // Dibujar el cuadrado del botón
    fill(255, 0, 0); // Rojo
    rect(bx, by, tamBoton, tamBoton);

    // Dibujar la 'X'
    fill(255); // Blanco
    textSize(16);
    text('X', bx + tamBoton / 2, by + tamBoton / 2 + 2);


}


/**********************************************************************************************/

/*
   ****** EL CAPTCHA 1 "4 COLORES" ****************************
 */

function crearVentanaCaptcha1() {
    console.log("crearVentanaCaptcha1");

    if (!fincaptcha1) { //lo crea solo si ya no pasó el captcha, aparece una sola vez
        coloresCaptcha = shuffle(coloresCaptcha); //los ordena diferente siempre
        console.log(coloresCaptcha);
        idcolor = floor(random(0, coloresCaptcha.length)); //elije un ganador random
        console.log(idcolor);
        console.log(coloresCaptcha[idcolor].nombre)
        ventanaActual = createCanvas(ancho_ventana_captchas, alto_ventana_captchas);
        ventanaActual.id('ventana-popup');
        // Posición aleatoria
        let xPos = (windowWidth - ancho_ventana_captchas) / 2;
        let yPos = (windowHeight - alto_ventana_captchas) / 2;
        ventanaActual.position(xPos, yPos);
        dibujarVentanaCaptcha1();
    }
}

function dibujarVentanaCaptcha1() {
    textAlign(CENTER, TOP);
    fill(50);
    textSize(18);

    let textowindowpassword = "Si realmente no eres un robot, selecciona el color " + coloresCaptcha[idcolor].nombre + "!!!";
    text(textowindowpassword, 10, 10, width - 20, height - 20);

    // Dibujar cuadrados

    fill(coloresCaptcha[0].color);
    noStroke();
    rect(c1_posx, c1_posy, tamCuadrado, tamCuadrado);

    //cuadrado 2
    fill(coloresCaptcha[1].color);
    noStroke();
    rect(c2_posx, c2_posy, tamCuadrado, tamCuadrado);

    //cuadrado 3
    fill(coloresCaptcha[2].color);
    noStroke();
    rect(c3_posx, c3_posy, tamCuadrado, tamCuadrado);


    //cuadrado 4
    fill(coloresCaptcha[3].color);
    noStroke();
    rect(c4_posx, c4_posy, tamCuadrado, tamCuadrado);
}


/**********************************************************************************************/

/*
   ****** VIDEOS RANDOM ****************************
 */

function crearVentanaVideo() {
    if (videoContainer) {
        videoContainer.style('z-index', '10001');
        return;
    }

    // Limpia cualquier video anterior
    if (video1) {
        video1.stop(); video1.remove();
        video1 = null;
    }
    if (ventanavideo) {
        ventanavideo.remove();
        ventanavideo = null;
    }

    // contenedor HTML (div) que actuará como ventana emergente
    videoContainer = createDiv();
    videoContainer.id('video-popup');
    videoContainer.style('position', 'fixed');
    videoContainer.style('left', '50%');
    videoContainer.style('top', '50%');
    videoContainer.style('transform', 'translate(-50%, -50%)');
    videoContainer.style('z-index', '10000');
    videoContainer.style('background', 'rgba(255, 255, 255, 0)');
    videoContainer.style('padding', '8px');
    videoContainer.style('border-radius', '8px');
    videoContainer.style('box-shadow', '0 10px 30px rgba(236, 227, 227, 0.5)');
    videoContainer.style('display', 'flex');
    videoContainer.style('flex-direction', 'column');
    videoContainer.style('align-items', 'center');

    // Botón cerrar (X)
    let closeBtn = createButton('✕');
    closeBtn.parent(videoContainer);
    closeBtn.style('align-self', 'flex-end');
    closeBtn.style('background', 'transparent');
    closeBtn.style('color', '#434040ff');
    closeBtn.style('border', 'none');
    closeBtn.style('font-size', '18px');
    closeBtn.style('cursor', 'pointer');
    closeBtn.style('margin-bottom', '4px');
    closeBtn.style('opacity', '0.4');
    // el usuario NO puede cerrar hasta que termine el video
    closeBtn.attribute('disabled', '');
    closeBtn.style('opacity', '0.4');
    closeBtn.mousePressed(() => {
        // cerrar y limpiar (solo se habilita cuando el video terminó)
        if (video1) {
            video1.pause(); video1.remove();
        }
        if (ventanavideo) {
            ventanavideo.remove();
        }
        if (videoContainer) {
            videoContainer.remove();
        }

        if (ventanavideo) ventanavideo.remove();
        if (videoContainer) videoContainer.remove();

        video1 = null;
        ventanavideo = null;
        videoContainer = null;

        // mostrar el texto "Para acceder haz click..."
        let textoLink = select('#texto-link');
        if (textoLink) {
            textoLink.style('display', 'block');
        }
    });


    // creamos el elemento <video> visible dentro del popup y con controles
    idvideo = floor(random(0, videorandom.length));
    console.log(idvideo);
    video1 = createVideo([videorandom[idvideo].ruta]);
    video1.parent(videoContainer);
    video1.id('popup-video-element');
    video1.attribute('playsinline', '');

    // el usuario no debe poder avanzar ni pausar
    video1.style('width', '640px');
    video1.style('height', '360px');

    // impedir menú contextual sobre el video
    video1.elt.addEventListener('contextmenu', (e) => e.preventDefault());


    video1.elt.play().catch((e) => { console.log('play error:', e); });

    let maxTimeSeen = 0;

    video1.elt.addEventListener('timeupdate', () => {

        if (video1.elt.currentTime > maxTimeSeen) {
            maxTimeSeen = video1.elt.currentTime
        };

    });

    video1.elt.addEventListener('seeking', () => {

        if (video1.elt.currentTime > maxTimeSeen + 0.1) {
            video1.elt.currentTime = maxTimeSeen;
        }

    });

    // evitar que se pause antes de terminar
    video1.elt.addEventListener('pause', () => {

        if (!video1.elt.ended) {
            video1.elt.play().catch(() => { })
        };

    });

    // cuando termine, habilitar el botón cerrar
    video1.elt.addEventListener('ended', () => {

        closeBtn.removeAttribute('disabled');
        closeBtn.style('opacity', '1');
        // pequeño cambio visual para indicar que se puede cerrar
        closeBtn.style('color', '#ffdddd');

    });


}

function dibujarVentanaVideo() {
    // Dibujar dentro del canvas del popup (si existe)
    if (ventanavideo && video1) {
        // Dibuja fondo neutro
        ventanavideo.background(30);
        ventanavideo.image(video1, 0, 0, ventanavideo.width, ventanavideo.height);

        ventanavideo.noStroke();
        ventanavideo.fill(255, 255, 255, 120);
        ventanavideo.rect(8, ventanavideo.height - 28, 140, 20, 4);
        ventanavideo.fill(0);
        ventanavideo.textSize(12);
        if (video1 && typeof video1.time === 'function') {
            ventanavideo.text(`${nf(video1.time(), 0, 1)}s`, 14, ventanavideo.height - 14);
        }
    }
}


function mostrarEnlaceAcceder() {
    console.log("mostrar enlace (abrir popup video)");
    crearVentanaVideo();


}



/*
   ****** Sonidos por contraseñas ****************************
 */

function verificarContrasena() {

    if (sonidoCorrecto && sonidoCorrecto.isPlaying()) {
        sonidoCorrecto.stop();
    }
    if (sonidoIncorrecto && sonidoIncorrecto.isPlaying()) {
        sonidoIncorrecto.stop();
    }
    if (sonidoCasiCorrecto && sonidoCasiCorrecto.isPlaying) {
        sonidoCasiCorrecto.stop();
    }

    let contrasenaIngresada = inputpassword.value();
    console.log("password " + contrasenaIngresada);

    //comprueba si la contraseña es correcta
    if (contrasenaIngresada === passwordOk) {
        console.log("Contraseña correcta. Reproduciendo sonido de éxito.");
        sonidoCorrecto.play();
        // cambia a color verde por password correcta
        inputpassword.style('background-color', '#CCFFCC');
        inputpassword.style('border', '2px solid #00AA00');
        inputrobot.removeAttribute('disabled');
        finpasswordcorrecta = true;

    } else if (contrasenaIngresada.length > 0 && passwordOk.startsWith(contrasenaIngresada)) {
        console.log("Contraseña es casi correcta. Reproduciendo sonido de casi correcto.");
        sonidoCasiCorrecto.play();
        // cambia a color naranjita por password casi correcta
        inputpassword.style('background-color', '#f7ba99ff');
        inputpassword.style('border', '2px solid #cc7700ff');
        inputrobot.attribute('disabled', true);
        finpasswordcorrecta = false;
    } else {
        console.log("Contraseña incorrecta. Reproduciendo sonido de error.");
        sonidoIncorrecto.play();
        // cambia a color rojito por password icorrecta
        inputpassword.style('background-color', '#FFCCCC');
        inputpassword.style('border', '2px solid #CC0000');
        inputrobot.attribute('disabled', true);
        finpasswordcorrecta = false;
    }
}


/*
   ****** MOSCA y MATA MOSCAS
 */

function crearkillflyImg() {
    ventanaKill = createCanvas(windowWidth, windowHeight);
    background(0, 0, 0, 127);
    dibujarVentanaMataMosca();

}
function dibujarVentanaMataMosca() {
    background(0, 0, 0, 127);
    noCursor();
    killflyImg.resize(100, 0);
    imageMode(CENTER);
}


function crearMosca() {
    ventanaMosca = createCanvas(windowWidth, windowHeight);

    // establece el fondo como transparente
    background(0, 0, 0, 127);

    // calcula el alto de la mosca para mantener su proporción original
    flyHeight = flyImg.height * (flyWidth / flyImg.width);

    // Inicializa la posición de la mosca en algún lugar aleatorio
    flyX = random(0, width - flyWidth);
    flyY = random(0, height - flyHeight);

    // Inicializa la velocidad de la mosca en direcciones aleatorias
    flySpeedX = random(1, 6);
    flySpeedY = random(1, 6);

}



/*
   ****** EL 404
 */


function crearVentana404() {

    if (ventanaActual) {
        ventanaActual.remove();
        ventanaActual = null;
    }
    if (ventanaKill) {
        ventanaKill.remove(); 
        ventanaKill = null;   
    }
    if (ventanaMosca) {
        ventanaMosca.remove(); 
        ventanaMosca = null;   
    }

    if (videoContainer) {
        videoContainer.remove(); 
        videoContainer = null;   
    }
    if (video1) {
        video1.stop();
        video1.remove();
        video1 = null;
    }
    console.log("crearVentana404");
    draw404 = true;
    ventanaError404 = createCanvas(windowWidth, windowHeight);
    ventanaError404.position(0, 0); 
    ventanaError404.style('background', 'transparent');
    clear();

    error404Height = Error404Img.height * (error404Width / Error404Img.width);

    error404X = 0;
    error404Y = windowHeight/2;

    error404SpeedX = random(1, 6);
    error404SpeedY = random(1, 6);
    loop()
}

/*
   ****** Captura acciones del mouse, los cliks
 */

function mousePressed() {

    if (draw404) {return;};
    // mosca activa
    if (!finciclomosca) {
        if (mouseX > flyX && mouseX < flyX + flyWidth &&
            mouseY > flyY && mouseY < flyY + flyHeight) {
            console.log("match");
            finciclomosca = true; // La mosca "muere"
            cursor(ARROW);
        } else {
            console.log(" no match");
        }


        // --- dibuja el killflyImg (si está activo) ---
        if (finciclomosca) {
            ventanaKill.remove();
            ventanaMosca.remove();
        }
    }

    // Cuadros de mensaje de password
    if (!finpistaspassword) {
        console.log("cierra popup");
        let tamBoton = 20;
        let bx = ancho_ventana_pass - tamBoton;
        let by = 0;

        // chequea si le dio clik a la X de cierre
        if (mouseX > bx && mouseX < bx + tamBoton &&
            mouseY > by && mouseY < by + tamBoton) {
            ventanaActual.remove();

            if (contador_ventana_password < textosVentanasPassword.length - 1) {
                contador_ventana_password = contador_ventana_password + 1;
                crearVentanaPassword();
            } else {

                contador_ventana_password = 0;
                finpistaspassword = true;
                // noLoop();   

            }
        }
        if (finpistaspassword === true) {
            inputpassword.removeAttribute('disabled');
            //inputrobot.removeAttribute('disabled');
        }
        console.log("cierre popup return");
        return;
    }


    // CAPTCHA 1
    // chequea si le dio clik a la cuadrado correcto
    if (finpasswordcorrecta) {
        console.log("mouse captcha 1");
        if (idcolor == 0 && mouseX > c1_posx && mouseX < c1_posx + tamCuadrado &&
            mouseY > c1_posy && mouseY < c1_posy + tamCuadrado) {
            fincaptcha1 = true;
        } else if (idcolor == 1 && mouseX > c2_posx && mouseX < c2_posx + tamCuadrado &&
            mouseY > c2_posy && mouseY < c2_posy + tamCuadrado) {
            ventanaActual.remove();
            fincaptcha1 = true;
        } else if (idcolor == 2 && mouseX > c3_posx && mouseX < c3_posx + tamCuadrado &&
            mouseY > c3_posy && mouseY < c3_posy + tamCuadrado) {
            fincaptcha1 = true;
        }
        else if (idcolor == 3 && mouseX > c4_posx && mouseX < c4_posx + tamCuadrado &&
            mouseY > c4_posy && mouseY < c4_posy + tamCuadrado) {
            fincaptcha1 = true;
        }
        if (fincaptcha1) {
            ventanaActual.remove();
            inputacceder.removeAttribute('disabled');
            noLoop();

        } else if ((mouseX > c1_posx && mouseX < c1_posx + tamCuadrado && mouseY > c1_posy && mouseY < c1_posy + tamCuadrado) ||
            (mouseX > c2_posx && mouseX < c2_posx + tamCuadrado && mouseY > c2_posy && mouseY < c2_posy + tamCuadrado) ||
            (mouseX > c3_posx && mouseX < c3_posx + tamCuadrado && mouseY > c3_posy && mouseY < c3_posy + tamCuadrado) ||
            (mouseX > c4_posx && mouseX < c4_posx + tamCuadrado && mouseY > c4_posy && mouseY < c4_posy + tamCuadrado)
        ) {
            ventanaActual.remove();
            noLoop();
            crearVentanaCaptcha1();
        }
    }

}


/*
   ****** Captura acciones del teclado
 */
function keyPressed() {
    // si hace un tab y es sobre contraseña también puede crearr una ventana password
    if (keyCode === 9 && inputpassword) {
        crearVentanaPassword();
        return false;
    }
    //  if (keyCode === 9 && inputrobot) {
    //      crearVentanaCaptcha1();
    //     return false;
    //}
}

/*
   ****** FUNCIÓN DE REINICIO ****************************
 */
function resetGame() {
    console.log("Reiniciando el juego...");

    if (ventanaActual) {
        ventanaActual.remove();
        ventanaActual = null;
    }

    // Limpiar elementos de la mosca
    if (ventanaKill) {
        ventanaKill.remove();
        ventanaKill = null;
    }
    if (ventanaMosca) {
        ventanaMosca.remove();
        ventanaMosca = null;
    }
    finciclomosca = false; // La mosca debe volver a aparecer

    if (video1) {
        video1.stop();
        video1.remove();
        video1 = null;
    }
    if (ventanavideo) {
        ventanavideo.remove();
        ventanavideo = null;
    }
    if (videoContainer) {
        videoContainer.remove();
        videoContainer = null;
    }
    
    draw404 = false;
    if (ventanaError404) {
        ventanaError404.remove();
        ventanaError404 = null;
    }

    reiniciar = false; 
    contador_ventana_password = 6;
    existePopup = false;
    finpistaspassword = false;
    finpasswordcorrecta = false;
    fincaptcha1 = false;
    iskillflyImgActive = false;
    finvideo1 = true;

   // Contraseña
    inputpassword.value(''); 
    inputpassword.removeAttribute('disabled');
    inputpassword.style('background-color', 'white'); // Color inicial
    inputpassword.style('border', '1px solid #ccc');
    

    // Soy Robot
    inputrobot.checked = false;
    inputrobot.attribute('disabled', true); // Deshabilitar hasta password OK

    // Botón Acceder
    inputacceder.attribute('disabled', true);

    // Link simulado
    inputTextAcceder.style('display', 'block'); // Asegurarse de que el link esté visible
    inputTextAcceder.html("Para acceder haz click aquí, si es que eres capaz.");

    
    coloresCaptcha = shuffle(coloresCaptcha); 
    idcolor = floor(random(0, coloresCaptcha.length));
    console.log("Nuevo color a elegir en CAPTCHA 1:", coloresCaptcha[idcolor].nombre);
    

    crearkillflyImg(); 
    crearMosca();
    
    loop(); 
}