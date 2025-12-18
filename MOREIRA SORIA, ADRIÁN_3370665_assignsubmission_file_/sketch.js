document.addEventListener("DOMContentLoaded", () => {
  const pantallaInicial = document.getElementById("pantalla-inicial");
  const juego = document.getElementById("juego");
  const btnIniciar = document.getElementById("btn-iniciar");
  const sonidoFondo = document.getElementById("sonidoFondo");

  btnIniciar.addEventListener("click", async () => {
    pantallaInicial.style.display = "none";
    juego.style.display = "block";

    try {
      sonidoFondo.currentTime = 0; 
      sonidoFondo.loop = true;      
      await sonidoFondo.play();
    } catch (err) {
      console.log("El navegador bloqueó el audio:", err);
    }
  });
});

let numeroX;
let numeroY;
let numeroClave;
let radioBase;           
let radioLinterna;       
let luzEncendida = false;
let mostrarInput = false;
let nivel = 1;
let fade = 0;
let haciendoFade = false;

let sonidoAcierto, sonidoError;


let imgLinterna;


function preload() {
  imgLinterna = loadImage("imagenes/linterna.png");
}


function setup() {
  let canvas = createCanvas(windowWidth, windowHeight);
  canvas.parent("canvas-container");

  
  noCursor();

  textAlign(CENTER, CENTER);
  textSize(20);

  sonidoAcierto = document.getElementById("sonidoAcierto");
  sonidoError = document.getElementById("sonidoError");

  ajustarRadioLinterna();
  iniciarJuego();

  document.getElementById("verificar").addEventListener("click", verificarClave);

  document.getElementById("clave").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
      event.preventDefault();
      verificarClave();
    }
  });
}


function draw() {
  if (luzEncendida) {
    let alphaFondo = 150 + 105 * sin(frameCount * 0.5); 
    background(255, 255, 0, alphaFondo);

    textFont("Orbitron");
    fill(0); 
    textSize(48);
    textAlign(CENTER, CENTER);
    text("¡Encendiste la luz!", width / 2, height / 2);

  } else {
    background(0);

    textFont("Orbitron");

    
    textAlign(LEFT, TOP);
    textSize(24);
    fill(255);
    text("Nivel: " + nivel, 20, 20);

    
    textAlign(RIGHT, TOP);
    text("Juego de la Linterna 🔦", width - 20, 20);

    
    let d = dist(mouseX, mouseY, numeroX, numeroY);

    if (d < radioLinterna) {
      fill(255);
      textSize(20);
      text(numeroClave, numeroX, numeroY);

      if (!mostrarInput) {
        mostrarInput = true;
        document.getElementById("input-area").style.display = "block";
      }
    }

    
    let alphaLinterna = 80 + random(-20, 20);
    noStroke();
    fill(255, 255, 200, alphaLinterna);
    ellipse(mouseX, mouseY, radioLinterna * 2);

    
    if (imgLinterna) {
      imageMode(CENTER);
      let escala = 0.1; 
      push();
      translate(mouseX, mouseY);
      scale(escala);
      image(imgLinterna, 0, 0);
      pop();
    }
  }

  
  if (haciendoFade) {
    fade += 8;
    fill(0, fade);
    rect(0, 0, width, height);

    if (fade >= 255) {
      haciendoFade = false;
      fade = 0;
      reiniciarJuego();
    }
  }
}


function verificarClave() {
  let valor = document.getElementById("clave").value;

  if (valor == numeroClave) {
    luzEncendida = true;
    if (sonidoAcierto) sonidoAcierto.play();

    setTimeout(() => {
      aumentarDificultad();
      haciendoFade = true;
    }, 1200);

  } else {
    alert("Número incorrecto. ¡Intentá otra vez!");
    if (sonidoError) sonidoError.play();
    document.getElementById("clave").value = "";
  }
}


function iniciarJuego() {
  numeroClave = int(random(100, 999));
  numeroX = random(100, width - 100);
  numeroY = random(100, height - 100);

  luzEncendida = false;
  mostrarInput = false;

  document.getElementById("input-area").style.display = "none";
  document.getElementById("clave").value = "";

  if (nivel === 1) radioLinterna = radioBase;
}

function reiniciarJuego() {
  iniciarJuego();
}

function aumentarDificultad() {
  nivel++;
  radioLinterna -= 8;
  if (radioLinterna < 20) radioLinterna = 20;
  console.log("Nivel:", nivel, "| Radio:", radioLinterna);
}


function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  ajustarRadioLinterna();
}

function ajustarRadioLinterna() {
  if (windowWidth < 480) radioBase = 50;
  else if (windowWidth < 768) radioBase = 60;
  else radioBase = 80;

  if (nivel === 1) radioLinterna = radioBase;
}
