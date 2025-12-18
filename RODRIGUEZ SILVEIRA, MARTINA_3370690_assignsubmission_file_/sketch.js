let winSound;
let audioResumed = false;

// en setup(): crear lista de items y estado
let fadeItems = [];

function preload() {
    if (window.location.href.includes('winner.html')) {
        winSound = loadSound('sonido/kids-saying-yay-sound-effect_3.mp3');
    }
    if (window.location.href.includes('error.html')) {
        winSound = loadSound('sonido/rick-roll-clip.mp3');
    }
}

function setup() {
    select('body').addClass('imagenFondo');
    if (window.location.href.includes('winner.html') && winSound) {
        tryPlaySound();
    }
    if (window.location.href.includes('error.html') && winSound) {
        tryPlaySound();
    }
    // Comportamiento específico para espacioseis, tocar cualquier div (excepto uno) los oculta
    if (window.location.href.includes('espacioseis.html')) {
        const items = selectAll('#flex-container-espacios div');
        if (items && items.length) {
            items.forEach(el => {
                const img = el.elt.querySelector('img');
                const alt = img ? (img.getAttribute('alt') || '').toLowerCase() : '';
                if (alt === 'amarillo') return;
                el.mousePressed(() => {
                    el.hide();
                });
            });
        }
    }
}

function draw() {

}

function tryPlaySound() {
    if (!winSound) return;
    // Si estamos en la página de error, reproducir en loop
    if (window.location.href.includes('error.html')) {
        try {
            if (typeof winSound.setLoop === 'function') winSound.setLoop(true);
            const p = (typeof winSound.play === 'function') ? winSound.play() : null;
            if (p && typeof p.catch === 'function') {
                p.catch(() => {
                    console.log('Autoplay bloqueado');
                    addInteractionListener();
                });
            }
        } catch (e) {
            console.warn('Error', e);
            addInteractionListener();
        }
        return;
    }
    // Para que winner.html no se reproduzca en loop
    try {
        const p = (typeof winSound.play === 'function') ? winSound.play() : null;
        if (p && typeof p.catch === 'function') {
            p.catch(() => {
                console.log('Autoplay bloqueado.');
                addInteractionListener();
            });
        }
    } catch (e) {
        console.warn('Error', e);
        addInteractionListener();
    }
}