// Datos de la pelota //
let pelotaX, pelotaY;   
let velX, velY;         
let tamPelota = 35;     


// Los puntos y el record de puntos //
let puntos = 0;         
let recordPuntos = 0;   

// Imagenes //
let cancha;             
let raqueta;            


// Tamaño de la cancha //
let canchaW = 800;      
let canchaH = 450;      

// El efecto del flash que se ilumina //
let flash = 0;


// Celular //
function esCelular() {
  return windowWidth <= 600;
}


// Imagenes //
function preload() {
  cancha = loadImage("cancha_tenis.png");
  fondo = loadImage("fondo_tenis.png");
  raqueta = loadImage("raqueta_tenis.png");
}

function setup() {
  createCanvas(windowWidth, windowHeight);  
  resetPelota();      
  noCursor();             

  // Que queden los records de la persona que hizo mas puntos //
  let savedRecord = localStorage.getItem("recordPuntos");
  if (savedRecord != null) {
    recordPuntos = int(savedRecord);
  }
}


// Fondo //
function draw() {
  background(fondo);   

  // Tamaño de la cancha para el celular //
  if (esCelular()) {
    canchaW = 500;    
    canchaH = 280;
  } else {
    canchaW = 800;    
    canchaH = 450;
  }

  
  // Los textos //
  textAlign(CENTER, CENTER);
  fill("green");
  textSize(40);

  // Para que el texto se mueva en vercion celular //
  let offsetY = esCelular() ? 160 : 80;
  let offsetBottom = esCelular() ? 140 : 80;

  text("Puntos: " + puntos, width / 2, offsetY);

  textSize(25);
  text("Récord de puntos: " + recordPuntos, width / 2, height - offsetBottom);

 
  // En donde tiene que estar la cancha //
  let cx = width/2 - canchaW/2;
  let cy = height/2 - canchaH/2;

  // La cancha //
  image(cancha, cx, cy, canchaW, canchaH);

  // El efecto de iluminación //
  if (flash > 0) {
    fill(255, flash);
    noStroke();
    rect(cx, cy, canchaW, canchaH);
    flash -= 20;
  }


  // Los movimientos y rebotes de la pelota //
  pelotaX += velX;
  pelotaY += velY;

  if (pelotaX - tamPelota/2 < cx) velX = abs(velX);
  if (pelotaX + tamPelota/2 > cx + canchaW) velX = -abs(velX);
  if (pelotaY - tamPelota/2 < cy) velY = abs(velY);
  if (pelotaY + tamPelota/2 > cy + canchaH) velY = -abs(velY);

  
  // La pelota más el color //
  fill("yellow");
  noStroke();
  ellipse(pelotaX, pelotaY, tamPelota);


  // Funcion de la raqueta más el color //
   let raquetaTam = 80;
  push();
  tint("#178a1a"); 
  image(raqueta, mouseX - raquetaTam/2, mouseY - raquetaTam/2, raquetaTam, raquetaTam);
  pop();
}


// Toque de la pelota //
function mousePressed() {
  let d = dist(mouseX, mouseY, pelotaX, pelotaY);

  if (d < tamPelota / 2 + 10) {

    // Que la pelota cambie de dirección //
    velX *= -1;
    velY *= -1;

    // Que la pelota acelere lentamente //
    let incremento = 0.05;
    velX *= 1 + incremento;
    velY *= 1 + incremento;

    // La velocidad máxima //
    let maxVel = 13;
    velX = constrain(velX, -maxVel, maxVel);
    velY = constrain(velY, -maxVel, maxVel);

    // El efecto de iluminación //
    flash = 200;

    // Suma los puntos //
    puntos++;

    // Actualiza el récord //
    if (puntos > recordPuntos) {
      recordPuntos = puntos;
      localStorage.setItem("recordPuntos", recordPuntos);
    }
  }
}


// Reinicia la pelota //
function resetPelota() {
  let cx = width/2 - canchaW/2;
  let cy = height/2 - canchaH/2;

  pelotaX = cx + canchaW/2;
  pelotaY = cy + canchaH/2;

  velX = random(2.5, 3.5) * (random() < 0.5 ? 1 : -1);
  velY = random(2.5, 3.5) * (random() < 0.5 ? 1 : -1);
}


// Ajusta el tamaño al celular //
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
