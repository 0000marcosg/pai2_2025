let sapo;
let animando = false;
let sonidos = []; //Decidimos usar un arreglo para guardar los sonidos que reproduce el sapo
let sonidoActual;
let contadorClicks = 0; 
let sonidoTumbadoras; 
let sonidoclick

function preload() {
  for (let i = 1; i <= 6; i++) {
    sonidos.push(loadSound(`recursos/audio${i}.mp3`)); //guarda dentro del array sonidos audioi.mp3 
                                       // (Decidimos hacerlo así para que load sound guarde todos los sonidos con el contador "i")
  }

  sonidoTumbadoras = loadSound("recursos/sonido_tumbadoras.mp3");
  sonidoClick = loadSound("recursos/click.mp3");
}

function setup() {
  noCanvas();


  sapo = select("#sapo");

  sapo.mousePressed(() => {   
    if (!animando) {   

      contadorClicks++;  //suma uno al contador de clicks
      if (contadorClicks % 5 === 0) {  //cada vez que el contador llega a un multiplo de 5 (el vuelto de clicks/5 da 0) ejecuta el sapo diferente
        sapo.elt.src = "recursos/sapo_tumbadoras.gif";
        animando = true; 

        sonidoTumbadoras.stop();
        sonidoTumbadoras.play();
        sonidoTumbadoras.onended(() => {
          sapo.elt.src = "recursos/sapo_quieto.png"; //cambia el recurso del gif al "sapo_quieto"
          animando = false; //animando vuelve a false para que termine la animación
        });

      } else {
        sapo.elt.src = "recursos/sapo_loop.gif"; 
        animando = true;

        sonidoActual = random(sonidos); //elije un numero random dentro del arreglo sonidos
        sonidoActual.stop();
        sonidoActual.play();

        sonidoActual.onended(() => {   //cuando termina de reproducir el sonido vuelve al sapo quieto
          sapo.elt.src = "recursos/sapo_quieto.png";
          animando = false;
        });
      }

    }
  });
}

function mousePressed() {
  sonidoClick.play();
}


function draw() {}

