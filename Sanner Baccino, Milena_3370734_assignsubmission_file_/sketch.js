let sonidoRojo;
let sonidoVerde;
let sonidoAzul;
let sonidoCyan;
let sonidoMagenta;
let sonidoYellow;
let sonidoK;
let sonidoVaca;
let sonidoNave;

let vacaVisible = true;
let colorActivo = null;

function preload() {
  sonidoRojo = loadSound('sonidos/rojo.mp3');
  sonidoVerde = loadSound('sonidos/verde.mp3');
  sonidoAzul = loadSound('sonidos/azul.mp3');
  sonidoCyan = loadSound('sonidos/cyan.mp3');
  sonidoMagenta = loadSound('sonidos/magenta.mp3');
  sonidoYellow = loadSound('sonidos/yellow.mp3');
  sonidoK = loadSound('sonidos/k.mp3');
  sonidoVaca = loadSound('sonidos/vaca.mp3');
  sonidoNave = loadSound('sonidos/nave.mp3');
}

function setup() {

  const botonRojo = select('#botonRojo');
  const rayoRojo = select('#rayoRojo');
  const bailaRojo = select('.bailaRojo');

  const botonVerde = select('#botonVerde');
  const rayoVerde = select('#rayoVerde');
  const bailaVerde = select('.bailaVerde');

  const botonAzul = select('#botonAzul');
  const rayoAzul = select('#rayoAzul');
  const bailaAzul = select('.bailaAzul');

  const botonCyan = select('#botonCyan');
  const rayoCyan = select('#rayoCyan');
  const bailaCyan = select('.bailaCyan');

  const botonMagenta = select('#botonMagenta');
  const rayoMagenta = select('#rayoMagenta');
  const bailaMagenta = select('.bailaMagenta');

  const botonYellow = select('#botonYellow');
  const rayoYellow = select('#rayoYellow');
  const bailaYellow = select('.bailaYellow');

  const botonK = select('#botonK');
  const rayoK = select('#rayoK');
  const bailaK = select('.bailaK');

  const pasto = select('.pasto');
  const cielo = select('.cielo');
  const vaca = select('.vaca');
  const nave = select('.nave');

  // reseteo
  function resetAll() {

    // sonidos paran
    sonidoRojo.stop();
    sonidoVerde.stop();
    sonidoAzul.stop();
    sonidoCyan.stop();
    sonidoMagenta.stop();
    sonidoYellow.stop();
    sonidoK.stop();

    // rayos paran
    [rayoRojo, rayoVerde, rayoAzul, rayoCyan, rayoMagenta, rayoYellow, rayoK]
      .forEach(r => r.style('opacity', '0'));

    // bailes paran
    [bailaRojo, bailaVerde, bailaAzul, bailaCyan, bailaMagenta, bailaYellow, bailaK]
      .forEach(b => b.style('opacity', '0'));

    pasto.style('opacity', '1');
    cielo.style('opacity', '1');

    vaca.style('opacity', '1');

    // botones fuera
    const botones = document.querySelectorAll('#botonRojo, #botonVerde, #botonAzul, #botonCyan, #botonMagenta, #botonYellow, #botonK');
    botones.forEach(b => b.classList.remove('flotando'));

    // sin color activo
    colorActivo = null;
  }

  // para cada botón
  function activarColor(nombre, sonido, rayo, baile) {

    if (colorActivo === nombre) {
      resetAll();
      return;
    }

    resetAll();

    sonido.play();
    rayo.style('opacity', '1');
    baile.style('opacity', '1');

    vaca.style('opacity', '0');

    colorActivo = nombre;
  }

  // botones de colores

  botonRojo.mousePressed(() =>
    activarColor("rojo", sonidoRojo, rayoRojo, bailaRojo)
  );

  botonVerde.mousePressed(() =>
    activarColor("verde", sonidoVerde, rayoVerde, bailaVerde)
  );

  botonAzul.mousePressed(() =>
    activarColor("azul", sonidoAzul, rayoAzul, bailaAzul)
  );

  botonCyan.mousePressed(() =>
    activarColor("cyan", sonidoCyan, rayoCyan, bailaCyan)
  );

  botonMagenta.mousePressed(() =>
    activarColor("magenta", sonidoMagenta, rayoMagenta, bailaMagenta)
  );

  botonYellow.mousePressed(() =>
    activarColor("yellow", sonidoYellow, rayoYellow, bailaYellow)
  );


  // boton k
  botonK.mousePressed(() => {

    if (colorActivo === "k") {
      resetAll();
      return;
    }

    resetAll();

    sonidoK.play();
    rayoK.style('opacity', '1');
    bailaK.style('opacity', '1');

    vaca.style('opacity', '0');

    colorActivo = "k";

    // se va pasto y cielo
    pasto.style('opacity', '0');
    cielo.style('opacity', '0');

    // botones flotanando
    const botones = document.querySelectorAll('#botonRojo, #botonVerde, #botonAzul, #botonCyan, #botonMagenta, #botonYellow, #botonK');
    botones.forEach(b => b.classList.add('flotando'));
  });

  // sonido vaca

  vaca.mousePressed(() => {
    sonidoVaca.stop();
    sonidoVaca.rate(random(0.2, 1.5));
    sonidoVaca.play();
  });

  // sonido nave
  nave.mousePressed(() => {
    sonidoNave.stop();
    sonidoNave.play();
  });

}
