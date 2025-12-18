/*variables y los videos guardados adentro*/
const CARTOONNETWORK = "recursos/vid/cartoon_network.webm";            
const DISNEY = "recursos/vid/disney_channel.webm";
const NICKELODEON = "recursos/vid/nickelodeon.webm"; 
const DISCOVERYKIDS = "recursos/vid/discovery_kids.webm";

const INTERFERENCIA = "recursos/vid/interferencia.webm"; 
const STATIC_SOUND = "recursos/aud/estatica.mp3"; 

const apagado = "recursos/vid/apagado.webm";
const estatica = "recursos/vid/estatica.webm"; 


const VIDEO_URLS = {
    NICKELODEON: NICKELODEON,
    DISNEY: DISNEY,
    CARTOONNETWORK: CARTOONNETWORK,
    DISCOVERYKIDS: DISCOVERYKIDS
};


const videoPlayerElement = document.getElementById('videoPlayer');
const interferenceOverlay = document.getElementById('interferenceOverlay');
const interferenceVideo = document.getElementById('interferenceVideo');
const contenedormano = document.getElementById('contenedormano');
const interferenceAudio = document.getElementById('interferenceAudio');
const channelbotones = document.querySelectorAll('.flex-container div[data-video]');



const INTERFERENCE_INTERVAL = 10000; /*intervalo sin interferencia*/
const BARRA_ESPACIADORA_REQUIRED = 10; /*golpes barra necesarios*/
const GOLPES_REQUIRED = 10; /*golpes mano necesarios*/
const MANO_DISPLAY_TIME = 300; /*tiempo mano mostrada*/

/*declara variables como vacias para poder interactuar*/
let isInterferenceActive = false;
let interferenceTimer = null;
let barraespaciadoraCount = 0;
let golpesCount = 0;
let currentVideoSource = null; 
const golpe = new Audio("recursos/aud/golpe.mp3");
const boton = new Audio("recursos/aud/boton.mp3");

/*cuando aparece la interferencia resetear el tiempo hasta que vuelva a aparecer*/
function resetInterferenceTimer() {
    if (interferenceTimer) {
        clearInterval(interferenceTimer);
    }
    if (currentVideoSource) {
        interferenceTimer = setInterval(showInterference, INTERFERENCE_INTERVAL);
    }
}

/*la interferencia se va al cambiar de canal*/
function cambiarCanal(url) {
    boton.currentTime = 0; 
    boton.play();
    
    if (isInterferenceActive) {
        hideInterference();
    }
    
    currentVideoSource = url;
    videoPlayerElement.src = currentVideoSource;
    videoPlayerElement.load();
    videoPlayerElement.play();
    
    resetInterferenceTimer();
}/*y resetear timer de interferencia al cambiar canal*/


function showInterference() {
    if (isInterferenceActive) return;
    
    isInterferenceActive = true;
    

    videoPlayerElement.pause();
    if (interferenceTimer) {
        clearInterval(interferenceTimer);
        interferenceTimer = null;
    } /*pausar el video cuando funciona la interferencia*/
    

    interferenceVideo.src = INTERFERENCIA;
    interferenceVideo.load();
    interferenceVideo.play();
    
    interferenceAudio.src = STATIC_SOUND;
    interferenceAudio.load();
    interferenceAudio.play();
    

    interferenceOverlay.classList.remove('hidden-overlay');
    

    barraespaciadoraCountCount = 0;
    golpesCount = 0;
} /*declara cero el numero de golpes*/


function hideInterference() {
    if (!isInterferenceActive) return;
    
    isInterferenceActive = false;
    
    interferenceOverlay.classList.add('hidden-overlay');
    
    interferenceVideo.pause();
    interferenceAudio.pause(); 

    if (currentVideoSource) {
        videoPlayerElement.play();
    }
    

    resetInterferenceTimer();
}

function manoleKeyPress(event) {
    if (isInterferenceActive && event.keyCode === 32) {
        barraespaciadoraCount++;
        golpe.currentTime = 0;
        golpe.play();
        if (barraespaciadoraCount >= BARRA_ESPACIADORA_REQUIRED) {
            hideInterference();
        }
        event.preventDefault(); 
    }
}/*se esconde la interferencia cuando se golpea*/

function showmanoImage(x, y) {
    const manoImage = document.createElement('div');
    manoImage.classList.add('mano-hit');
    
    const bounds = contenedormano.getBoundingClientRect();
    const relativeX = x - bounds.left;
    const relativeY = y - bounds.top;

    manoImage.style.left = relativeX + 'px';
    manoImage.style.top = relativeY + 'px';
    
    contenedormano.appendChild(manoImage);
    
    setTimeout(() => {
        manoImage.remove();
    }, MANO_DISPLAY_TIME);
}

function manoleHit(event) {
    if (isInterferenceActive) {
        golpesCount++;

        
        golpe.currentTime = 0;
        golpe.play(); 
        
        const clientX = event.clientX || (event.touches && event.touches[0] ? event.touches[0].clientX : 0);
        const clientY = event.clientY || (event.touches && event.touches[0] ? event.touches[0].clientY : 0);
        
        showmanoImage(clientX, clientY);
        
        if (golpesCount >= GOLPES_REQUIRED) {
            hideInterference();
        }
        event.preventDefault(); 
    }
}
 /*aparece la mano en el lugar en el que se golpea*/

function initialize() {

    channelbotones.forEach(button => {
        button.addEventListener('click', () => {
            const videoKey = button.getAttribute('data-video'); 
            cambiarCanal(VIDEO_URLS[videoKey]); 
        });
    });


    document.addEventListener('keydown', manoleKeyPress);

    interferenceOverlay.addEventListener('mousedown', manoleHit);
    interferenceOverlay.addEventListener('touchstart', manoleHit);
 
    cambiarCanal(NICKELODEON);
} /*cambia canal con los botones, arranca en nickelodeon*/

document.addEventListener('DOMContentLoaded', initialize);