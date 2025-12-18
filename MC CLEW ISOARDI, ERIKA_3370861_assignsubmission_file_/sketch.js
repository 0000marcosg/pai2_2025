let subtitulo;
let contador = 0;
let baldeImg;
let baldeLleno = false;
let sonidoVaca;
let LavacaLola;
let sonidogato; 
let sonidochancho;
let sonidopato;
let sonidoperro;


function preload() {
  sonidoVaca = loadSound('sonido/sonidovaca.mp3');
  LavacaLola = loadSound('sonido/LavacaLola.mp3');
  sonidogato = loadSound('sonido/sonidogato.mp3');
  sonidochancho = loadSound('sonido/sonidochancho.mp3');
  sonidopato = loadSound('sonido/sonidopato.mp3');
  sonidoperro = loadSound('sonido/sonidoperro.mp3');
}

function setup() {

    select('body').addClass('imagenFondo');
    select('#titulo').addClass('estiloTitulo');
    select('#pajaro').addClass('pajarito');
    baldeImg = select('.balde');
    vacaImg = select('#vaca');
    

    subtitulo = createElement('h1', 'Tarros de leche').addClass('contador');

}

function draw() {
    subtitulo.html('Tarros de leche: ' + contador);

    const chorro = select('#chorrodeleche');
  if (chorro.style('display') === 'block') {
    detectarColision();
  }

}
function touchStarted() {
  select('#chorrodeleche').show();
  return false; 
}

function touchEnded() {
  select('#chorrodeleche').hide();
  return false;
}

function mousePressed() {
  select('#chorrodeleche').show();
}

function mouseReleased() {
  select('#chorrodeleche').hide();
}


function detectarColision() {
  const baldeRect = document.querySelector('.balde').getBoundingClientRect();
  const chorroRect = document.querySelector('#chorrodeleche').getBoundingClientRect();

  const colision =
    baldeRect.left < chorroRect.right &&
    baldeRect.right > chorroRect.left &&
    baldeRect.top < chorroRect.bottom &&
    baldeRect.bottom > chorroRect.top;

  if (!colision) {
  contador = 0;
  subtitulo.html('Tarros de leche: ' + contador);
}
 
  if (colision) {
  
    if (!baldeLleno) {
      baldeImg.attribute('src', 'imagenes/baldelleno.png');
      vacaImg.attribute('src', 'imagenes/vacamu.png');
      baldeLleno = true;
      sonidoVaca.play();
      sonidoVaca.rate(random(0.5, 2));
      contador++;
    
    } else {
      baldeImg.attribute('src', 'imagenes/balde.png');
      vacaImg.attribute('src', 'imagenes/vaca.png');
      baldeLleno = false;
    }
    
    if (contador % 5 === 0 && baldeLleno) {
      LavacaLola.play();
      sonidoVaca.stop();
    }

    if (contador === 3 && baldeLleno) {
      sonidogato.play();
      sonidoVaca.stop();
    }

    if (contador === 8 && baldeLleno) {
      sonidochancho.play();
      sonidoVaca.stop();
    }

    if (contador === 13 && baldeLleno) {
      sonidopato.play();
      sonidoVaca.stop();
    }

    if (contador === 18 && baldeLleno) {
      sonidoperro.play();
      sonidoVaca.stop();
    }

    if (contador === 5 && baldeLleno) {
      vacaImg.attribute('src', 'imagenes/vacaverde.png');
    }

    if (contador === 10 && baldeLleno) {
      vacaImg.attribute('src', 'imagenes/vacavioleta.png');
    }

    if (contador === 15 && baldeLleno) {
      vacaImg.attribute('src', 'imagenes/vacaamarilla.png');
    }

    if (contador === 20 && baldeLleno) {
      vacaImg.attribute('src', 'imagenes/vacaroja.png');
    }

    if (contador > 20 && baldeLleno) {
      LavacaLola.play();
      sonidoVaca.stop();
    }

    noLoop();
    setTimeout(() => loop(), 300);
  }
}





