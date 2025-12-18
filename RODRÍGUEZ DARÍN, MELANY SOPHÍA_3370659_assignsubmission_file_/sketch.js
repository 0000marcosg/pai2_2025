let memes = [];
let memes2 = [];
let memes3 = [];
let memes4 = [];

let indice1 = 0;
let indice2 = 0;
let indice3 = 0;
let indice4 = 0;

let visible1 = false;
let visible2 = false;
let visible3 = false;
let visible4 = false;

let sonidoMagico; 

//Audio de estrella magica
function preload() {
  soundFormats('mp3', 'ogg');
  sonidoMagico = loadSound('magia.mp3'); 
}

function setup() {

  select('#titulo').addClass('estiloTitulo');
  
  // Estrellas
  estrella = select('#estrella').addClass('moverEstrella');
  estrella2 = select('#estrella2').addClass('moverEstrella2');
  estrella3 = select('#estrella3').addClass('moverEstrella3');
  estrella4 = select('#estrella4').addClass('moverEstrella4');
  estrella5 = select('#estrella5').addClass('moverEstrella5');
  estrella6 = select('#estrella6').addClass('moverEstrella6');
  estrella7 = select('#estrella7').addClass('moverEstrella7');
  estrella8 = select('#estrella8').addClass('moverEstrella8');
  estrella9 = select('#estrella9').addClass('moverEstrella9');
  estrella10 = select('#estrella10').addClass('moverEstrella10');

  // Memes
  meme1 = select('#meme1').addClass('estiloMeme1').addClass('ocultar');
  meme2 = select('#meme2').addClass('estiloMeme2').addClass('ocultar');
  meme3 = select('#meme3').addClass('estiloMeme3').addClass('ocultar');

  meme4 = select('#meme4').addClass('estiloMeme4').addClass('ocultar');
  meme5 = select('#meme5').addClass('estiloMeme5').addClass('ocultar');
  meme6 = select('#meme6').addClass('estiloMeme6').addClass('ocultar');

  meme7 = select('#meme7').addClass('estiloMeme7').addClass('ocultar');
  meme8 = select('#meme8').addClass('estiloMeme8').addClass('ocultar');
  meme9 = select('#meme9').addClass('estiloMeme9').addClass('ocultar');

  meme10 = select('#meme10').addClass('estiloMeme10').addClass('ocultar');
  meme11 = select('#meme11').addClass('estiloMeme11').addClass('ocultar');
  meme12 = select('#meme12').addClass('estiloMeme12').addClass('ocultar');

  // Grupos
  memes  = [meme1, meme2, meme3];
  memes2 = [meme4, meme5, meme6];
  memes3 = [meme7, meme8, meme9];
  memes4 = [meme10, meme11, meme12];

  // Eventos
  estrella.mousePressed(esconder1);
  estrella2.mousePressed(esconder2);
  estrella3.mousePressed(esconder3);
  estrella4.mousePressed(esconder4);
}



// ESTRELLITAS GRUPO 1//
function esconder1() {
  //audio estrella
  if (sonidoMagico.isLoaded()) {
      sonidoMagico.play(); 
  }
  // si está visible → ocultar
  if (visible1) {
    memes[indice1].addClass('ocultar');
    visible1 = false;
    indice1 = (indice1 + 1) % memes.length; // pasar al siguiente
  }

  // si estaba oculto → mostrar siguiente// 
  else {
    memes[indice1].removeClass('ocultar');
    visible1 = true;
  }
}



// ESTRELLITAS GRUPO 2// 

function esconder2() {
  if (sonidoMagico.isLoaded()) {
      sonidoMagico.play(); 
  }
  if (visible2) {
    memes2[indice2].addClass('ocultar');
    visible2 = false;
    indice2 = (indice2 + 1) % memes2.length;
  }

  else {
    memes2[indice2].removeClass('ocultar');
    visible2 = true;
  }
}



// ESTRELLITAS GRUPO 3// 
function esconder3() {
  if (sonidoMagico.isLoaded()) {
      sonidoMagico.play(); 
  }
  if (visible3) {
    memes3[indice3].addClass('ocultar');
    visible3 = false;
    indice3 = (indice3 + 1) % memes3.length;
  }

  else {
    memes3[indice3].removeClass('ocultar');
    visible3 = true;
  }
}


// ESTRELLITAS GRUPO 4// 
function esconder4() {
  if (sonidoMagico.isLoaded()) {
      sonidoMagico.play(); 
  }
  if (visible4) {
    memes4[indice4].addClass('ocultar');
    visible4 = false;
    indice4 = (indice4 + 1) % memes4.length;
  }

  else {
    memes4[indice4].removeClass('ocultar');
    visible4 = true;
  }
}
//Hola profes//