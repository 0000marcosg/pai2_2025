
/*Variables SONIDOS*/
let sonidoclick;
let sonidodrag;
let sonidodisco;
let sonidodurmiendo;
let sonidojugar;
let sonidosalto;
let sonidoinvisible;


/*Variables LETRAS*/
let Gletra;
let aletra;
let tletra;
let oletra;
let sletra;


/*Variable gif cursor*/
let gif;

/*Variables movimiento*/
let moviendo;

function setup() {

    select('body').addClass('colorFondo');

    select ('#uno').addClass ('fotogatobase');

    /*SONIDOS SETUP*/

    sonidoclick=loadSound ('sonidos_gatos/gatohiss1.mp3')
    sonidodrag=loadSound ('sonidos_gatos/gatoronroneo.mp3')
    sonidodisco=loadSound ('sonidos_gatos/gatodisco1.mp3')
    sonidodurmiendo=loadSound ('sonidos_gatos/gatodurmiendo1.mp3')
    sonidosalto=loadSound ('sonidos_gatos/gatosalto1.mp3')
    sonidoinvisible=loadSound ('sonidos_gatos/gatoinvisible.mp3')

    /*LETRAS SETUP*/

    Gletra=createElement ('h1','_')
    Gletra.parent('#flex-container')

    aletra=createElement ('h1','_')
    aletra.parent('#flex-container')

    tletra=createElement ('h1','_')
    tletra.parent('#flex-container')

    oletra=createElement ('h1','_')
    oletra.parent('#flex-container')

    sletra=createElement ('h1','_')
    sletra.parent('#flex-container')

    duda=select('#dudoso')
    select ('#dos').addClass('gifcursor')
    select('#dos').parent('#flex-container')

    moviendo= select('#uno')

}

function draw() {

/* MOVER AL GATO CON FLECHAS*/

let moverX = moviendo.position().x;
let moverY = moviendo.position().y;
let posicion = moviendo.position();

  if (keyIsDown (37)) {
    moviendo.position(moverX - 5, moverY);
    select ('#uno').addClass('flechaizq')
  }

  else if (keyIsDown (39)) {
    moviendo.position(moverX + 5, moverY);
    select ('#uno').addClass('flechader')
  }

  else if (keyIsDown (38)) {
    moviendo.position(moverX, moverY - 5);
    select ('#uno').addClass('flechaarriba')
  }

  else if (keyIsDown (40)) {
    moviendo.position(moverX, moverY + 5);
    select ('#uno').addClass('flechaabajo')
  }

  }


function mousePressed () {

  if (mouseButton === LEFT) {
    nuevaPosicion ();
  }
}

function nuevaPosicion() {
    select ('#uno').position (random (0, windowWidth / 1.5), random (0, windowHeight / 1.5));
}

function mouseReleased() {
  setTimeout (() => {
  select ('#uno') .removeClass ('cambiofoto2')
  select ('body') .removeClass ('fondo3')
}, 1000);

}


function keyPressed() {

/* EFECTO GATO SALTO*/

  if (key ===' ') {
    select ('#uno') .addClass ('fotogatosalto')
    select ('body').addClass('fondosalto')
        if (sonidosalto.isPlaying ()) {
        sonidosalto.stop();
    }

    else {
        sonidosalto.rate(random (1, 1.5));
        sonidosalto.play();
    }
  }

/* EFECTO GATO DISCO*/

if (key === 'g') {
  select ('#uno') .addClass ('fotogatodisco')
  select ('body') .addClass ('DISCO')
      if (sonidodisco.isPlaying ()) {
      sonidodisco.stop();
  }

  else {
      sonidodisco.rate(1.25);
      sonidodisco.play();
  }    

   Gletra.html('G');

}

/* EFECTO GATO RONRONEO*/

if (key === 'a') {
  select ('#uno').addClass('cambiofoto1')
  select ('body').addClass('fondo2')
    if (sonidodrag.isPlaying()) {
    sonidodrag.stop();
  } else {
    sonidodrag.play();
  }

  aletra.html ('a');

  }

  if (key === 't') {
    select ('#uno').addClass('magia')

    tletra.html ('t');

            if (sonidoinvisible.isPlaying ()) {
        sonidoinvisible.stop();
    }

    else {
        sonidoinvisible.play();
    }

    tletra.html ('t');
  }

  if (key === 'o') {

    nuevaPosicion();
    select ('#uno') .addClass ('cambiofoto2')
    select ('body').addClass ('fondo3')
    
    if (sonidoclick.isPlaying ()) {
      sonidoclick.stop();
  }

  else {
      sonidoclick.rate(random (1, 1.5));
      sonidoclick.play();
  }

    oletra.html('o')
  }

    /*EFECTO GATO DURMIENDO*/

    if (key === 's') {
      select ('#uno') .addClass ('fotogatozzz')
      select ('body') .addClass ('zzz')
  
       if (sonidodurmiendo.isPlaying ()) {
          sonidodurmiendo.stop();
      }
  
      else {
          sonidodurmiendo.rate(1);
          sonidodurmiendo.play();
      }
  
      sletra.html ('s');
  }

  if (keyCode === SHIFT) {
     select ('#uno').addClass('gatogrande')
  }


  /*REINICIAR PAGINA CON 8 (código para DELETE)*/
  if (keyCode === 8){
    location.reload();
  }
}

function keyReleased() {
  if (sonidodrag.isPlaying()) {
    sonidodrag.stop();
  } 

  if (sonidodisco.isPlaying()) {
    sonidodisco.stop();
  } 

  /*Remover gato ronroneando*/
  select('#uno').removeClass('cambiofoto1')
  select ('body').removeClass('fondo2')

/*Remover gato salto*/

  select ('#uno').removeClass ('fotogatosalto')
  select ('body').removeClass('fondosalto')

    if (sonidosalto.isPlaying()) {
    sonidosalto.stop();
  } 
/*Remover gato disco*/
select ('#uno').removeClass ('fotogatodisco')
select ('body').removeClass ('DISCO')

/*Remover gato grande*/
select ('#uno').removeClass ('gatogrande')

/*Remover gato durmiendo*/
setTimeout (() => {
select ('#uno').removeClass ('fotogatozzz')
select ('body').removeClass ('zzz')
     if (sonidodurmiendo.isPlaying ()) {
        sonidodurmiendo.stop();
    }
}, 800);

/*Remover gato escapando*/
setTimeout (() => {
  select ('#uno') .removeClass ('cambiofoto2')
  select ('body') .removeClass ('fondo3')
}, 800);

/*Remover gato desaparecido*/
select ('#uno').removeClass('magia')

/*Remover movimiento flechas*/

select('#uno').removeClass('flechaizq')
select('#uno').removeClass('flechader')
select('#uno').removeClass('flechaarriba')
select('#uno').removeClass('flechaabajo')


}



