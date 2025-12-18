let sonido;
let contador = 0;

function setup() {

    sonido = loadSound('sonido/videoplayback.mp3');

    select('#pez').mousePressed(agregarAnimacion);
    select('#stm').mousePressed(nuevaPosicion);
    select('#compu').mousePressed(playSonido);
    select('#coquita').mousePressed(sumarVariable);
}


function draw() {

    select('#mouse').html(contador);
    if (contador > 17) {
        contador = 0;
    }
}

function agregarAnimacion() {
    select('#pez').addClass('animacionPez');
}

function keyPressed(){
    select('#pez').removeClass('animacionPez');
}

function nuevaPosicion(){
   select('#stm').position(random(200, windowWidth) - 200 ,random(200, windowHeight) - 200); 
}

function sumarVariable(){
    contador = contador + 1;
    print(contador);
}

function playSonido(){
    if (sonido.isPlaying()) { 
    sonido.stop();
  } else {
    sonido.rate(random(0.2,1.5));
    sonido.play();
  }
}
