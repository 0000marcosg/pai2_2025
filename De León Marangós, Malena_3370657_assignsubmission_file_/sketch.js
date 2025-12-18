let contador = 0;
let panesData = [];
let sonidoRecoger;
let aumentarVelocidad = 0;


let juegoIniciado = false;
let instanciaJuego = null;
const VELOCIDAD_BASE = 3; 
const INCREMENTO_VELOCIDAD = 1.0; 
let velocidadActual = VELOCIDAD_BASE;




function preload() {
        sonidoRecoger = loadSound('pop.mp3'); 
        musica = loadSound ('musica.mp3'); 
        caida = loadSound ('fall.mp3');
        error = loadSound ('error.mp3');
    }




function setup() {
    select('body').addClass('colorFondo');
    select('#titulo').addClass('estiloTitulo');
    select('#subtitulo').addClass('estilosubTitulo');
    select('#contador').addClass('contala');
    select('#cesta').addClass('colorcesta');
    const btn = document.getElementById("CestaStart");

    
    for (let i = 1; i <= 4; i++) {
        let pan = select(`#pan${i}`);
        pan.addClass('magdalena');
        panesData.push({
            id: `#pan${i}`,
            y: random(-400, -100), 
            speed: random(velocidadActual, velocidadActual + 2), 
            x: random(windowWidth - 100), 
            malo: false,  
            elt: pan 
        });
        panesData[panesData.length - 1].elt.style('left', panesData[panesData.length - 1].x + 'px');
    }

        let PanPodrido = select('#panPodrido');  
        PanPodrido.addClass('panPodrido');       
        panesData.push({

             id: '#panPodrido',                    
             y: random(-400, -100),
             speed: random(velocidadActual, velocidadActual + 2),
             x: random(windowWidth - 100),
             malo: true,
             elt: PanPodrido
        });

        PanPodrido.style('left', panesData[panesData.length - 1].x + 'px')
    

    noLoop();
}




function draw() {
    
    let posX = constrain(winMouseX, 0, windowWidth - 200); 
    select('#cesta').style('left', posX + 'px');
    
   
    panesData.forEach(pan => {
      
        pan.y += pan.speed + aumentarVelocidad;
        pan.elt.style('top', pan.y + 'px');
        
        if (pan.y > windowHeight) {
            reiniciarPan(pan);
        }
    });


    detectarColisiones();

    aumentarVelocidad += 0.0005;
}




function iniciarJuego() {

  if (juegoIniciado) return;
  juegoIniciado = true;

  
  const pantalla = document.getElementById("pantallaInicio");
  const juego = document.getElementById("pantallaJuego");

  
  pantalla.classList.add("fade-out");
  pantalla.style.pointerEvents = "none";

  setTimeout(() => {
 
    pantalla.classList.add("oculto");
    juego.classList.remove("oculto");

    document.body.classList.add("cursor-oculto"); 

    musica.loop();
    musica.setVolume(0.3);

    loop();

  }, 800);
}


function reiniciarPan(pan) {

caida.play();

    pan.y = random(-400, -100); 
    pan.x = random(windowWidth - 100); 
    pan.speed = random(velocidadActual, velocidadActual + 4);
    pan.elt.style('left', pan.x + 'px');
    pan.elt.style('top', pan.y + 'px');
    pan.elt.style('display', 'inline-block'); 
}


function detectarColisiones() {
    const cesta = select('#cesta').elt.getBoundingClientRect();

    
    panesData.forEach(pan => {
        
        if (pan.elt.style('display') === 'none') return;
        
        const rectPan = pan.elt.elt.getBoundingClientRect(); 

        const colision =
          rectPan.left < cesta.right &&
          rectPan.right > cesta.left &&
          rectPan.top < cesta.bottom &&
          rectPan.bottom > cesta.top;

        if (colision) {

             if (pan.malo) {
             error.play();
             error.setVolume(0.7);
             contador = 0;
             select('#contador').html('panes ' + contador);

             let cesta = select('#cesta');
        cesta.addClass('cesta-shake');
        setTimeout(() => cesta.removeClass('cesta-shake'), 300);

        reiniciarPan(pan);
        return;    

              reiniciarPan(pan);  
              return;              
            }

             pan.elt.style('display', 'none'); 
             sonidoRecoger.play();
             sonidoRecoger.setVolume(0.5);
             contador++;


             select('#contador').html('panes  ' + contador);
          
    
             if (contador % 10 === 0) {
                velocidadActual += INCREMENTO_VELOCIDAD;
                
                
              panesData.forEach(p => {
                    
                    if (p.speed < velocidadActual + 1) { 
                       p.speed = random(velocidadActual, velocidadActual + 4);
                    }
                });
            }
            
            let cesta = select('#cesta');
            cesta.addClass('cesta-shake');
            setTimeout(() => cesta.removeClass('cesta-shake'), 300);
            
            setTimeout(() => {
                reiniciarPan(pan);
            }, 500); 
        }
    });

}