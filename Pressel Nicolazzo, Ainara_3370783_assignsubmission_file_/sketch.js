let x = 0; //contador de errores
let y = 0; //contador de lanas
let laser;
let texto;
let boton_revancha;
let texto_lana; 
let puedeAparecerLana = true;

let widthlaser = 20;
let heightlaser = 20;

let gato1;
let gato2;
let gato3;
let gato4;
let gato5;
let gato6;
let gato7;
let pop;

let inicioCubierto;
let switchImg;
let fading = false;
let fadeProgress = 0;
let inicioActivo = true;

let iconoVolumen;

let imagenGanar;
let imagenMostrada = false;

let Pspsps = false;

const frases = [
  "¿Cómo van esos puntajes?",
  "Esto se está poniendo divertido",
  "Increíbles reflejos",
  "Qué difícil agarrar el láser, eh",
  "No te estás ganando el Whiskas",
  "Láser: 1 - Sr. Bigotes: 0",
  "¿Probaste mover la garra más rápido?",
  "¿Siquiera lo estás intentando?",
  "Sos el Messi de no tocar nada",
  "Miauhahaha",
  "¿Seguís acá? Pobre cosita"
];
let ultimaDecena = -1;


function preload() {
    gato1 = loadSound('sound/cat1.mp3');
    gato2 = loadSound('sound/cat2.mp3');
    gato3 = loadSound('sound/cat3.mp3');
    gato4 = loadSound('sound/cat4.mp3');
    gato5 = loadSound('sound/cat5.mp3');
    gato6 = loadSound('sound/cat6.mp3');
    gato7 = loadSound('sound/cat7.mp3');

    sonidos = [gato1, gato2, gato3, gato4, gato5, gato6, gato7];
    pop = loadSound('sound/pop.mp3');

}


function setup() {
    
    noCanvas();
    crearInicio();
    
    laser = createDiv('');
    laser.style('width', '20px');
    laser.style('height', '20px');
    laser.style('z-index', '1'); //esto permite que el laser quede abajo del texto
    laser.style('background-color', 'red');
    laser.style('border-radius', '50%');
    laser.style('box-shadow', '0 0 15px 5px red');
    laser.position(windowWidth / 2, windowHeight / 2);
    

    
    texto = createElement ('h4', 'Veces ejecutada: 0');
    texto.parent('contenedor');
    texto.style('position', 'absolute');
    texto.style('bottom', '20px');
    texto.style('left', '50%');
    texto.style('transform', 'translateX(-50%)');
    texto.style('text-align', 'center');

    texto_perdedor = createElement ('h3', '');
    texto_perdedor.parent('contenedor');
    texto_perdedor.style('position', 'absolute');
    texto_perdedor.style('bottom', '51%');
    texto_perdedor.style('left', '49%');
    texto_perdedor.style('transform', 'translateX(-50%)');
    texto_perdedor.style('text-align', 'center');

    texto_lana = createElement('h4', 'Tus puntos de lana: 0');
    texto_lana.parent('contenedor');
    texto_lana.style('position', 'absolute');
    texto_lana.style('bottom', '50px');
    texto_lana.style('left', '50%');
    texto_lana.style('transform', 'translateX(-50%)');
    texto_lana.style('text-align', 'center');

    iconoVolumen = select('#iconoVolumen');

    let iconoInterruptor = createImg('img/switch-off.png');
    iconoInterruptor.id('iconoInterruptor');
    iconoInterruptor.parent('contenedor');
    iconoInterruptor.style('position', 'absolute');
    iconoInterruptor.style('top', '10px');
    iconoInterruptor.style('left', '10px');
    iconoInterruptor.style('width', '40px');

    iconoInterruptor.mousePressed(() => {
    window.location.reload();
    });
}


function draw() {
//pantalla de inicio (se hace para que los sonidos funcionen, se necesita al menos un clic del usuario para que carguen los sonidos)

if (fading) {
  fadeProgress += 0.03;
  if (fadeProgress > 1) fadeProgress = 1;

  if (inicioCubierto) {
    let alpha = Math.max(0, 1 - fadeProgress); //esto nos ayuda a hacer que la pantalla se desaparezca
    inicioCubierto.style('background-color', `rgba(255,255,255,${alpha})`); //sin el alpha no anda
  }
  if (switchImg) switchImg.style('opacity', Math.max(0, 1 - fadeProgress));

  // cuando el inicio está completamente transparente, lo terminamos
  if (fadeProgress >= 1) {
    terminarInicio();
  }
}
//este if es para que cuando termine lo de fading, arranque el juego

    if (!inicioActivo) {

    agrandar();
    let bordeXmin = laser.position().x; //acá tomamos el borde inicial del X del laser 
    let bordeXmax = laser.position().x + widthlaser; //acá tomamos el borde final del X del laser 
    let bordeYmin = laser.position().y; //acá tomamos el borde inicial del Y del laser 
    let bordeYmax = laser.position().y + heightlaser; //acá tomamos el borde final del Y del laser 
    if (
        bordeXmin < winMouseX && winMouseX < bordeXmax && 
        bordeYmin < winMouseY && winMouseY < bordeYmax 
    ) {
        document.body.style.cursor = "url('./img/cursor.garra2.png'), auto";
        moverLaser();
    }
    }

    texto.html("Puntos del láser: " + x);
    
    if (!inicioActivo) {
    agrandar();
    if (!imagenMostrada && puedeAparecerLana && random(1) < 0.01) {
        ganar();
    }
    }
}


function crearInicio() {
    inicioCubierto = createDiv();
    inicioCubierto.id('inicio');
    inicioCubierto.parent(document.body);

    switchImg = createImg('img/switch-on.png');
    switchImg.addClass('switch-img');
    switchImg.parent(inicioCubierto);

    switchImg.mousePressed(() => {
    userStartAudio();

    switchImg.attribute('src', 'img/switch-off.png');
    


    fading = true;
    fadeProgress = 0;
  });


}

function terminarInicio() {
    function setup() {
  createCanvas(windowWidth, windowHeight);

}

  if (inicioCubierto) {
    inicioCubierto.remove();
    inicioCubierto = null;
  }

  document.body.style.backgroundColor = 'black';
  document.body.style.color = 'white';
  iconoVolumen.attribute('src', './img/volumen-blanco.png');

  inicioActivo = false;
}


function moverLaser() {
    //si la lana está, no le das clic y el div se mueve, la lana se va.

    if (imagenMostrada && imagenGanar) {
        imagenGanar.remove();
        imagenGanar = null;
        imagenMostrada = false;
    }
    puedeAparecerLana = true;

    x = x + 1;

    //Si el ancho del laser es menor al ancho de la ventana y el alto del laser es menor al alto de la venta entonces vamos a generar unas nuevas coordenadas que estén dentro de las dimensiones de la venta, menos un margen que equivale al laser. Luego, mueve la posicion a estas nuevas coordneadas.
    let minSize = 20;
    let maxSize = windowWidth * 0.30; //estos van a ser los parámetros nuevos para el random, los tomamos de los que ya habiamos inventado cuando hicimos lo de agrandar.

    let nuevoTam = random(minSize, maxSize);

    widthlaser = nuevoTam;
    heightlaser = nuevoTam;

    laser.style('width', widthlaser + "px");
    laser.style('height', heightlaser + "px");

    let minWidth = 0; 
    let maxWidth = windowWidth - widthlaser;
    let minHeight = 0;
    let maxHeight = windowHeight - heightlaser;

    let nuevoCoordX = random(minWidth, maxWidth);
    let nuevoCoordY = random(minHeight, maxHeight);
    laser.position(nuevoCoordX, nuevoCoordY);

    let sonidorandom = random (sonidos);
    if (sonidorandom.isPlaying()) {sonidorandom.stop();} sonidorandom.play();

}



function ganar() {
if (!imagenMostrada) {
    puedeAparecerLana = false;

    imagenGanar = createImg("img/ganar.png");
    imagenGanar.style('position', 'absolute');
    imagenGanar.style('width', '100px');
    imagenGanar.parent('contenedor');
    imagenGanar.style('cursor', "url('./img/cursor.garra2.png'), auto");

    let posX = random(windowWidth - 200);
    let posY = random(windowHeight - 200);
    imagenGanar.position(posX, posY);

    imagenGanar.mousePressed(() => {
        pop.play();
        y++;
        if (texto_lana) {
        texto_lana.html("Tus puntos de lana: " + y);
        }

        imagenGanar.remove();
        imagenGanar = null;
        imagenMostrada = false; 
    });

    imagenMostrada = true;
  }
}

function agrandar() {
  //Ni le cambiamos el nombre para no complicar otras funciones enlazadas

    if (!Pspsps) {
    texto_perdedor.html("PsPsPsss");
    Pspsps = true;
    ultimaDecena = 0; // marcamos como que ya mostramos la decena 0
    return;
  }

  //esta se encarga de revisar en qué anda x y si es divisible entre 10
  let decenaActual = Math.floor(x / 10);

  // si seguimos en la misma decena, no cambiamos el texto
  if (decenaActual === ultimaDecena) {
    return;
  }

  // guardamos la nueva decena
  ultimaDecena = decenaActual;

  // elegimos frase random de la lista
  let frase = random(frases);
  texto_perdedor.html(frase);
}


//No sabemos si efectivamente van a leer este código pero les mandamos saluditos, pedimos perdón por la cantidad de líneas de código (y comentarios) y les mandamos saludos a sus gatitos/mascotas