let posicionX = 50; // Posición inicial X del objeto
let posicionY = 35; // Posición inicial X del objeto
let contadorObjetos = 0;
let sonidoRomper, sonidoMaullido, sonidoFurioso;
let hambre = 0; // Nivel de hambre actual del gato          
let maxHambre = 100; // Límite máximo de hambre
let hambreInterval; // Intervalo que controla el aumento de hambre
let puntosHumanos = 0; // Puntos del jugador
let sonidoRonroneo;

// ELEMENTOS HTML DE LA BARRA

const rellenoBarra = document.getElementById("barraProgreso");
const barraHambreHTML = document.getElementById("barraHambre");

// ACTUALIZACIÓN DE CONTADORES

function actualizarContador() {
    document.getElementById("contador").innerText =
        "Humanos " + puntosHumanos + " — Michi " + contadorObjetos;}


// BARRA DE HAMBRE

function actualizarBarra() {
    rellenoBarra.style.width = hambre + "%";
    rellenoBarra.style.transition = "width 0.3s, background-color 0.8s linear";
    actualizarColorBarra();   }

// CAMBIO DE COLOR DE LA BARRA

function actualizarColorBarra() {
    if (hambre < 25) {
        rellenoBarra.style.backgroundColor = "#3ad64a"; 
    } else if (hambre < 50) {
        rellenoBarra.style.backgroundColor = "#d6d63a"; 
    } else if (hambre < 75) {
        rellenoBarra.style.backgroundColor = "#ff8c22"; 
    } else {
        rellenoBarra.style.backgroundColor = "#ff3b30"; 
    }
}

// MICHIHAMBRE

// Empieza a subir el hambre
function iniciarHambre() {
    hambreInterval = setInterval(() => {
        hambre += 1;
        if (hambre > maxHambre) hambre = maxHambre;
        actualizarBarra();

// Si se llena la barra el gato se enoja
        if (hambre === maxHambre) {
            gatoFuriosoTiraLaCompu();
            clearInterval(hambreInterval);
        }

    }, 100);}

// REDUCIR HAMBRE CUANDO COME O LO ACARICIAS

function reducirHambre(cantidad) {
    hambre -= cantidad;
    if (hambre < 0) hambre = 0;
    actualizarBarra();}

// ACELERAR HAMBRE TEMPORALMENTE (comida fea)

function acelerarHambreTemporal() {
    clearInterval(hambreInterval);

    hambreInterval = setInterval(() => {
        hambre += 2; 
        if (hambre > maxHambre) hambre = maxHambre;
        actualizarBarra();
    }, 150);

    setTimeout(() => {
        clearInterval(hambreInterval);
        iniciarHambre();
    }, 2000); }

// GATO ENOJADO - TIRA LA COMPU

function gatoFuriosoTiraLaCompu() {

    sonidoFurioso.play();

// Cambia el frame del gato a enojado
    pasoGato = 4;
    document.querySelectorAll(".gato-frame").forEach(g => g.classList.remove("active"));
    document.getElementById("gato4").classList.add("active");

    let obj = document.getElementById("tres");
    obj.style.top = "120%";
    obj.style.transition = "top 0.8s ease";

    contadorObjetos++;
    actualizarContador();
 
// Después de tirar la compu, vuelve a la normalidad
    setTimeout(() => {
        hambre = 0;
        actualizarBarra();

        document.querySelectorAll(".gato-frame").forEach(g => g.classList.remove("active"));
        document.getElementById("gato1").classList.add("active");
        pasoGato = 1;
        obj.style.transition = "none";
        obj.style.top = "35%";
        obj.style.left = "50%";

        iniciarHambre();  

// Re-activa transición después de reset
        setTimeout(() => obj.style.transition = "top .3s ease", 50);
    }, 1500);}

// EVENTOS PRINCIPALES AL CARGAR LA PÁGINA- PEINE

window.onload = () => {

  const gatoContainer = document.getElementById("gato-container");
  const peine = document.getElementById("peine");

// Mostrar peine cuando el mouse pasa encima
  gatoContainer.addEventListener("mouseenter", () => {
    peine.style.opacity = 1;
  });

  gatoContainer.addEventListener("mouseleave", () => {
    peine.style.opacity = 0;
  });
// Sigue el mouse
    gatoContainer.addEventListener("mousemove", (e) => {
    const rect = gatoContainer.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    peine.style.left = rect.left + x + "px";
    peine.style.top = rect.top + y + "px";

    peine.style.transform = "translateY(-10px)";});

  iniciarHambre();

// CARGAR SONIDOS

  sonidoRomper = new Audio('sonidos/romper.mp3');
  sonidoMaullido = new Audio('sonidos/maullido.wav');
  sonidoFurioso = new Audio('sonidos/furioso.mp3');
  sonidoRonroneo = new Audio('sonidos/ronroneo.mp3');

  const divDos = document.getElementById('dos');
  const divTres = document.getElementById('tres');
  const divContador = document.getElementById('contador');
  const caraGato = document.getElementById('caraGato');

// Posiciones iniciales
  divDos.style.transition = "none";
  divDos.style.top = "14%";
  divDos.style.left = "50%";

//  Activar transición luego del primer frame

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      divDos.style.transition = "left 0.3s ease, top 0.3s ease";
    });
  });

  divTres.style.left = posicionX + '%';
  divTres.style.top = posicionY + '%';

// Clic en las comidas

  const comidas = document.querySelectorAll('#comida > div');
  comidas.forEach(comida => {
  comida.addEventListener('click', () => {

    if (comida.classList.contains("bloqueada")) return;

    soltarComida(comida.id, divDos, divTres, divContador, caraGato);

    comida.classList.add("bloqueada");

    setTimeout(() => {
      comida.classList.remove("bloqueada");
    }, 5000);
  });
});
};

// MALA COMIDA, TIRA OBJETO 

  function caerObjeto(divTres, divContador, caraGato, divDos) {

  let posicionYObj = 35;

  const interval = setInterval(() => {

    posicionYObj += 1;
    divTres.style.top = posicionYObj + '%';
    divTres.style.opacity = 1 - (posicionYObj - 40)/60;

    if (posicionYObj >= 100) {

      sonidoRomper.play();
      contadorObjetos++;

      actualizarContador(); 

      caraGato.style.opacity = 1;
      setTimeout(() => caraGato.style.opacity = 0, 800);

      posicionYObj = 35;
      divTres.style.left = '50%';
      divTres.style.top = '35%';
      divTres.style.opacity = 1;
      document.querySelectorAll('.gato-frame').forEach(g => g.classList.remove('active'));
      document.getElementById('gato1').classList.add('active');
      pasoGato = 1;
      
      clearInterval(interval);
    }

  }, 20);}

// SOLTAR COMIDA AL GATO

  function soltarComida(tipo, divDos, divTres, divContador, caraGato) {

  const comidaOriginal = document.querySelector(`#${tipo} img`);
  const copia = comidaOriginal.cloneNode(true);
  document.body.appendChild(copia);
  const rect = comidaOriginal.getBoundingClientRect();
  copia.style.position = 'absolute';
  copia.style.width = '60px';
  copia.style.height = '60px';
  copia.style.left = rect.left + 'px';
  copia.style.top = rect.top + 'px';
  copia.style.zIndex = '999';
  copia.style.transition = 'top 1s ease, left 1s ease, opacity .5s';

// Se mueve hacia el gato
  setTimeout(() => {
    copia.style.left = '50%';
    copia.style.top = '45%';
  }, 50);

// Se desvanece y desaparece
  setTimeout(() => {
    copia.style.opacity = '0';
    setTimeout(() => copia.remove(), 600);
  }, 1200);

// Si es comida rica → baja hambre
  if (["atun", "pollito", "huevito"].includes(tipo)) {
    sonidoMaullido.play();
    caraGato.style.opacity = 1;
    setTimeout(() => caraGato.style.opacity = 0, 800);
    reducirHambre(30);}

// comida fea → gato se enoja
  if (["limon", "brocoli"].includes(tipo)) {
    sonidoFurioso.play();
    divDos.click(); 
    hambre += 25;        
    if (hambre > maxHambre) hambre = maxHambre;
    actualizarBarra();}
}
// CEPILLAR EL GATO - SUMA PUNTOS Y RONRONEA

    document.getElementById("gato-container").addEventListener("click", () => {

    sonidoRonroneo.play();

    caraGato.style.opacity = 1;
    setTimeout(() => caraGato.style.opacity = 0, 800);

    puntosHumanos++;

    actualizarContador(); 

    reducirHambre(5);});

// PELOTA — ANIMACIÓN COMPLETA

    const pelota = document.getElementById("pelota");
    pelota.addEventListener("click", () => {

    puntosHumanos++;
    actualizarContador();
    animarPelotaAlGato();});


// Toda esta parte maneja la animación de la pelota
    function animarPelotaAlGato() {

    const gatoContainer = document.getElementById("gato-container");
    const copia = document.createElement("img");
    copia.src = "imagenes/pelota.png";
    copia.style.position = "absolute";
    copia.style.width = "70px";
    copia.style.height = "70px";
    copia.style.zIndex = "9999";
    copia.style.pointerEvents = "none";
    copia.style.transition = "top 1s ease, left 1s ease, opacity .5s";
    document.body.appendChild(copia);

// Posición inicial    
    const rectOriginal = pelota.getBoundingClientRect();
    copia.style.left = rectOriginal.left + "px";
    copia.style.top = rectOriginal.top + "px";
// Posición del gato   
    const rectGato = gatoContainer.getBoundingClientRect();
    const destinoX = rectGato.left + rectGato.width / 2 - 35; 
    const destinoY = rectGato.top + rectGato.height / 2 - 35;

 // Después de un pequeño delay, mueve la pelota hacia el gato

    setTimeout(() => {
        copia.style.left = destinoX + "px";
        copia.style.top = destinoY + "px";
    }, 50);
    
        sonidoRonroneo.currentTime = 0;

  // Cambia el frame del gato a uno animado (gato2)
    document.querySelectorAll(".gato-frame").forEach(g => g.classList.remove("active"));
    document.getElementById("gato2").classList.add("active");

  // Volver a frame normal  
    setTimeout(() => {
      copia.style.opacity = "0";
      setTimeout(() => copia.remove(), 500);

  //  Vuelve a la imagen base del gato
      document.querySelectorAll(".gato-frame").forEach(g => g.classList.remove("active"));
      document.getElementById("gato1").classList.add("active");

    }, 1200);}




  // FINNNN- FELICES FIESTAS !!