let sonidosExtras = [];
let sonidosPedo = [];
let sonidoPop;
let sonidosExtras1 = [];
let sonidosExtras2 = [];
let sonidosExtras3 = [];
let sonidosExtras4 = [];

let contador = 0;
let contadorElem;
let botonToggle;
let contadorVisible = true;

let burbujas = [];
let ultimoTiempo = 0;

let mar;

function setup() {

  /* cargas de sonido */
  sonidoPop = loadSound('sonidos/POP.mp3');
  sonidosExtras[0] = loadSound('sonidos/rana.mp3');
  sonidosPedo[0] = loadSound('sonidos/pedo1.mp3');
  sonidosPedo[1] = loadSound('sonidos/pedo2.mp3');
  sonidosPedo[2] = loadSound('sonidos/pedo3.mp3');
  sonidosExtras1[0] = loadSound('sonidos/ballena.mp3');
  sonidosExtras2[0] = loadSound('sonidos/delfin.mp3');
  sonidosExtras3[0] = loadSound('sonidos/grillo.mp3');
  sonidosExtras4[0] = loadSound('sonidos/ola.mp3');

  /* referencias a elementos HTML */
  contadorElem = select('#contador');
  botonToggle = select('#btnToggle');
  mar = select('#mar');

  contadorElem.html('0'); /* arranca en cero */

  /* evento del botón para ocultar/mostrar contador */
  botonToggle.mousePressed(() => {
    contadorVisible = !contadorVisible;

    if (contadorVisible) {
      contadorElem.show();
      botonToggle.html("Ocultar contador");
    } else {
      contadorElem.hide();
      botonToggle.html("Mostrar contador");
    }
  });

  /* crea burbujas iniciales */
  for (let i = 0; i < 25; i++) {
    let x = random(0, windowWidth);
    let y = random(80, windowHeight);
    crearBurbuja(x, y);
  }
}

/* loop */
function draw() {
  let ahora = millis();

  /* crea burbujas nuevas con un tiempo entre cada una */
  if (ahora - ultimoTiempo > 600 && burbujas.length < 60) {
    let x = random(0, windowWidth);
    let y = random(80, windowHeight);
    crearBurbuja(x, y);
    ultimoTiempo = ahora;
  }

  eliminarBurbujasAnimadas(ahora);
  moverBurbujas();
}

/* crea una nueva burbuja */
function crearBurbuja(x, y) {

  let burbuja = createDiv('');
  burbuja.addClass('burbuja');
  burbuja.parent('#mar');

  /* tamaño random */
  let tamaño = random(25, 70);
  burbuja.size(tamaño, tamaño);
  burbuja.position(x - tamaño / 2, y - tamaño / 2);

  let velX = random(-0.6, 0.6);
  let velY = random(-0.6, 0.6);

  /* decide aleatoriamente si es pedo */
  let esPedo = random(1) < 0.25;
  if (esPedo) {
    burbuja.addClass('alerta-pedo'); /* marca la peligrosa */
  }

  /* objeto con toda la info de la burbuja */
  let burbujaObj = {
    elem: burbuja,
    x: x - tamaño / 2,
    y: y - tamaño / 2,
    velX: velX,
    velY: velY,
    tamaño: tamaño,
    esPedo: esPedo,
    tiempoEliminar: 0,
    eliminando: false
  };

  burbujas.push(burbujaObj);

  /* clic en una burbuja */
  burbuja.mousePressed(function () {
    clickBurbuja(burbujaObj);
  });
}

/* click de burbuja */
function clickBurbuja(burbujaObj) {

  sonidoPop.stop();
  sonidoPop.play(); /* sonido de pop */

  /* si era pedo  reinicia contador */
  if (burbujaObj.esPedo) {
    let indice = floor(random(sonidosPedo.length));
    sonidosPedo[indice].play();

    contador = 0;
    contadorElem.html(contador);

  } else {
    /* si era normal suma punto */
    contador++;
    contadorElem.html(contador);

    if (random(1) < 0.3) {
      sonidosExtras[0].play(); /* sonido extra a veces */
    }
    if (random(1) < 0.3) {
      sonidosExtras1[0].play(); /* sonido extra a veces */
    }
    if (random(1) < 0.3) {
      sonidosExtras2[0].play(); /* sonido extra a veces */
      if (random(1) < 0.3) {
      sonidosExtras3[0].play(); /* sonido extra a veces */
      if (random(1) < 0.3) {
      sonidosExtras4[0].play(); /* sonido extra a veces */
    }
    }
    }
  }

  eliminarBurbuja(burbujaObj);
}

/* animacion de eliminar */
function eliminarBurbuja(burbujaObj) {
  burbujaObj.elem.addClass('eliminando'); /* empieza animación */
  burbujaObj.tiempoEliminar = millis();
  burbujaObj.eliminando = true;
}

/* borra las que terminaron */
function eliminarBurbujasAnimadas(ahora) {
  for (let i = burbujas.length - 1; i >= 0; i--) {
    let b = burbujas[i];

    if (b.eliminando && ahora - b.tiempoEliminar > 500) {
      if (b.elem) b.elem.remove(); /* quita del HTML */
      burbujas.splice(i, 1);       /* quita del array */
    }
  }
}

/* mueve las burbujas */
function moverBurbujas() {
  for (let i = 0; i < burbujas.length; i++) {
    let b = burbujas[i];

    if (!b.eliminando) {

      b.x += b.velX;
      b.y += b.velY;

      /* rebotan en bordes */
      if (b.x < 0 || b.x > windowWidth - b.tamaño) b.velX *= -1;
      if (b.y < 80 || b.y > windowHeight - b.tamaño) b.velY *= -1;

      
      /* si el contador está escondido, las "pedo" ya no marcan en rojo */
      if (!contadorVisible && b.esPedo) {
        b.elem.removeClass("alerta-pedo");
      } else if (contadorVisible && b.esPedo) {
        b.elem.addClass("alerta-pedo");
      }

      b.elem.position(b.x, b.y);
    }
  }
}
