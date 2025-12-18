let pez1, pez2, pez3;
let agua;
let aguaWidth, aguaHeight;
let contador = 0;
let puntaje;
let mousseSobrePez = false;
let modoCompetitivo = false;
let contadorPez1=0; contadorPez2 =0; contadorPez3 =0;
let sonido, sonidogameover;
let pantallaPe = false;


//cargando sonidos sacados de freesoundz

function preload(){
  sonido = loadSound("multimedia/545238__mr_fritz__item-sparkle.wav");
  sonidogameover = loadSound("multimedia/(gameover)__mokasza__cute-error-02.mp3")

}
function setup() {

//para que los peces salten solo de una parte de la pantalla, definimos un espacio de donde puedan saltar

    createCanvas(windowWidth, windowHeight);

    agua = createElement('div')
    agua.addClass('agua')
    agua.parent('#estanque')

    aguaWidth = windowWidth * 0.7;
    aguaHeight = windowHeight *0.5;

    pez1 = select('#pez1');
    pez2 = select('#pez2');
    pez3 = select('#pez3');

//unimos los peces a ese espacio que hicimos arriba

    pez1.parent(agua);
    pez2.parent(agua);
    pez3.parent(agua);


//animaciones iiniciales 

    pez1.addClass('animacion1');
    pez2.addClass('animacion2');
    pez3.addClass('animacion3');

// contador no visible al inicio

    select('#puntaje').addClass('hide');

//acciones al hacer click

    pez1.mousePressed(clickPez1);
    moverpez1()
    pez2.mousePressed(clickPez2);
    moverpez2()
    pez3.mousePressed(clickPez3);
    moverpez3()


//para poder editar los contadores

    puntaje = select('#puntaje h2'); 
    puntaje.addClass('formatotexto')
    puntajePez1 = select('h3.puntos1');
    puntajePez2 = select('h3.puntos2');
    puntajePez3 = select('h3.puntos3');

    //adaptabilidad, sacando el modo competitivo
if (windowWidth <= 768){
    pantallaPe = true;
    resetAnimaciones();
}
}


function draw(){

    puntaje.html('Puntaje: ' + contador);
    puntaje.addClass('formatotexto')
    velocidad();
    puntajePez1.html ('x' + contadorPez1);
    puntajePez2.html ('x' + contadorPez2);
    puntajePez3.html ('x' + contadorPez3);

}

//aca generamos el cartel inicial, y hacemos que el juego se active 
// cuando apretas enter, y no antes

function keyPressed() {
  if (keyCode === ENTER) {

    let cartel = select('#inicio');
    cartel.parent('#estanque')
    cartel.addClass('hide');

    pez1.removeClass('hide');
    pez2.removeClass('hide');
    pez3.removeClass('hide');

    cambiarFondo();
 }

//aca activamos el modo competitivo

 if (key === ' ' && pantallaPe == false) {

  modoCompetitivo = !modoCompetitivo;

  let cartelCompetitivo = select('#competitivo');

if (modoCompetitivo) {
  cartelCompetitivo.addClass('hide');;
} else {
  cartelCompetitivo.removeClass('hide');
}

  if (modoCompetitivo) {
    select('#puntaje').removeClass('hide');
  } else {
    select('#puntaje').addClass('hide');
  }
  resetAnimaciones();
}

 // funcion de cambios de fondo cada 10s el primero y 15 el segundo

}
function cambiarFondo () {
  setTimeout(() => {
    let fondo = select('.fondo');

    fondo.style('background-image', 'url("multimedia/estanque_atardecer.jpg")');
    fondo.style('transition', 'background-image 2s ease-in-out');
    
   setTimeout(() => {
    fondo.style('background-image', 'url("multimedia/estanque_noche.jpg")');
    fondo.style('transition', 'background-image 2s ease-in-out');

      }, 15000);

    }, 10000);

  }

// interacciones por pez al hacerle click

function clickPez1(){
  if (mouseButton === LEFT){
    mousseSobrePez = true;
    moverpez1(); 
    sonido.play();
  }

  if (modoCompetitivo){
    contador += 10;
    contadorPez1 +=1;
  }
}

function clickPez2(){
  if (mouseButton === LEFT){
    mousseSobrePez = true;
    moverpez2(); 
    sonido.play();
  }
  
  if (modoCompetitivo){
    contador += 10;
    contadorPez2 +=1;
  }
}

function clickPez3(){
  if (mouseButton === LEFT){
    mousseSobrePez = true;
    moverpez3(); 
    sonido.play();
  }
  
  if (modoCompetitivo){
    contador += 10;
    contadorPez3 +=1;
  }
}


//definimos el movimiento del pez, para que sea aleatorio

function moverpez1(){
 
  let x = random (0, aguaWidth - 100);
  let y = random (0, aguaHeight - 100);

  pez1.style('left', x + 'px');
  pez1.style('top', y + 'px');

}

function moverpez2(){
  let x = random (0, aguaWidth - 100);
  let y = random (0, aguaHeight - 100);

  pez2.style('left', x + 'px');
  pez2.style('top', y + 'px');
}

function moverpez3(){
  let x = random (0, aguaWidth - 100);
  let y = random (0, aguaHeight - 100);

  pez3.style('left', x + 'px');
  pez3.style('top', y + 'px');
}

//aumento de la velocidad del modo competitivo


function velocidad(){

  if (modoCompetitivo){

//velocidad inicial

  if ( contador >= 30){
  

    pez1.addClass('velocidad1')

  }
  if( contador >= 30){
    pez2.removeClass('animacion2')

    pez2.addClass('velocidad2')
  }
  if(contador >= 30){
    pez3.removeClass('animacion3')

    pez3.addClass('velocidad3')
  }

//velocidad media

  if(contador >= 60){
    pez1.removeClass('velocidad1')

    pez1.addClass('velocidad1-2')
  }
  if(contador >= 60){
    pez2.removeClass('velocidad2')

    pez2.addClass('velocidad2-2')
  }
  if(contador >= 60){
    pez3.removeClass('velocidad3')

    pez3.addClass('velocidad3-2')
  }

// velocidad mas alta

  if(contador >= 90){
    pez1.removeClass('velocidad1-2')

    pez1.addClass('velocidad1-3')
  }
  if(contador >= 90){
    pez2.removeClass('velocidad2-2')

    pez2.addClass('velocidad2-3')
  }
  if(contador >= 90){
    pez3.removeClass('velocidad3-2')

    pez3.addClass('velocidad3-3')
  }

}
}
//click en algo que no sean los peces y vuelta empezar
// en el modo competitivo

function mousePressed(){
  if (modoCompetitivo){

    if (mouseButton === LEFT){

      if(!mousseSobrePez){
        sonidogameover.play();
        alert ("perdiste");
        contador = 0;
        contadorPez1 =0;
        contadorPez2 =0;
        contadorPez3 =0;
      }
      mousseSobrePez = false;
      resetAnimaciones();

  }
  }
}
// funcioin para volver a los peces en su estado inicial, 
// cuando se desactiva el modo competitivo o se pierde.
function resetAnimaciones() {
  // Pez 1
  pez1.removeClass('velocidad1');
  pez1.removeClass('velocidad1-2');
  pez1.removeClass('velocidad1-3');
  pez1.addClass('animacion1');

  // Pez 2
  pez2.removeClass('velocidad2');
  pez2.removeClass('velocidad2-2');
  pez2.removeClass('velocidad2-3');
  pez2.addClass('animacion2');

  // Pez 3
  pez3.removeClass('velocidad3');
  pez3.removeClass('velocidad3-2');
  pez3.removeClass('velocidad3-3');
  pez3.addClass('animacion3');
}


