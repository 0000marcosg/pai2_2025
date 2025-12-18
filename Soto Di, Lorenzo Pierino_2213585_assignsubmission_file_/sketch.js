let circulo = 35;          
let inicio = false;     
let tiempodeinicio = 0;     
let tiempo = 0;       
let x, y;
let contador = 0;
let juegoTerminado = false;
let botonReinicio;
let sonido;
let radioActual = 0;
let radioObjetivo = circulo;
let tamañoInicial = 70;
let tamañoMinimo = 20;  
let velocidad = 1;
let Color;
let circuloColor;
let Récord = null;

function preload() {
    sonido = loadSound("sonidos/button-click-289742.mp3");
}

function setup() {
    createCanvas(windowWidth, windowHeight);
    textSize(20);
    fill(74, 138, 199);
  
    textAlign(CENTER, CENTER);

    Color = color(168, 207, 241);
    circuloColor = color(74, 138, 199);

     let guardado = localStorage.getItem("Récord");
    if (guardado !== null) {
        Récord = float(guardado);
    }

    nuevocirculo()

  
   botonReinicio = createButton("Intentar de nuevo");
    botonReinicio.position(width / 2 - 70, height / 2 + 90);
    botonReinicio.size(140, 40);
    botonReinicio.style("font-size", "18px");
    botonReinicio.style("border-radius", "10px");
    botonReinicio.style("background", "#000000ff");
    botonReinicio.style("color", "white");
    botonReinicio.style("border", "none");
    botonReinicio.hide();
    botonReinicio.mousePressed(reiniciarJuego);
}

function draw() {
    background(Color);
  
      if (juegoTerminado) {
        fill(255);
        textAlign(CENTER);

        textSize(40);
        text("¡FIN!", width / 2, height / 2 - 40);

        textSize(28);
        text("Tu tiempo fue de: " + nf(tiempo, 1, 2) + "s", width / 2, height / 2 + 10);
        textAlign(CENTER);

        if (Récord !== null) {
            text("Récord: " + nf(Récord, 1, 2) + "s", width / 2, height / 2 + 50);
        }
        
        botonReinicio.show();
    
    return;
    }
  
  botonReinicio.hide();

   if (tamañoInicial > tamañoMinimo) {
        tamañoInicial -= velocidad;  
    } else {
        tamañoInicial = tamañoMinimo;      
    }

    fill(circuloColor);        
    circle(x, y, tamañoInicial); 
  
    if (inicio) {
    tiempo = (millis() - tiempodeinicio) / 1000;
    }
  
    fill(0);
    textSize(22);
    text("Tiempo: " + nf(tiempo, 1, 2) + "s   |   Clicks: " + contador, width / 2, 30);
}

function mousePressed() {
  
    if (juegoTerminado)
    return;


    if (dist(mouseX, mouseY, x, y) < tamañoInicial / 2) {

      sonido.play();

    if (!inicio) {
      inicio = true;
      tiempodeinicio = millis();
    }
    contador++;
    if (contador >= 10) {
            juegoTerminado = true;
            inicio = false; 

    if (Récord === null || tiempo < Récord) {
            Récord = tiempo;
            localStorage.setItem("Récord", Récord);
            }

    } else {

    Color = color(random(255), random(255), random(255));
    circuloColor = color(random(255), random(255), random(255));
        
   nuevocirculo();
  }
}
else {
        contador = 0;
    }
}

function nuevocirculo() {

  tamañoInicial = 70;

  x = random(circulo, width - circulo);
  y = random(circulo, height - circulo);
}

function reiniciarJuego() {
    contador = 0;
    tiempo = 0;
    inicio = false;
    juegoTerminado = false;
    tiempodeinicio = 0;

    nuevocirculo();
}