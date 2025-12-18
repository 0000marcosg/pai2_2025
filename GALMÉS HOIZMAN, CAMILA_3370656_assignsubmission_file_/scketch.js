/*hay al algunas cosas q no vimos en clase porque nos tuvimos que juntar con un amigo 
programador de cami (jeipi) para q nos explique un par de cosas q no pudimos hacer,
sobre todo la parte de arrastrar objetos porque no era nada que ver a como nosotros
pensabamos. le debemos la vida¡*/

/*para verlo en responsive, hay que achicar la ventana, ya que al darle en 
inspeccionar, deja de andar el mouse como tal y te lo toma como un "dedo"
cosa que no sirve con la logica que usamos */

let sonido;
let sonidoFin;
let sonidoTortuga;
let fin;
let clasesPosibles = ['estampilla1', 'estampilla2', 'estampilla3'];
let yaSeCreoFin = false;

CrearBichosRandom();

function setup() {
    noCanvas()
    getElementeByClass("pez")?.forEach(element => {
        select("#" + element.id).position(random(60, windowWidth) - 60, random(60, windowHeight) - 60);
    });
    getElementeByClass("tortuga")?.forEach(element => {
        select("#" + element.id).position(random(60, windowWidth) - 60, random(60, windowHeight) - 60);
    });

    /*sonidos */
    sonido = loadSound('sound/salpicadura1.mp3');
    sonidoFin = loadSound('sound/pezsaltando.mp3');
    sonidoTortuga = loadSound('sound/sneaky-turtle.mp3');
    sonidoFin.setVolume(2);
}

// Obtener elementos por clase
function getElementeByClass(className) {
    return document.getElementsByClassName(className);
}

/*----------------------------------------
Activar arrastre en cada animal
----------------------------------------*/
getElementeByClass("pez")?.forEach(element => dragElement(element));
getElementeByClass("tortuga")?.forEach(element => dragElement(element));

function dragElement(elmnt) {
    let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
    const mitadPantalla = window.innerWidth / 2;

    document.getElementById(elmnt.id).onmousedown = dragMouseDown;

    /*mover con el mouse, activa el arrastre
    en si cuando agarras y cuando soltas */
    function dragMouseDown(e) {
        e.preventDefault();
        pos3 = e.clientX;
        pos4 = e.clientY;
        document.onmouseup = closeDragElement;
        document.onmousemove = elementDrag;
    }

    /*calcula cuanto se mueve el mouse¡¡ */
    function elementDrag(e) {
        e.preventDefault();
        pos1 = pos3 - e.clientX;
        pos2 = pos4 - e.clientY;
        pos3 = e.clientX;
        pos4 = e.clientY;
        elmnt.style.top = (elmnt.offsetTop - pos2) + "px";
        elmnt.style.left = (elmnt.offsetLeft - pos1) + "px";
    }


    function closeDragElement() {
        document.onmouseup = null;
        document.onmousemove = null;

        /*Cuando termina de arrastrar, verificar posiciones*/
        verificarAnimales();
    }
}

/* ----------------------------------
    GENERAR CANTIDAD DE BICHOS RANDOM
---------------------------------- */
function CrearBichosRandom() {
    const cantidadDeBichos = Math.floor(Math.random() * 17) + 1;
    //genera numero random. +1 para q siempre se genere al menos uno
    for (let index = 0; index < cantidadDeBichos; index++) {
        document.getElementById("container").appendChild(darVidaAlAnimal("tortuga", index));
        document.getElementById("container").appendChild(darVidaAlAnimal("pez", index));
    }

    function darVidaAlAnimal(tipo, index) {
        let element = document.createElement("div");
        element.classList.add(tipo);
        element.setAttribute("id", tipo + index);
        return element;
    }
}

/* ----------------------------------
    Verificar si todos están en su lado
---------------------------------- */
function verificarAnimales() {
    const mitad = window.innerWidth / 2;
    const tortugas = [...document.getElementsByClassName("tortuga")];
    const peces = [...document.getElementsByClassName("pez")];

    const todasTortugasOK = tortugas.every(t => t.offsetLeft < mitad);
    const todosPecesOK = peces.every(p => p.offsetLeft >= mitad);


    /*crear un div para avisarte q moviste todo bien
    y que puedas tocar para que se reinicie */
    if (todasTortugasOK && todosPecesOK && !yaSeCreoFin) {


        fin = createElement('div');
        fin.addClass('final');

        let claseRandom = random(clasesPosibles);
        fin.addClass(claseRandom);

        fin.parent('container');

        if (claseRandom === 'estampilla2') {
            sonidoTortuga.play();
        } else {
            sonidoFin.play();
        }
        //sonido para cuando se crea el div
        fin.mousePressed(reiniciar);

        yaSeCreoFin = true;
    }
}


function reiniciar() {
    location.reload();
}

function mousePressed() {
    sonido.play();
}
