let cuadrado;
let estrellas = [];
let canvas;
let anchoCanvas, altoCanvas;
let conexiones = [];
let estrellaSeleccionada = -1;
let botonReiniciar;
let botonDeshacer;
let contador = 0;
let mostrarTexto = true;
let musicaFondo;

function setup() {

select('body').addClass('colorFondo');
select('#titulo').addClass('colorTitulo')
select('body').addClass('estiloLetra')
subtitulo = createElement('h2', 'Conecta las estrellas mientras solucionamos el problema')
subtitulo.addClass('subt');

cuadrado = createElement('div');
cuadrado.addClass('cielo');
cuadrado.parent(select('body'));

musicaFondo = loadSound('sound/Interstellar Official Soundtrack  Hans Zimmer.mp3');

// Ajustar tamaño del canvas según el dispositivo
if(windowWidth < 1050){
    anchoCanvas = windowWidth * 0.95;
    altoCanvas = windowHeight * 0.55;
} else {
    anchoCanvas = 1000;
    altoCanvas = 650;
}

// Crear canvas y ponerlo dentro del div cielo
canvas = createCanvas(anchoCanvas, altoCanvas);
canvas.parent(cuadrado);
canvas.style('display', 'block');

// Ajustar cantidad de estrellas según el tamaño del canvas
let cantidadEstrellas;
if(windowWidth < 1050){
    cantidadEstrellas = 20;
} else {
    cantidadEstrellas = 30;
}

// Crear estrellas en posiciones aleatorias
for(let i = 0; i < cantidadEstrellas; i++){
    let x = random(anchoCanvas * 0.05, anchoCanvas * 0.95);
    let y = random(altoCanvas * 0.05, altoCanvas * 0.95);
    let size = random(3, 8);
    estrellas.push({x: x, y: y, tam: size});
}

// Crear contenedor para los botones
let contenedorBotones = createElement('div');
contenedorBotones.style('text-align', 'center');
contenedorBotones.style('margin-top', '15px');

// Crear botón para deshacer
botonDeshacer = createElement('button', 'Deshacer');
botonDeshacer.addClass('botonReinicio');
botonDeshacer.mousePressed(deshacerMovimiento);
botonDeshacer.parent(contenedorBotones);

// Crear botón para reiniciar
botonReiniciar = createElement('button', 'Reiniciar Constelación');
botonReiniciar.addClass('botonReinicio');
botonReiniciar.mousePressed(reiniciarConstelacion);
botonReiniciar.parent(contenedorBotones);
}


function draw () {
    
   background(10, 10, 15);
   
   // Incrementar contador
   contador = contador + 1;
   
   // Ocultar texto después de 900 frames (aproximadamente 15 segundos)
   if(contador > 900 && mostrarTexto){
       select('#titulo').style('display', 'none');
       subtitulo.style('display', 'none');
       mostrarTexto = false;

       // Iniciar música de fondo
       if(!musicaFondo.isPlaying()){
           musicaFondo.play();
       }
   }
    
    // Dibujar conexiones
    stroke(255);
    strokeWeight(1);
    for(let i = 0; i < conexiones.length; i++){
        line(conexiones[i].x1, conexiones[i].y1, conexiones[i].x2, conexiones[i].y2);
    }
    
    // Dibujar estrellas
    for(let i = 0; i < estrellas.length; i++){
        // Si la estrella está seleccionada, cambiar color
        if(i == estrellaSeleccionada){
            fill(112, 164, 216);
        } else {
            fill(255);
        }
        noStroke();
        ellipse(estrellas[i].x, estrellas[i].y, estrellas[i].tam);
    }
}
 

function mousePressed(){
    // Verificar que sea click izquierdo
    if(mouseButton == LEFT){
        // Buscar la estrella más cercana al click
        let distanciaMinima = 30;
        let estrellaClickeada = -1;
        
        for(let i = 0; i < estrellas.length; i++){
            let d = dist(mouseX, mouseY, estrellas[i].x, estrellas[i].y);
            if(d < distanciaMinima){
                distanciaMinima = d;
                estrellaClickeada = i;
            }
        }
        
        // Si encontramos una estrella cerca del click
        if(estrellaClickeada != -1){
            // Si clickeo la misma estrella que ya estaba seleccionada
            if(estrellaClickeada == estrellaSeleccionada){
                estrellaSeleccionada = -1;
            }
            // Si no hay estrella seleccionada, seleccionar esta
            else if(estrellaSeleccionada == -1){
                estrellaSeleccionada = estrellaClickeada;
            }
            // Si ya hay una estrella seleccionada diferente, conectarlas
            else {
                conexiones.push({
                    x1: estrellas[estrellaSeleccionada].x,
                    y1: estrellas[estrellaSeleccionada].y,
                    x2: estrellas[estrellaClickeada].x,
                    y2: estrellas[estrellaClickeada].y
                });
                estrellaSeleccionada = -1;
            }
        }
    }
}

function reiniciarConstelacion(){
    conexiones = [];
    estrellaSeleccionada = -1;
    estrellas = [];
    
    // Ajustar cantidad de estrellas según el tamaño del canvas
    let cantidadEstrellas;
    if(windowWidth < 1050){
        cantidadEstrellas = 20;
    } else {
        cantidadEstrellas = 30;
    }
    
    // Crear nuevas estrellas en posiciones aleatorias
    for(let i = 0; i < cantidadEstrellas; i++){
        let x = random(anchoCanvas * 0.05, anchoCanvas * 0.95);
        let y = random(altoCanvas * 0.05, altoCanvas * 0.95);
        let size = random(3, 8);
        estrellas.push({x: x, y: y, tam: size});
    }
}

function deshacerMovimiento(){
    if(conexiones.length > 0){
        conexiones.pop();
    }
    estrellaSeleccionada = -1;
}