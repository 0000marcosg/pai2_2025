// variables y carga de sonidos
let estiloActual = 0;
let animando = false;
let resultados = [];
let rachaActual = 0;
let sonidoPalanca;
let sonidoWin;
function preload() {
    sonidoPalanca = loadSound('sonidos/sonidocaja.mp3');
    sonidoWin = loadSound('sonidos/ganar.mp3');
}

// colores de los estilos 
const estilos = [
    {
        nombre: "clasico",
        colorMaquina: "linear-gradient(180deg, #1f154aff, #ca6ebbff)",
        colorContador: "linear-gradient(180deg, #6A0DAD, #9C27B0)",
        colorBoton: "linear-gradient(180deg, #665b15ff, #FFA500)",
        colorMarco: "#1f154a7b",
        colorItem: "#FFFFFF",
        colorWin: "#fede2ade",
        imgEstiloFondo: "items/clasico_estilo.jpg",
        imgItems: [
            "url('items/clasico1.jpeg')",
            "url('items/clasico2.jpeg')",
            "url('items/clasico3.jpeg')",
        ]
    },
    {
        nombre: "estanque",
        colorMaquina: "linear-gradient(180deg, #145421ff, #5fe0e7ff)",
        colorContador: "linear-gradient(180deg, #4c71a8, #3f50b5)",
        colorBoton: "linear-gradient(180deg, #cb0ff1ff, #8b0dd4ff)",
        colorMarco: "#14542185",
        colorItem: "#f9f9f9",
        colorWin: "#db81ffcb",
        imgEstiloFondo: "items/estanque_estilo.jfif",
        imgItems: [
            "url('items/estanque1.jpeg')",
            "url('items/estanque2.jpeg')",
            "url('items/estanque3.jpeg')",
        ]
    },
    {
        nombre: "facultad",
        colorMaquina: "linear-gradient(180deg, #732d2d, #a84c32)",
        colorContador: "linear-gradient(180deg, #4ca852ff, #1d7a36ff)",
        colorBoton: "linear-gradient(180deg, #f1c40f, #d4ac0d)",
        colorMarco: "#732d2d",
        colorItem: "#f9f9f9",
        colorWin: "#fede2ade",
        imgEstiloFondo: "items/facultad_estilo.jpeg",
        imgItems: [
            "url('items/facultad1.jpeg')",
            "url('items/facultad2.jpeg')",
            "url('items/facultad3.jpeg')",
        ]
    }
];

function aplicarEstilo(estilo) {
    const root = document.documentElement;

    root.style.setProperty('--color-maquina', estilo.colorMaquina);
    root.style.setProperty('--color-contador', estilo.colorContador);
    root.style.setProperty('--color-boton', estilo.colorBoton);
    root.style.setProperty('--color-marco', estilo.colorMarco);
    root.style.setProperty('--color-item', estilo.colorItem);

    const estiloBox = document.getElementById("estilo");
    estiloBox.style.backgroundImage = `url('${estilo.imgEstiloFondo}')`;
    estiloBox.style.backgroundSize = "250%";
    estiloBox.style.backgroundPosition = "center";
    document.getElementById("textoWin").textContent = "";

    document.querySelectorAll('.item').forEach((el, i) => {
        if (estilo.imgItems[i]) {
            const ruta = estilo.imgItems[i].replace(/^url\(['"]?/, '').replace(/['"]?\)$/, '');
            el.style.backgroundImage = `url('${ruta}')`;
            el.style.backgroundSize = "cover";
        }
    });
}
// aplicar estilo
function setup() {
    noCanvas();
    aplicarEstilo(estilos[0]);

    document.getElementById("boton").addEventListener("click", () => {
        if (animando) return;

        estiloActual = (estiloActual + 1) % estilos.length;
        aplicarEstilo(estilos[estiloActual]);
    });
}

// contador y variable para puntos de racha
let puntosRacha = 0;
let contador = 1000;
const contadorElement = document.getElementById('contador');
contadorElement.textContent = contador;

function sumarContadorAnimado(cantidad) {
    const valorFinal = contador + cantidad;
    const incremento = Math.ceil(Math.abs(cantidad) / 30) * Math.sign(cantidad);

    const anim = setInterval(() => {
        contador += incremento;
        if ((incremento > 0 && contador >= valorFinal) ||
            (incremento < 0 && contador <= valorFinal)) {
            contador = valorFinal;
            clearInterval(anim);
        }
        contadorElement.textContent = contador;
    }, 20);
}

// animación movimiento slot 
function iniciarAnimacion() {
    const items = document.querySelectorAll('.item');
    resultados = [];

    items.forEach((item, index) => {
        item.style.opacity = 0;
        item.style.animation = `girar 1.2s forwards`;

        setTimeout(() => {
            const randomIndex = Math.floor(Math.random() * estilos[estiloActual].imgItems.length);
            const imagen = estilos[estiloActual].imgItems[randomIndex];
            const limpia = imagen.replace(/^url\(['"]?/, '').replace(/['"]?\)$/, ''); 

            item.style.backgroundImage = `url('${limpia}')`;
            item.style.opacity = 1;

            resultados[index] = limpia; 
        }, 200);

        setTimeout(() => {
            item.style.animation = `girar-back 1s forwards`;
        }, 1200);
    });
}

function lanzarConfeti() {
    for (let i = 0; i < 40; i++) { // cantidad de confeti
        const papelito = document.createElement("div");
        papelito.classList.add("confeti");
        const posicionX = Math.random() * window.innerWidth;
        const posicionY = Math.random() * window.innerHeight * 0.8; 

        papelito.style.left = posicionX + "px";
        papelito.style.top = posicionY + "px";
        papelito.style.backgroundColor = "hsl(" + (Math.random() * 360) + ", 100%, 50%)";

        document.body.appendChild(papelito);
        setTimeout(() => papelito.remove(), 2000);
    }
}

// Palanca animación, luz y sonido 
const bola = document.querySelector('#palanca .bola');
const maquina = document.getElementById('maquina');

bola.addEventListener("click", () => {
    if (animando) return;
    animando = true;
    sonidoPalanca.play();

    bola.classList.add("mover");
    setTimeout(() => bola.classList.remove("mover"), 500);
    maquina.classList.add("luz");
    setTimeout(() => maquina.classList.remove("luz"), 2000);

    iniciarAnimacion();

    // Condición para ganar: sonido, puntos y racha 
    setTimeout(() => {
        const iguales = resultados.length === 3 && resultados[0] === resultados[1] && resultados[1] === resultados[2];

        if (iguales) {
            rachaActual++; // Aumenta la racha 
            sumarContadorAnimado(500); 
            contadorElement.textContent = contador; 
            document.getElementById("racha").textContent = `Racha: ${rachaActual}`; 
            const textoWin = document.getElementById("textoWin");
            textoWin.textContent = `WIN ${500}`; // Cartel de victoria

            lanzarConfeti();
            sonidoWin.play();

            // Vibración
            maquina.classList.add("shake");
            setTimeout(() => maquina.classList.remove("shake"), 1000);

            // Luces
            maquina.classList.add("winLuz");
            setTimeout(() => maquina.classList.remove("winLuz"), 2000); // Elimina la clase después de 2 segundos
        } else {
            rachaActual = 0; // Reinicia la racha
            sumarContadorAnimado(-100);
            contadorElement.textContent = contador; 
            document.getElementById("racha").textContent = `Racha: ${rachaActual}`; 
            document.getElementById("textoWin").textContent = ""; // Borra el mensaje si no hay coincidencia
        }

        animando = false;

    }, 2200); 
});   