let subtitulo;
let contador;
let tiempo = 1000;
let container;
let animacion = false;
let sonido;
let pantalla;
let divSonido;
let refresh;

function setup(){

  container = select('.flex-container'); 

  select('body').addClass('colorFondo');
  select('#titulo').addClass('estiloTitulo');
  let pantalla = select('#pantalla-inicial');
  pantalla.mousePressed(iniciar);

  noLoop();


  tres = select('#tres'); 
  tres.mousePressed(nuevaPosicion);

  contador = createElement('div');
  contador.addClass('estiloTitulo');
  contador.id('contadortiempo');
  contador.parent(container);  

  subtitulo = select('#mouse');
  subtitulo.addClass('estiloTitulo')
  subtitulo.parent(container);


  let divs = [
    select('#uno'),
    select('#dos'),
    select('#tres'),
    select('#cuatro'),
    select('#cinco'),
    select('#seis'),
    select('#siete'),
    select('#ocho'),
    select('#nueve'),
    select('#diez'),
    select('#once'),
    select('#doce'),
    select('#trece'),
    select('#catorce'),
    select('#quince'),
    select('#dieciseis'),
    select('#diecisiete'),
    select('#dieciocho'),
    select('#diecinueve'),
    select('#veinte'),
    select('#veintiuno'),
    select('#veintidos'),
    select('#veintitres'),
    select('#veinticuatro'),
    select('#veinticinco'),
    select('#veintiseis'),
    select('#veintisiete'),
    select('#veintiocho'),
    select('#veintinueve'),
  
  ];
        
  divSonido = random(divs);

  for (let i = 0; i < divs.length; i++) {
    if (divs[i] === divSonido) {
        divs[i].mousePressed(playSonido);
    } else {
        divs[i].mousePressed(nuevaPosicion);
    }
  }


  sonido = loadSound('sonidos/pacman.mp3');
  sonidotiempoagotado = loadSound('sonidos/pacmanout.mp3');
  
  for (let i = 0; i < divs.length; i++) {
  let posX = random(0, windowWidth - 200);
  let posY = random(0, windowHeight - 200);
  divs[i].position(posX, posY);
  }



}

function draw(){

  tiempo = tiempo - 1;
  let contadorDiv = select('#contadortiempo');
  if (contadorDiv) {
    contadorDiv.html(tiempo);
  }
 

  if (tiempo <= 0) {

    tiempo = 0;
    noLoop();
    sonidotiempoagotado.play();

    let pantalla = select('#pantalla-inicial');
    pantalla.removeClass('oculta');

    setTimeout(() => {
    window.location.reload();
    }, 1100); 
}
} 


function nuevaPosicion() {

  let nuevaX = random(0, windowWidth - tres.width);
  let nuevaY = random(0, windowHeight - tres.height);

  this.position(nuevaX, nuevaY);

}


function playSonido() { 
  if (sonido.isPlaying()) {
     sonido.stop();
  } else { 
    sonido.rate(1); 
    sonido.play(); 
  
  this.addClass('shake');
    setTimeout(() => {
  this.removeClass('shake');
    }, 400); 


  setTimeout(() => {
       location.reload();
    }, 1000); 
  
  }
}


function sonidoInicio() {
    sonido.rate(1);  
    sonido.play();

    setTimeout(() => {
    if (sonido.isPlaying()) sonido.stop();
  }, 2000);

}


function iniciar() {
  let pantalla = select('#pantalla-inicial');
  pantalla.addClass('oculta'); 
  loop(); 
  sonidoInicio();

  setTimeout(() => {
    if (sonido.isPlaying()) sonido.stop();
  }, 2000); 

}

