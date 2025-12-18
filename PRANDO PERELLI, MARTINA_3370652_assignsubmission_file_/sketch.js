let moscas = [];
let moscasMatadas = 0;
let cantidadMoscas = 1;
let maxMoscas = 10;
let tiempo = 0;
let escalaMancha = 40;
let buzz, splat;
let delayNuevaMosca = 100;
let contadordiv;

function preload() {
    buzz = loadSound("audio/zumbido.mp3");
    splat = loadSound("audio/splat.mp3");
    sonidoagua = loadSound("audio/splash.mp3")
}

function setup() {
    noCanvas();
    buzz.setVolume(0.2);
    buzz.loop();
    ajustarAlturaMoscasContainer(); // PARA ESTA FUNCIÓN CAIMOS EN EL LADO OSCURO Y LE PEDIMOS AYUDA A GEMINI

    /* contador */
    contadordiv = select("#contador");
    actualizarContador();

     /* Crear varias moscas al inicio */
    for (let i = 0; i < 10; i++) { 
        crearMosca();
    }
}

 /* reiniciar contador */
function actualizarContador() {
    contadordiv.html("Moscas muertas: " + moscasMatadas);
}

    /* AJUSTE DE LAS MOSCAS PORQUE SE MOVIAN SOLO POR LA VENTANA EN LUGAR DE LA PÀGINA */
function ajustarAlturaMoscasContainer() {
    const container = document.getElementById("moscas-container");
    /* Establece la altura del contenedor al scrollHeight del body */
    container.style.height = document.body.scrollHeight + "px";
}
    /*  LÓGICA DE LA POSICIÓN */
function windowResized() {
    ajustarAlturaMoscasContainer();
}

function draw() {
    tiempo++;

    /* Cada cierto tiempo agrandar un poco las manchas */
        /* 1500 frames (~25s) */
    if (tiempo % 1500 === 0) {
        escalaMancha += 15;
        console.log("Tamaño de manchas ahora:", escalaMancha);
    }

    
        /* MOVIMIENTO MOSCAS */
    moscas.forEach((m) => {
        m.x += (m.tx - m.x) * 0.02;
        m.y += (m.ty - m.y) * 0.02;
        

        /* DIRECCIÓN EN LA QUE ROTA */
        let ang = atan2(m.ty - m.y, m.tx - m.x);
        let grados = degrees(ang);

        /* REFLEJAR */
        let escalaX = (m.tx < m.x) ? -1 : 1;

        /* "ALETEO" */
        let vibra = sin(frameCount * 0.5) * 3;

        /* ROTACIÓN */
        m.div.position(m.x, m.y);
        m.div.style("transform", `translateY(${vibra}px) rotate(${grados}deg) scale(${escalaX}, 1)`);

        if (dist(m.x, m.y, m.tx, m.ty) < 8) {
            nuevaMeta(m);
        }
    });
}

    /* CREAR MOSCA */
function crearMosca() {
    let d = createDiv();
    d.addClass("mosca");
    d.style("z-index", "150"); // estaba teniendo el problema de que las manchas se superponían a la mosca y con esto se arreglo

    /* SPAWN */
    let lado = random() < 0.5 ? "izq" : "der";
    let startX = lado === "izq" ? -100 : windowWidth + 100;
    let alturaContenido = document.body.scrollHeight; 
    let startY = random(alturaContenido - 60);

    /* MOVIMIENTO INICIAL */
    let m = {
        div: d,
        x: startX,
        y: startY,
        tx: random(50, windowWidth - 100),
        ty: random(50, alturaContenido - 100)
    };

    d.position(m.x, m.y);
    d.mousePressed(() => matarMosca(m));
    moscas.push(m);
}

    /* MOVIMIENTO CONSTANTE */
function nuevaMeta(m) {
    let alturaContenido = document.body.scrollHeight;
    m.tx = random(40, windowWidth - 100);
    m.ty = random(40, alturaContenido - 100);
}

    /* MATAR MOSCA */
function matarMosca(m) {
    splat.play();

        /* RANDOM */
    let id = floor(random(1, 4));
    let textura = `texturas/mancha-${id}.png`;

    let size = random(escalaMancha - 10, escalaMancha + 80);
    let rotacion = random(0, 360);

        /* CREAR MANCHA */
    let mancha = createDiv();
    mancha.addClass("mancha");
    mancha.size(size, size);
    mancha.position(m.x, m.y);

        /* TEXTURA */
    mancha.style("background-image", `url(${textura})`);
    mancha.style("background-size", "cover");
    mancha.style("background-position", "center");
    mancha.style("transform", `rotate(${rotacion}deg)`);
    mancha.style("z-index", "140");
    mancha.style("opacity", "0");
    mancha.style("transition", "opacity 0.2s ease-out");

        /* FADE-IN */
    setTimeout(() => mancha.style("opacity", "0.8"), 10);

        /* CHAU MOSCAS */
    m.div.remove();
    moscas = moscas.filter((mo) => mo !== m);

    /* contador */
    moscasMatadas++;
    actualizarContador();

    if (moscasMatadas % 4 === 0) { 
        cantidadMoscas++;
    }

    setTimeout(() => {
        for (let i = 0; i < cantidadMoscas; i++) {
            if (moscas.length < maxMoscas) {
                crearMosca();
            }
        }
    }, delayNuevaMosca * 45);
}

/* DESORDENAR TEXTO CUANDO PASA EL AGUA */
function desordenarTexto() {
  const contenido = document.querySelector("#contenido");
  const bloques = contenido.querySelectorAll("p, h2, h3");

    bloques.forEach(bloque => {
    const textoOriginal = bloque.textContent;
    const contenedor = document.createElement("span");

    for (let i = 0; i < textoOriginal.length; i++) {
      const letra = textoOriginal[i];

      const spanLetra = document.createElement("span");
      spanLetra.classList.add("letra");
      spanLetra.textContent = letra;

      spanLetra.dataset.original = "true";

      contenedor.appendChild(spanLetra);
    }

    bloque.replaceChild(contenedor, bloque.firstChild);
  });

  const letras = document.querySelectorAll(".letra");
  letras.forEach(letra => {
    const dx = (Math.random() * 80) - 40;
    const dy = (Math.random() * 50) - 25;
    const rot = (Math.random() * 40) - 20;
    letra.style.transform = `translate(${dx}px, ${dy}px) rotate(${rot}deg)`;
  });


  setTimeout(() => {
    letras.forEach(letra => {
      letra.style.transform = "translate(0px, 0px) rotate(0deg)";
    });
  }, 2000);

}function normalizarTexto() {
  const contenido = document.querySelector("#contenido");
  const textos = contenido.querySelectorAll("p, h2, h3");

  textos.forEach(el => {
    el.innerHTML = el.textContent;
  });
}



/* EFECTO AGUA LIMPIADORA */
document.getElementById("imagen-estanque").addEventListener("click", () => {
    let aguadiv = document.getElementById("agua");
    aguadiv.classList.add("activo");

    sonidoagua.setVolume(0.6);
    sonidoagua.stop();
    sonidoagua.play();

    /* Desordenar texto */
    desordenarTexto();

    // LIMPIEZA
    let manchas = document.querySelectorAll(".mancha");
    manchas.forEach(m => {
        m.style.transition = "opacity 1s ease-out";
        m.style.opacity = "0";
        setTimeout(() => m.remove(), 1000);
    });

    /* Reiniciar contador */
    moscasMatadas = 0;
    actualizarContador();

    // BAJADA DEL AGUA
    setTimeout(() => {
        normalizarTexto();
        agua.classList.remove("activo");
    }, 3000);
});