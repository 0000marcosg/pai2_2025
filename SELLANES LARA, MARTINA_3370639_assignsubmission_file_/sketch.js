let contador = 0;
let fallos = 0;
let cuadrado, fondo, pantallaFinal;
let tamaño = 200;
let tamañoMinimo = 50;
let esVerde = true;
let tiempo = 60;          //tiempo inicial
let juegoTerminado = false;  // controla si el juego terminó
let juegoIniciado = false;


const colores = {
  verde: {
    cuadrado: 'rgb(152, 240, 152)',
    fondo: 'lightgreen'
  },
  azul: {
    cuadrado: 'rgba(116, 167, 222, 1)',
    fondo: 'rgba(120, 169, 223, 1)'
  }
};

function setup() {
  
  noCanvas();

  cuadrado = select('#cuadrado');
  cuadrado.attribute('contenteditable', 'false');
  fondo = select('#fondo');
  pantallaFinal = select('#pantallaFinal');

  aplicarColores();
  cuadrado.style('width', tamaño + 'px');
  cuadrado.style('height', tamaño + 'px');

  fondo.mousePressed(contarClicks);
  cuadrado.mousePressed(reiniciarYReducir);

//boton de reinicio
  let btn = select("#btnReiniciar");
  btn.mousePressed(reiniciarJuego);
}
select('#tiempoPantalla').html(tiempo);
select('#fallosPantalla').html(fallos);




function draw() {

   if (!juegoTerminado && juegoIniciado) {
    tiempo -= deltaTime / 1000;
    select('#tiempoPantalla').html(floor(tiempo));

    if (tiempo <= 0) {
      tiempo = 0;
      juegoTerminado = true;
      mostrarPantallaFinal();
    }
  }
}

function contarClicks() {
  if (!juegoIniciado) {
    juegoIniciado = true;
  }

  if (!juegoTerminado) {
    fallos++;
    select('#fallosPantalla').html(fallos);
  }
}
 
function iniciarJuegoSiNoEmpezo() {
  if (!juegoIniciado) {
    juegoIniciado = true;
  }
}

function reiniciarYReducir(evt) {

  //si el juego terminó
  if (evt) evt.stopPropagation();

  fallos = 0;

   iniciarJuegoSiNoEmpezo();

  if (!juegoTerminado) {
    tiempo -= deltaTime / 1000;

     

    if (tiempo <= 0) {
      tiempo = 0;
      juegoTerminado = true;
      mostrarPantallaFinal();
      return;
    }
}


  tamaño *= 0.8;

  if (tamaño <= tamañoMinimo) {
    tamaño = 200;
    esVerde = !esVerde;
    aplicarColores();
  }

  cuadrado.style('width', tamaño + 'px');
  cuadrado.style('height', tamaño + 'px');
  nuevaPosicion();
}

function nuevaPosicion() {
  let x = random(0, windowWidth - tamaño);
  let y = random(0, windowHeight - tamaño);
  cuadrado.position(x, y);
}

function aplicarColores() {
  if (esVerde) {
    cuadrado.style('background-color', colores.verde.cuadrado);
    fondo.style('background-color', colores.verde.fondo);
  } else {
    cuadrado.style('background-color', colores.azul.cuadrado);
    fondo.style('background-color', colores.azul.fondo);
  }
}

function mostrarPantallaFinal() {
  pantallaFinal.show();
  cuadrado.hide();
  //select('.contador p').html(".");

}

function reiniciarJuego() {
  contador = 0;
  fallos = 0;
  tamaño = 200;
  tiempo = 60
  esVerde = true;
  juegoTerminado = false;
  juegoIniciado = false;

  pantallaFinal.hide();

  aplicarColores();
  cuadrado.style('width', tamaño + 'px');
  cuadrado.style('height', tamaño + 'px');
  cuadrado.show();

 select('#tiempoPantalla').html(tiempo);
  nuevaPosicion();
}
