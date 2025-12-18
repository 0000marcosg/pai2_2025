let currCarpinchoTile;
let currYacareTile;
let puntaje = 0;
let gameOver = false;
let sonidoCarpincho;
let sonidoYacare;

window.onload = function () {
    setGame();
}

function setGame() {
    sonidoCarpincho = new Audio("sonido/grito3.mp3");
    sonidoYacare = new Audio("sonido/grito2.mp3");

    for (let i = 0; i < 9; i++) {
        let tile = document.createElement("div");
        tile.id = i.toString();
        tile.addEventListener("click", selectTile);
        tile.classList.add("casilla");
        document.getElementById("mesa").appendChild(tile);
    }
    setInterval(setCarpincho, 1000)
    setInterval(setYacare, 2000)
    initCustomCursor();
}
function initCustomCursor() {

    const customCursor = document.createElement('img');
    customCursor.id = 'customCursor';
    customCursor.src = 'img/martillo.png';
    document.body.appendChild(customCursor);

    const mesa = document.getElementById('mesa');
    if (!mesa) return;

    mesa.addEventListener('mousemove', function (e) {
        customCursor.style.left = e.clientX + 'px';
        customCursor.style.top = e.clientY + 'px';
        customCursor.style.display = 'block';
    });
    mesa.addEventListener('mouseenter', function () {
        customCursor.style.display = 'block';
    });
    mesa.addEventListener('mouseleave', function () {
        customCursor.style.display = 'none';
    });
}
function getRandomTile() {
    let num = Math.floor(Math.random() * 9);
    return num.toString();
}

function setCarpincho() {
    if (gameOver) {
        return;
    }
    if (currCarpinchoTile) {
        currCarpinchoTile.innerHTML = "";
    }
    let Carpincho = document.createElement("img");
    Carpincho.src = "img/carpincho.png";

    let num = getRandomTile();
    if (currCarpinchoTile && currCarpinchoTile.id === num) {
        return;
    }
    currCarpinchoTile = document.getElementById(num);
    currCarpinchoTile.appendChild(Carpincho);
}

function setYacare() {
    if (gameOver) {
        return;
    }
    if (currYacareTile) {
        currYacareTile.innerHTML = "";
    }

    let Yacare = document.createElement("img");
    Yacare.src = "img/yacare.png";

    let num = getRandomTile();
    if (currCarpinchoTile && currCarpinchoTile.id === num) {
        return;
    }
    currYacareTile = document.getElementById(num);
    currYacareTile.appendChild(Yacare);
}

function selectTile() {
    if (this === currCarpinchoTile) {
        puntaje += 10;
        document.getElementById("puntaje").innerText = puntaje.toString();
        if (sonidoCarpincho) {
            sonidoCarpincho.currentTime = 0;
            sonidoCarpincho.play();
        }
    }
    else if (this === currYacareTile) {
        puntaje -= 10;
        document.getElementById("puntaje").innerText = puntaje.toString();
        if (sonidoYacare) {
            sonidoYacare.currentTime = 0;
            sonidoYacare.play();
        }
    }
}
