// Partículas de confeti que se muestran al acertar
let confettiParticles = [];

// Sonidos de retroalimentación
let errorSound1;
let errorSound2;
let errorSound3;
let successSound;
let successSound2;
let successSound3;

// Círculos interactivos que se pueden seleccionar
let colorCircles = [];

// Parámetros de la rueda de color
let colorWheel = { x: 0, y: 0, radius: 200 };

// Círculo central que muestra la mezcla
let centerRadius = 80;

// Lista de colores actualmente activos
let activeColors = [];

// Resultado de la mezcla
let mixedColor = null;

// Contadores de rachas
let currentStreak = 0;
let bestStreak = 0;

// Tolerancia entre el color objetivo y la mezcla del usuario
let tolerance = 50;

// Evita múltiples verificaciones simultáneas
let checkingColor = false;

// Controla cuándo reiniciar tras mostrar mensajes
let resetAfterDelay = 0;

// Configuración de los botones de verificar y limpiar
let submitButton = { x: 0, y: 0, size: 60, hover: false };
let clearButton = { x: 0, y: 0, size: 60, hover: false };

// Altura de la barra que muestra el color objetivo
let targetBarHeight = 100;

// Color objetivo a alcanzar
let targetColor = null;

// Colores base disponibles para mezclar (RGB de 0 a 255)
const baseColors = [
    { r: 255, g: 0, b: 0, name: 'Rojo' },
    { r: 0, g: 255, b: 0, name: 'Verde' },
    { r: 0, g: 0, b: 255, name: 'Azul' },
    { r: 255, g: 255, b: 0, name: 'Amarillo' },
    { r: 255, g: 0, b: 255, name: 'Magenta' },
    { r: 0, g: 255, b: 255, name: 'Cian' },
];

// Se ejecuta una vez al iniciar el sketch
function setup() {
    // Crea el canvas del tamaño de la ventana
    let canvas = createCanvas(windowWidth, windowHeight);
    canvas.parent('canvas-container');
    
    // Carga los sonidos
    errorSound1 = loadSound('audios/Audio-1 PAI.mp3');
    errorSound2 = loadSound('audios/Audio-2 PAI.mp3');
    errorSound3 = loadSound('audios/Audio-6 PAI.mp3');
    successSound = loadSound('audios/Audio-3 PAI.mp3');
    successSound2 = loadSound('audios/Audio-4 PAI.MP3');
    successSound3 = loadSound('audios/Audio-5 PAI.mp3');
    
    // Recupera la mejor racha almacenada en localStorage
    let savedStreak = localStorage.getItem('bestColorStreak');
    if (savedStreak) {
        bestStreak = int(savedStreak); 
    }
    
    // Posiciona la rueda de colores
    colorWheel.x = width / 2;
    colorWheel.y = height * 0.6;
    
    // Posiciona los botones a los lados de la rueda
    submitButton.x = colorWheel.x + colorWheel.radius + 80;
    submitButton.y = colorWheel.y;
    clearButton.x = colorWheel.x - colorWheel.radius - 80;
    clearButton.y = colorWheel.y;
    
    // Genera los círculos de colores
    createColorWheel();
    
    // Define el primer color objetivo
    generateNewTarget();
}

// Partícula individual de confeti
class ConfettiParticle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = random(6, 10);
        this.color = color(random(255), random(255), random(255));
        this.vx = random(-1.5, 1.5);
        this.vy = random(1, 4);
        this.rotation = random(TWO_PI);
        this.rotationSpeed = random(-0.08, 0.08);
        this.alpha = 255;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += 0.05;
        this.rotation += this.rotationSpeed;
        this.alpha -= 2;

        return this.alpha > 0 && this.y < height + 50;
    }

    draw() {
        push();
        translate(this.x, this.y);
        rotate(this.rotation);
        noStroke();
        fill(red(this.color), green(this.color), blue(this.color), this.alpha);
        rectMode(CENTER);
        rect(0, 0, this.size, this.size / 2);
        pop();
    }
}


// Bucle principal del sketch
function draw() {
    // Fondo
    background(0);
    
    // Barra superior con el color objetivo
    drawTargetBar();
    
    // Círculos de colores
    for (let circle of colorCircles) {
        circle.display();
    }
    
    // Mezcla central
    drawMixingResult();
    
    // Botones
    drawButtons();
    
    // Mensajes temporales
    drawMessage();
    
    // Verifica si corresponde reiniciar
    if (resetAfterDelay > 0 && frameCount >= resetAfterDelay) {
        generateNewTarget();
        resetCircles();
        resetAfterDelay = 0;
    }

    // Confeti activo
    for (let i = confettiParticles.length - 1; i >= 0; i--) {
        confettiParticles[i].draw();
        if (!confettiParticles[i].update()) {
            confettiParticles.splice(i, 1);
        }
    }
}


// Construye los círculos de color alrededor de la rueda
function createColorWheel() {
    colorCircles = [];
    let numColors = baseColors.length;
    
    // Separa los colores de manera uniforme
    let angleStep = TWO_PI / numColors;
    
    // Calcula la posición de cada entrada
    for (let i = 0; i < numColors; i++) {
        let angle = angleStep * i - PI / 2; 
        
        let distance = colorWheel.radius * 0.7;
        
        let x = colorWheel.x + cos(angle) * distance;
        let y = colorWheel.y + sin(angle) * distance;
        
        colorCircles.push(new ColorCircle(x, y, baseColors[i], i));
    }
}

// Representa un círculo interactivo
class ColorCircle {
    constructor(x, y, color, index) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.index = index;
        this.radius = 60;
        this.isActive = false;
    }
    
    // Dibuja el círculo
    display() {
        fill(this.color.r, this.color.g, this.color.b);
        noStroke();
        ellipse(this.x, this.y, this.radius * 2, this.radius * 2);
        
        if (this.isActive) {
            fill(255, 255, 255, 100);
            ellipse(this.x, this.y, this.radius * 0.5, this.radius * 0.5);
        }
    }
    
    // Determina si el punto está dentro del círculo
    contains(x, y) {
        return dist(x, y, this.x, this.y) < this.radius;
    }
    
    // Alterna el estado activo
    toggle() {
        this.isActive = !this.isActive;
        updateMixing();
    }
    
    // Desactiva el círculo
    deactivate() {
        this.isActive = false;
    }
}

// Dibuja la barra superior con el color objetivo
function drawTargetBar() {
    if (targetColor) {
        noStroke();
        fill(targetColor.r, targetColor.g, targetColor.b);

        arc(width / 2, 0, width * 1.2, targetBarHeight * 2.5, 0, PI, CHORD);
    }

    // Texto con las rachas
    fill(200);
    noStroke();
    textAlign(LEFT);
    textSize(14);
    textStyle(NORMAL);
    let statsY = targetBarHeight * 2.2;
    let statsX = 20;
    text('Racha: ' + currentStreak + ' | Mejor: ' + bestStreak, statsX, statsY);
}


// Dibuja el círculo central con el color resultante
function drawMixingResult() {
    if (mixedColor) {
        fill(mixedColor.r, mixedColor.g, mixedColor.b);
    } else {
        fill(40);
    }
    
    noStroke();
    ellipse(colorWheel.x, colorWheel.y, centerRadius * 2, centerRadius * 2);
    
    if (!mixedColor) {
        fill(120);
        noStroke();
        textAlign(CENTER);
        textSize(12);
        textStyle(NORMAL);
        text('Mezcla', colorWheel.x, colorWheel.y + 4);
    }
}

// Actualiza la mezcla según los círculos activos
function updateMixing() {
    activeColors = [];
    
    for (let circle of colorCircles) {
        if (circle.isActive) {
            activeColors.push(circle.color);
        }
    }
    
    if (activeColors.length > 0) {
        mixedColor = mixColors(activeColors);
    } else {
        mixedColor = null;
    }
    
    updateMixingResult();
}


// Promedia los valores RGB para obtener la mezcla
function mixColors(colors) {
    if (colors.length === 0) return null;
    
    let totalR = 0, totalG = 0, totalB = 0;
    let count = colors.length;
    
    for (let color of colors) {
        totalR += color.r;
        totalG += color.g;
        totalB += color.b;
    }
    
    let avgR = totalR / count;
    let avgG = totalG / count;
    let avgB = totalB / count;
    
    return {
        r: constrain(round(avgR), 0, 255),
        g: constrain(round(avgG), 0, 255),
        b: constrain(round(avgB), 0, 255)
    };
}


// Reservado para ajustes visuales de la mezcla
function updateMixingResult() {
    
}


// Genera un color objetivo mezclando 2 o 3 colores base
function generateNewTarget() {
    // Selección aleatoria sin repetición
    let numColors = floor(random(2, 4));
    let selectedColors = [];
    let usedIndices = [];

    for (let i = 0; i < numColors; i++) {
        let colorIndex;
        do {
            colorIndex = floor(random(baseColors.length));
        } while (usedIndices.includes(colorIndex));
        
        selectedColors.push(baseColors[colorIndex]);
        usedIndices.push(colorIndex);
    }

    // Mezcla con la misma lógica que usa la persona usuaria
    targetColor = mixColors(selectedColors);
    
    if (targetColor) {
        targetColor.r = constrain(targetColor.r, 0, 255);
        targetColor.g = constrain(targetColor.g, 0, 255);
        targetColor.b = constrain(targetColor.b, 0, 255);
    }
}

// Verifica si la mezcla coincide con el objetivo
function checkColorMatch() {
    if (!mixedColor) {
        checkingColor = false;
        return;
    }
    
    if (checkingColor) return;
    checkingColor = true;
    
    if (colorsMatch(mixedColor, targetColor)) {
        currentStreak++;
        
        if (currentStreak > bestStreak) {
            bestStreak = currentStreak;
            localStorage.setItem('bestColorStreak', String(bestStreak));
        }
        
        updateStreakDisplay();
        showSuccessMessage();

for (let i = 0; i < 120; i++) {
    let x = random(width * 0.1, width * 0.9);
    let y = random(0, targetBarHeight * 1.3);
    confettiParticles.push(new ConfettiParticle(x, y));
}

        
        checkingColor = false;
        resetAfterDelay = frameCount + 120;
    } else {
        currentStreak = 0;
        updateStreakDisplay();
        showErrorMessage();
        
        checkingColor = false;
        resetAfterDelay = frameCount + 120;
    }
}

// Desactiva todos los círculos
function resetCircles() {
    for (let circle of colorCircles) {
        circle.deactivate();
    }
    
    activeColors = [];
    mixedColor = null;
    updateMixingResult();
}

// Espacio para futuras visualizaciones de racha
function updateStreakDisplay() {
   
}

// Estados para los mensajes temporales
let showMessage = false;
let messageText = '';
let messageType = '';
let messageTimer = 0;

// Configura el mensaje de éxito
function showSuccessMessage() {
    showMessage = true;
    messageText = '¡Correcto! Racha: ' + currentStreak;
    messageType = 'success';
    messageTimer = 60;
    
    // Reproduce un sonido de éxito al azar
    let randomSuccess = random();
    if (randomSuccess < 0.33) {
        if (successSound && successSound.isLoaded()) {
            successSound.play();
        }
    } else if (randomSuccess < 0.66) {
        if (successSound2 && successSound2.isLoaded()) {
            successSound2.play();
        }
    } else {
        if (successSound3 && successSound3.isLoaded()) {
            successSound3.play();
        }
    }
}

// Configura el mensaje de error
function showErrorMessage() {
    showMessage = true;
    messageText = 'Incorrecto. Racha reiniciada';
    messageType = 'error';
    messageTimer = 60;
    
    // Reproduce un sonido de error al azar
    let randomError = random();
    if (randomError < 0.33) {
        if (errorSound1 && errorSound1.isLoaded()) {
            errorSound1.play();
        }
    } else if (randomError < 0.66) {
        if (errorSound2 && errorSound2.isLoaded()) {
            errorSound2.play();
        }
    } else {
        if (errorSound3 && errorSound3.isLoaded()) {
            errorSound3.play();
        }
    }
}

// Dibuja los mensajes temporales en pantalla
function drawMessage() {
    if (showMessage && messageTimer > 0) {
        messageTimer--;
        
        textSize(24);
        textStyle(BOLD);
        textAlign(CENTER);
        
        let textW = textWidth(messageText);
        let padding = 60;
        let boxW = textW + padding;
        let boxH = 60;
        
        if (messageType === 'success') {
            fill(46, 204, 113, 230);
        } else {
            fill(231, 76, 60, 230);
        }
        noStroke();
        rect(width / 2 - boxW / 2, height / 2 - boxH / 2, boxW, boxH);
        
        fill(255);
        textAlign(CENTER);
        textSize(24);
        textStyle(BOLD);
        text(messageText, width / 2, height / 2 + 8);
        textStyle(NORMAL);
        
        if (messageTimer <= 0) {
            showMessage = false;
        }
    }
}

// Dibuja y actualiza los botones de verificar y borrar
function drawButtons() {
    // Actualiza el estado hover
    updateButtonHover();
    
   
    if (submitButton.hover || clearButton.hover) {
        cursor(HAND);
    } else {
        cursor(ARROW);
    }
    
    // Botón de verificación
    drawButton(submitButton, mixedColor ? color(46, 204, 113) : color(100, 100, 100), '✓');
    
    // Botón para limpiar la mezcla
    drawButton(clearButton, mixedColor ? color(231, 76, 60) : color(100, 100, 100), '🗑️');
    
    fill(180);
    noStroke();
    textAlign(CENTER);
    textSize(11);
    textStyle(NORMAL);
    text('Verificar', submitButton.x, submitButton.y + submitButton.size / 2 + 22);
    text('Borrar', clearButton.x, clearButton.y + clearButton.size / 2 + 22);
}


// Renderiza un botón circular con icono
function drawButton(button, baseColor, icon) {
    // Aclara el color cuando hay hover
    let buttonColor = button.hover ? lerpColor(baseColor, color(255, 255, 255), 0.2) : baseColor;
    fill(red(buttonColor), green(buttonColor), blue(buttonColor));
    
    if (red(baseColor) === 100 && !button.hover) {
        fill(70, 70, 70);
    }
    
    noStroke();
    ellipse(button.x, button.y, button.size, button.size);
    
    fill(255);
    textAlign(CENTER);
    textSize(button.size * 0.5);
    text(icon, button.x, button.y + button.size * 0.15);
}

// Determina si el cursor está sobre alguno de los botones
function updateButtonHover() {
    let distSubmit = dist(mouseX, mouseY, submitButton.x, submitButton.y);
    submitButton.hover = distSubmit < submitButton.size / 2 && mixedColor && !checkingColor;
    
    let distClear = dist(mouseX, mouseY, clearButton.x, clearButton.y);
    clearButton.hover = distClear < clearButton.size / 2 && mixedColor;
}

// Verifica si el clic corresponde a un botón
function checkButtonClick(x, y) {
    let distSubmit = dist(x, y, submitButton.x, submitButton.y);
    if (distSubmit < submitButton.size / 2 && mixedColor && !checkingColor) {
        checkColorMatch();
        return true;
    }
    
    let distClear = dist(x, y, clearButton.x, clearButton.y);
    if (distClear < clearButton.size / 2 && mixedColor) {
        clearMixingArea();
        return true;
    }
    
    return false;
}

// Limpia el área de mezcla
function clearMixingArea() {
    for (let circle of colorCircles) {
        circle.deactivate();
    }
    
    activeColors = [];
    mixedColor = null;
    updateMixingResult();
}

// Responde a clics del mouse
function mousePressed() {
    if (checkButtonClick(mouseX, mouseY)) {
        return;
    }
    
    for (let circle of colorCircles) {
        if (circle.contains(mouseX, mouseY)) {
            circle.toggle();
            break;
        }
    }
}


// Permite verificar con la barra espaciadora
function keyPressed() {
    if (key === ' ' || keyCode === 32) { // Barra espaciadora
        if (mixedColor && !checkingColor) {
            checkColorMatch();
        }
    }
}

// Compara dos colores con tolerancia tanto por componente como global
function colorsMatch(c1, c2) {
    let diffR = abs(c1.r - c2.r);
    let diffG = abs(c1.g - c2.g);
    let diffB = abs(c1.b - c2.b);

    let tolerancePerComponent = 25;
    let componentsClose = (diffR <= tolerancePerComponent && 
                          diffG <= tolerancePerComponent && 
                          diffB <= tolerancePerComponent);

    
    let distance = sqrt(diffR * diffR + diffG * diffG + diffB * diffB);

    
    return componentsClose || distance <= tolerance;
}

// Ajusta el layout al cambiar el tamaño de la ventana
function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
    
   
    colorWheel.x = width / 2;
    colorWheel.y = height * 0.6; 
    
    submitButton.x = colorWheel.x + colorWheel.radius + 80;
    submitButton.y = colorWheel.y;
    clearButton.x = colorWheel.x - colorWheel.radius - 80;
    clearButton.y = colorWheel.y;
    
    let numColors = baseColors.length;
    let angleStep = TWO_PI / numColors;
    
    for (let i = 0; i < colorCircles.length; i++) {
        let angle = angleStep * i - PI / 2;
        let distance = colorWheel.radius * 0.7;
        colorCircles[i].x = colorWheel.x + cos(angle) * distance;
        colorCircles[i].y = colorWheel.y + sin(angle) * distance;
    }
}
