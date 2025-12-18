let sonidoGallina;

function preload() {
    sonidoGallina = loadSound("sound/golpe.mp3");
}

function setup() {
    let area = document.getElementById("game-area");
    let bounds = area.getBoundingClientRect();

    createCanvas(bounds.width, bounds.height).parent("game-area");
}

function draw() {}

/* Recalcular canvas al cambiar tamaño de pantalla */
function windowResized() {
    let area = document.getElementById("game-area");
    let bounds = area.getBoundingClientRect();
    resizeCanvas(bounds.width, bounds.height);
}

/* click */
function mousePressed() {
    if (!sonidoGallina.isPlaying()) sonidoGallina.play();
    crearHuevo();
}

/* Crear huevo sin que aparezca sobre la gallina! */
function crearHuevo() {

    // Obtener posición real de la gallina
    let gallina = document.getElementById("gallina");
    let rect = gallina.getBoundingClientRect();

    let huevo;
    let x, y;
    let valido = false;

    while (!valido) {

        // Coordenadas aleatorias dentro del canvas
        x = random(0, width - 60);
        y = random(0, height - 60);

        if (
            x < rect.left - canvas.offsetLeft + rect.width &&
            x + 60 > rect.left - canvas.offsetLeft &&
            y < rect.top - canvas.offsetTop + rect.height &&
            y + 60 > rect.top - canvas.offsetTop
        ) {
        
            continue;
        }

        valido = true;
    }

    // Crear huevo 
    huevo = createImg("img/huevo.png", "");
    huevo.addClass("huevo");
    huevo.position(x, y);
}
