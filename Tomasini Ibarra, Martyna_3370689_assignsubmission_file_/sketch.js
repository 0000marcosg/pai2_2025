let contador = 0;
let contador2 = 0;
let Mosquito;
let sonido;
let ambiente;

//sonido para matar moquito
function preload() {
  sonido = loadSound('sonido/golpemosquito.mp3');
  ambiente = loadSound('sonido/mosquitosambiente.mp3');
}


function setup() {

  //sonido de ambiente
  ambiente.setLoop(true);
  ambiente.setVolume(0.1);
  ambiente.play();

  //para que se creen los mosquitos iniciales
  crearMosquito();
  crearMosquito();
  crearMosquito();
  crearMosquito();
  crearMosquito();

}

function draw() {

  contador = contador + 1;

  contador2 = contador2 + 1;

  //crear mosquito nuevo
  if (contador >= 40) {
    contador = 0;
    crearMosquito();
  }

  else if (contador2 >= 500 && contador2 <= 520) {
    crearMosquito();
  }

  if (contador2 === 700) {
    contador2 = 0;
  }


}

//crea mosquito en lugar random
function crearMosquito() {

  let x = random(0, windowWidth - 100);
  let y = random(0, windowHeight - 100);

  let mosquito = createElement('div');
  mosquito.addClass('mosquito');
  mosquito.position(x, y);

  mosquito.addClass('vibrar');

  mosquito.mousePressed(function () {
    matarMosquito(mosquito);
  });
}

//funcion de aplastar mosquito
function matarMosquito(mosquito) {

  sonido.play();

  mosquito.removeClass('vibrar');

  mosquito.addClass('sangre');

  setTimeout(function () {
    mosquito.remove();
  }, 2000);
}