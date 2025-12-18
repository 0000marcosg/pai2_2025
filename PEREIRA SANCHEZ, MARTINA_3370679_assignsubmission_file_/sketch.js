let professor;
let obstacles = [];
let score = 0;
let gameState = 'waiting';
const GRAVITY = 0.5;
const JUMP_FORCE = -8;
const OBSTACLE_SPEED = 4;
let scoreDisplay;
let overlay;

let professorImg;
let sonidoSalto;

function preload(){
    professorImg=loadImage ('imagenes/profe_volando_1.png'); 
    sonidoSalto=loadSound('sonidos/sonido_salto.mp3')
}
 function setup() {
  let container = document.getElementById('game-container');
  let w = container.offsetWidth;
  let h = container.offsetHeight;
  let canvas = createCanvas(w, h);
  canvas.parent('game-container');
  
  professor = new Professor();
  scoreDisplay = document.getElementById('score-display');
  overlay = document.getElementById('game-overlay');

  setInterval(addObstacle, 2500);
  
}


/*BUCLE PRINCIPAL DE JUEGO*/
function draw() {
    clear();

    if (gameState === 'playing') {
        professor.update();
        professor.show();
        
        /*mover y dibujar obstaculos*/
        for (let i = obstacles.length - 1; i >= 0; i--) {
            obstacles[i].update();
            obstacles[i].show();

            /*pj vs obstaculo*/
            if (professor.hits(obstacles[i])) {
                gameOver();
            }

            /*puntos*/
            if (obstacles[i].passed && !obstacles[i].scored) {
                score++;
                obstacles[i].scored = true;
                updateScoreDisplay();
            }

            /*limpiar obstaculos fuera de pantalla*/
            if (obstacles[i].x < -obstacles[i].w) {
                obstacles.splice(i, 1);
            }
        }
    } else if (gameState === 'waiting' || gameState === 'gameover') {
        /*mostrar elementos estaticos o de la pantalla de gameover*/
        professor.show(); 
        
    }
}

function keyPressed() {
    if (key === ' ' || keyCode === 32) { 
        
        if (gameState === 'waiting' || gameState === 'gameover') {
            resetGame();
            gameState = 'playing';
            overlay.classList.remove('visible');
        } 
        else if (gameState === 'playing') {
            professor.jump();
        }
    }
}

/*funciones juego*/

function gameOver() {
    gameState = 'gameover';
    overlay.classList.add('visible');
    overlay.innerHTML=`<h1>¿Así de fácil te rendis?</h1><p>Puntuación Final: ${score}</p><p>Espacio para Reintentar</p>`;
    noLoop();
}

function resetGame() {
    score = 0;
    professor = new Professor(); 
    obstacles = []; 
    updateScoreDisplay();
    loop(); 
}

function updateScoreDisplay() {
    scoreDisplay.textContent = `PUNTOS: ${score}`;
}

function addObstacle() {
    if (gameState === 'playing') {
        obstacles.push(new Obstacle());
    }
}

class Professor {
    constructor() {
        this.y = height / 2;
        this.x = 50;
        this.vy = 0; 
        this.w = 55; 
        this.h = 55; 
    }

    jump() {
        this.vy = JUMP_FORCE; 
        sonidoSalto.play();
    }

    update() {
        this.vy += GRAVITY; 
        this.y += this.vy; 

        
        if (this.y > height - this.h / 2) {
            this.y = height - this.h / 2;
            this.vy = 0;
            gameOver(); 
        }
        if (this.y < this.h / 2) {
            this.y = this.h / 2;
            this.vy = 0;
        }
    }

    show() {
        image(professorImg, this.x - this.w / 2, this.y - this.h / 2, this.w, this.h);
    }
    
    hits(obstacle) {
        if (this.x + this.w / 2 > obstacle.x && this.x - this.w / 2 < obstacle.x + obstacle.w) {
            if (this.y - this.h / 2 < obstacle.gapY || this.y + this.h / 2 > obstacle.gapY + obstacle.gapSize) {
                return true;
            }
        }
        return false;
    }
}

class Obstacle {
    constructor() {
        this.spacing = 100; 
        this.w = 100; 
        this.x = width;
        this.gapY = random(50, height - 50 - this.spacing); 
        this.gapSize = 180;
        this.passed = false;
        this.scored = false;
    }

    update() {
        this.x -= OBSTACLE_SPEED; 
        if (this.x < professor.x && !this.passed) {
            this.passed = true;
        }
    }

    show() {
        fill('#13378e'); 
        /*tubo superior*/
        rectMode(CORNER);
        rect(this.x, 0, this.w, this.gapY);
        /*tubo inferior*/
        rect(this.x, this.gapY + this.gapSize, this.w, height - (this.gapY + this.gapSize));
    }
}