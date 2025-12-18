let comenzar;
let mono;
let numeros;
let cuadrante1;
let cuadrante2;
let cuadrante3;
let cuadrante4;
let imagen1;
let imagen2;
let imagen3;
let imagen4;
let boton;
let mosquito;
let blood;
let leon;
let aguila;
let cebra;
let serpiente;
let tucan;
let flor1;
let si;
let no;
let reinicio;
let si2;
let no2;
let muere;
let morir;
let nomorir;
let reload;

let sonido;
let sonido1;
let sonido2;
let sonido3;
let sonido4;
let sonido5;
let sonido6;
let contador = 0;


function setup() {

    sonido = loadSound('sonidos/Rawr.mp3');
    sonido1 = loadSound('sonidos/Monito.mp3');
    sonido2 = loadSound('sonidos/Serpiente.mp3');
    sonido3 = loadSound('sonidos/Cebra.mp3');
    sonido4 = loadSound('sonidos/Tucan.mp3');
    sonido5 = loadSound('sonidos/Aguila.mp3');
    sonido6 = loadSound('sonidos/BotonRojo.mp3');

    comenzar = select('#comenzar').addClass('inicio').html('Comenzar');
    numeros = select('#contador').html('Veces que le pegaste al pobre monito (todo mal): 0');
    mono = select('#mono').addClass('monono');   
    cuadrante1 = select('#cuadrante1').addClass('cosas1').addClass('ocultar');
    cuadrante2 = select('#cuadrante2').addClass('cosas2').addClass('ocultar');
    cuadrante3 = select('#cuadrante3').addClass('cosas3').addClass('ocultar');
    cuadrante4 = select('#cuadrante4').addClass('cosas4').addClass('ocultar');
    imagen1 = select('#img1').addClass('abeja').addClass('ocultar');
    imagen2 = select('#img2').addClass('farol').addClass('ocultar');
    imagen3 = select('#img3').addClass('luna').addClass('ocultar');
    imagen4 = select('#img4').addClass('barco').addClass('ocultar');
    boton = select('#botonrojo').html('BOTÓN ROJO').addClass('rojo').addClass('ocultar');
    flor1 = select('#seguro').addClass('pregunta').addClass('ocultar');
    mosquito = select('#mosquito').addClass('ocultar');
    blood = select('#sangre').addClass('ocultar');
    leon = select('#leon').addClass('ocultar');
    aguila = select('#aguila').addClass('ocultar');
    cebra = select('#cebra').addClass('ocultar');
    serpiente = select('#serpiente').addClass('ocultar');
    tucan = select('#tucan').addClass('ocultar');
    no = select('#no').addClass('opcion1').addClass('ocultar').html('No');
    si = select('#si').addClass('opcion2').addClass('ocultar').html('Sí');
    reinicio = select('#reiniciar').addClass('yabasta').html('¿Quieres volver a empezar?').addClass('ocultar');
    si2 = select('#si2').addClass('opcion3').addClass('ocultar').html('Sí');
    no2 = select('#no2').addClass('opcion4').addClass('ocultar').html('No');
    muere = select('#diemonkeydie').addClass('ocultar');
    morir = select('#porfavor').html('SIII').addClass('ocultar');
    nomorir = select('#ohno').html('NOOO').addClass('ocultar');
    reload = select('#refresco').addClass('ocultar');
    
    

    select('#comenzar').mousePressed(comienzo);
    select('#mono').mousePressed(monito);
    select('#cuadrante1').mousePressed(uno);
    select('#cuadrante2').mousePressed(dos);
    select('#cuadrante3').mousePressed(tres);
    select('#cuadrante4').mousePressed(cuatro);
    select('#botonrojo').mousePressed(rojito);
    select('#img1').mousePressed(abejita);
    select('#img2').mousePressed(farolito);
    select('#img3').mousePressed(lunita);
    select('#img4').mousePressed(barquito);
    select('#si').mousePressed(yes);
    select('#no').mousePressed(nope);
    select('#mosquito').mousePressed(mosco);
    select('#leon').mousePressed(leoncito);
    select('#aguila').mousePressed(aguilita);
    select('#cebra').mousePressed(cebrita);
    select('#serpiente').mousePressed(serpientita);
    select('#tucan').mousePressed(tucancito);
    select('#reiniciar').mousePressed(back);
    select('#si2').mousePressed(sisi);
    select('#no2').mousePressed(nones);
    select('#ohno').mousePressed(nono);
    select('#porfavor').mousePressed(sisos);
}
function draw() {
    numeros.html('Veces que le pegaste al pobre monito (todo mal): '+ contador);

    if (contador > 10){
        numeros.html('Esto ya es violencia animal: ' + contador);
    }

    if (contador > 20){
        numeros.html('¡¿DESEAS MORIR?!');
        morir.removeClass('ocultar');
        nomorir.removeClass('ocultar');
        select = muere.removeClass('ocultar')
        select = mono.addClass('ocultar')
        select = comenzar.addClass('ocultar');
        select = cuadrante1.addClass('ocultar');
        select = cuadrante2.addClass('ocultar');
        select = cuadrante3.addClass('ocultar');
        select = cuadrante4.addClass('ocultar');
        select = imagen1.addClass('ocultar');
        select = imagen2.addClass('ocultar');
        select = imagen3.addClass('ocultar');
        select = imagen4.addClass('ocultar');
        select = flor1.addClass('ocultar');
        select = leon.addClass('ocultar');
        select = mosquito.addClass('ocultar');
        select = aguila.addClass('ocultar');
        select = cebra.addClass('ocultar');
        select = serpiente.addClass('ocultar');
        select = tucan.addClass('ocultar');
        select = reinicio.addClass('ocultar');
        select = si2.addClass('ocultar');
        select = no2.addClass('ocultar');
    }
}

//mono y contador y todo lo que pase si lo tocas 
function monito() {
    if (mono.mousePressed){
    
    mono.position(random(200, windowWidth) - 200, random(200, windowHeight) - 200);
    
    contador = contador + 1;    

    sonido1.play();
    }
}

//lo que pasa cuando le pegas demasiando al monito
function nono() {
    if (nomorir.mousePressed) {
        contador = 0;
        select = comenzar.removeClass('ocultar').html('Comenzar de nuevo');
        select = mono.removeClass('ocultar');
        select = muere.addClass('ocultar');
        select = morir.addClass('ocultar');
        select = nomorir.addClass('ocultar');
        select = blood.addClass('ocultar');
    }
}
function sisos() {
    if (morir.mousePressed) {
        contador = 0;
        select = reload.removeClass('ocultar').html('Toca para revivir al monito');
        select = numeros.addClass('ocultar');
        select = comenzar.addClass('ocultar');
        select = muere.addClass('ocultar');
        select = morir.addClass('ocultar');
        select = nomorir.addClass('ocultar');
    }
}

//despues de comenzar

function comienzo() {
    if (comenzar.mousePressed) {
        select = comenzar.html('Elige una flor');
        select = cuadrante1.removeClass('ocultar');
        select = cuadrante2.removeClass('ocultar');
        select = cuadrante3.removeClass('ocultar');
        select = cuadrante4.removeClass('ocultar');
    }
}
//flor azul P.D: las primeras tres imágenes hacen lo mismo pero no supimos ponerlas en la misma finción ❤️
function uno() {
    if (cuadrante1.mousePressed) {
        select = flor1.removeClass('ocultar').html('¿Cuál te gusta?');
        select = comenzar.addClass('ocultar');
        select = cuadrante1.addClass('ocultar');
        select = cuadrante2.addClass('ocultar');
        select = cuadrante3.addClass('ocultar');
        select = cuadrante4.addClass('ocultar');
        select = imagen1.removeClass('ocultar');
        select = imagen2.removeClass('ocultar');
        select = imagen3.removeClass('ocultar');
        select = imagen4.removeClass('ocultar');
    }
}

//esta imagen 
function abejita() {
    if (imagen1.mousePressed) {
        select = flor1.removeClass('ocultar').html('¿Estas segurx?');
        select = si.removeClass('ocultar');
        select = no.removeClass('ocultar');
        select = comenzar.addClass('ocultar');
        select = imagen1.addClass('ocultar');
        select = imagen2.addClass('ocultar');
        select = imagen3.addClass('ocultar');
        select = imagen4.addClass('ocultar');
    }
}

//y esta
function farolito() {
    if (imagen2.mousePressed) {
        select = flor1.removeClass('ocultar').html('¿Estas segurx?');
        select = si.removeClass('ocultar');
        select = no.removeClass('ocultar');
        select = comenzar.addClass('ocultar');
        select = imagen1.addClass('ocultar');
        select = imagen2.addClass('ocultar');
        select = imagen3.addClass('ocultar');
        select = imagen4.addClass('ocultar');
    }
}

//y esta...hacen lo mismo 🙃
function lunita() {
    if (imagen3.mousePressed) {
        select = flor1.removeClass('ocultar').html('¿Estas segurx?');
        select = si.removeClass('ocultar').html('Sí');
        select = no.removeClass('ocultar').html('No');
        select = comenzar.addClass('ocultar');
        select = imagen1.addClass('ocultar');
        select = imagen2.addClass('ocultar');
        select = imagen3.addClass('ocultar');
        select = imagen4.addClass('ocultar');
}
}

function barquito() {
    if (imagen4.mousePressed) {
        select = comenzar.removeClass('ocultar').html('Me aburrí, elegí otra flor...');
        select = imagen1.addClass('ocultar');
        select = imagen2.addClass('ocultar');
        select = imagen3.addClass('ocultar');
        select = imagen4.addClass('ocultar');
        select = flor1.addClass('ocultar');
    }
}

//esta y...
function yes() {
    if (si.mousePressed) {
        select = imagen1.removeClass('ocultar');
        select = imagen2.removeClass('ocultar');
        select = imagen3.removeClass('ocultar');
        select = imagen4.removeClass('ocultar');
        select = si.addClass('ocultar').html('Sí');
        select = no.addClass('ocultar').html('No');
        select = flor1.removeClass('ocultar').html('No me importa, elegí otra');
    }

}

//esta, parece que hicieran lo mismo pero tienen diferentes frases 🙂
function nope() {
    if (no.mousePressed) {
        select = imagen1.removeClass('ocultar');
        select = imagen2.removeClass('ocultar');
        select = imagen3.removeClass('ocultar');
        select = imagen4.removeClass('ocultar');
        select = si.addClass('ocultar').html('Sí');
        select = no.addClass('ocultar').html('No');
        select = flor1.removeClass('ocultar').html('Que pena, elegí otra');
    }
}

//flor roja (Advertencia de ruido fuerte)
function dos() {
    if (cuadrante2.mousePressed) {
        sonido6.play();
        select = comenzar.addClass('ocultar');
        select = cuadrante1.addClass('ocultar');
        select = cuadrante2.addClass('ocultar');
        select = cuadrante3.addClass('ocultar');
        select = cuadrante4.addClass('ocultar');
        select = boton.removeClass('ocultar');
    }
}

function rojito() {
    if (boton.mousePressed) {
        sonido6.stop();
        contador = 0;
        select = comenzar.removeClass('ocultar').html('Me aburriste, elige otra flor...');
        select = boton.addClass('ocultar');
    }
}

//flor violeta animalitos
function tres() {
    if (cuadrante3.mousePressed) {
        select = comenzar.addClass('ocultar');
        select = cuadrante1.addClass('ocultar');
        select = cuadrante2.addClass('ocultar');
        select = cuadrante3.addClass('ocultar');
        select = cuadrante4.addClass('ocultar');
        select = leon.removeClass('ocultar');
        select = mosquito.removeClass('ocultar');
        select = aguila.removeClass('ocultar');
        select = cebra.removeClass('ocultar');
        select = serpiente.removeClass('ocultar');
        select = tucan.removeClass('ocultar');
    }
}

//matemos al mosquito
function mosco() {
    if (mosquito.mousePressed){
        select = comenzar.removeClass('ocultar');
        select = cuadrante1.removeClass('ocultar');
        select = cuadrante2.removeClass('ocultar');
        select = cuadrante3.removeClass('ocultar');
        select = cuadrante4.removeClass('ocultar');
        select = blood.removeClass('ocultar');
        select = leon.addClass('ocultar');
        select = mosquito.addClass('ocultar');
        select = aguila.addClass('ocultar');
        select = cebra.addClass('ocultar');
        select = serpiente.addClass('ocultar');
        select = tucan.addClass('ocultar');
    }
}

//las siguientes funciones son para los sonidos 
function leoncito() {
    if (leon.mousePressed) {
        sonido.rate(random(0.2,1.5));
        sonido.play();
    }
}
function aguilita() {
    if (aguila.mousePressed) {
        sonido5.play();
    }
}

function cebrita() {
    if (cebra.mousePressed) {
        sonido3.play();
    }
}

function serpientita() {
    if (serpiente.mousePressed) {
        sonido2.play();
    }
}

function tucancito() {
    if (tucan.mousePressed) {
        sonido.rate(random(0.2,1.5));
        sonido4.play();
    }
}

//flor amarilla
function cuatro() {
    if (cuadrante4.mousePressed) {
        select = comenzar.addClass('ocultar');
        select = cuadrante1.addClass('ocultar');
        select = cuadrante2.addClass('ocultar');
        select = cuadrante3.addClass('ocultar');
        select = cuadrante4.addClass('ocultar');
        select = reinicio.removeClass('ocultar');
        select = si2.removeClass('ocultar');
        select = no2.removeClass('ocultar');
    }
}

//o reinicia o reinicia 
function sisi() {
    if (si2.mousePressed){
        select = comenzar.removeClass('ocultar');
        select = cuadrante1.removeClass('ocultar');
        select = cuadrante2.removeClass('ocultar');
        select = cuadrante3.removeClass('ocultar');
        select = cuadrante4.removeClass('ocultar');
        select = reinicio.addClass('ocultar');
        select = si2.addClass('ocultar');
        select = no2.addClass('ocultar');
    }
}
function nones() {
    if (no2.mousePressed) {
        select = reinicio.html('No me importa, presiona');
        select = si2.addClass('ocultar');
        select = no2.addClass('ocultar');
    } 
}



function back() {
    if (reinicio.mousePressed) {
        select = comenzar.removeClass('ocultar');
        select = cuadrante1.removeClass('ocultar');
        select = cuadrante2.removeClass('ocultar');
        select = cuadrante3.removeClass('ocultar');
        select = cuadrante4.removeClass('ocultar');
        select = si2.addClass('ocultar');
        select = no2.addClass('ocultar');
        select = reinicio.addClass('ocultar').html('¿Quieres volver a empezar?');
    }
}

//P.D: Esta todo hecho a mano (ya sabemos que son muchas lineas) 
//con cariño Las Chicas PAI (La secuela)
//P.D2: Sean buenos con el pobre monito 🫶🏼