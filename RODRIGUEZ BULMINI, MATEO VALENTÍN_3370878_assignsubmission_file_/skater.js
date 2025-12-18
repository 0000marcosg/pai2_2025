let skaterX;
let skaterY;
let skaterSize = 150;
let floorY;

let isMoving = false;
let isJumping = false;
let jumpVelocity = 0;
let gravity = 0.8;

let score = 0;

// Texto flotante salto
let floatActive = false;
let floatX = 0;
let floatY = 0;
let floatOpacity = 0;

// Sonido
let applause;

function preload() {
    applause = loadSound('sonidos/applause.mp3');
}

function setup() {
    skaterX = windowWidth / 2;
    let pisoDiv = select('#piso');
    floorY = pisoDiv.position().y;
    skaterY = floorY - skaterSize / 2;

    let skaterDiv = select('#skater');
    skaterDiv.position(skaterX - skaterSize/2, skaterY - skaterSize/2);

    // Botones móviles
    select('#jump-btn').mousePressed(triggerJumpMobile);
    select('#move-btn').mousePressed(toggleMovement);
}

function draw() {
    let skaterDiv = select('#skater');
    let pisoDiv = select('#piso');
    floorY = pisoDiv.position().y;

    if (!isJumping) skaterY = floorY - skaterSize / 2;

    if (isMoving) {
        skaterX = skaterX + (mouseX - skaterX) * 0.1;
        skaterX = constrain(skaterX, skaterSize/2, windowWidth - skaterSize/2);
    }

    if (isJumping) {
        skaterY += jumpVelocity;
        jumpVelocity += gravity;
        if (skaterY >= floorY - skaterSize/2) {
            skaterY = floorY - skaterSize/2;
            isJumping = false;
            jumpVelocity = 0;
        }
    }

    skaterDiv.style('transform', mouseX < skaterX ? 'scaleX(1)' : 'scaleX(-1)');
    skaterDiv.position(skaterX - skaterSize/2, skaterY - skaterSize/2);

    select('#score').html(score);

    // Texto flotante salto
    if (floatActive) {
        floatY -= 0.5;
        floatOpacity -= 0.01;
        let f = select('#float-text');
        f.style('top', floatY + 'px');
        f.style('left', floatX + 'px');
        f.style('opacity', floatOpacity);
        f.style('transform', 'scale(' + floatOpacity + ')');
        if (floatOpacity <= 0) floatActive = false;
    }
}

function mousePressed() {
    if (windowWidth > 1024 && !isJumping) triggerJump();
}

// ---- SONIDO ----
function playApplause() {
    if (!applause.isPlaying()) {
        applause.play();
    }
}

// ---- SALTO ----
function triggerJump() {
    if (!isJumping) {
        isJumping = true;
        jumpVelocity = -15;
        score += 10;
        activateFloatText();
        playApplause();
    }
}

function triggerJumpMobile() {
    triggerJump();
}

// ---- MOVIMIENTO ----
function toggleMovement() {
    isMoving = !isMoving;
}

function keyPressed() {
    if (windowWidth > 1024 && keyCode === CONTROL) isMoving = !isMoving;
}

// ---- TEXTO FLOTANTE ----
function activateFloatText() {
    floatActive = true;
    let f = select('#float-text');
    floatX = skaterX - 70; // centrar aproximado (140px ancho)
    floatY = skaterY - skaterSize - 160;
    floatOpacity = 1;
    f.style('opacity', floatOpacity);
    f.style('top', floatY + 'px');
    f.style('left', floatX + 'px');
    f.style('transform', 'scale(1)');
}
