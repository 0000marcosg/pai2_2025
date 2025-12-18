
let preguntaInput, botonRespuesta, pRespuesta;

let audioFiles = {};
let EMOTIONS;
let respuestasAleatorias;
let expresionesUrsula;

function preload() {
  audioFiles = {
    inicial: loadSound('audio/inicial.mp3'),
    alegre: loadSound('audio/alegre.mp3'),
    interesante: loadSound('audio/interesante.mp3'),
    ignorando: loadSound('audio/ignorando.mp3'),
    triste: loadSound('audio/triste.mp3'),
    peligro: loadSound('audio/peligro.mp3'),
    estrella: loadSound('audio/estrella.mp3')
  };
}

// configuraciones de emociones 

function setup() {
  noCanvas();
  EMOTIONS = {
    triste: { id: 'ursula-triste' },
    peligro: { id: 'ursula-peligro' },
    alegre: { id: 'ursula-alegre' },
    interesante: { id: 'ursula-interesante' },
    ignorando: { id: 'ursula-ignorando' },
    inicial: { id: 'ursula-inicio' }
  };

 // respuestas aleatorias

  respuestasAleatorias = [
 "El futuro está indeciso, como vos. Y eso nunca es buena señal.", 
 "Dudo que estés preparado para las consecuencias. Pero bueno, algunos aprenden a los golpes.", 
 "La respuesta a tu pregunta viene con condiciones… y ninguna te va a gustar. Aceptalo igual, no tenés muchas opciones",
 "No lo creo, y menos con esa actitud. Ni la magia tiene tanta paciencia.", "Por algún motivo, los astros decidieron jugar a tu favor. Disfrutalo, antes de que se arrepientan.", 
 "Tu respuesta viene con condiciones… y ninguna te va a gustar. Aceptalo igual, no tenés muchas opciones.", "El destino duda, y cuando el destino duda, normalmente alguien termina llorando.", 
 "Buscate un psiquiatra",
  ];

 // respuesats por expreciones

  expresionesUrsula = {
    triste: [
      "El universo guardó silencio… y a veces eso es respuesta suficiente.",
       "Ojalá supiera ayudarte en esto", "[llora en silencio]", 
       "Mi esfera está en modo triste, luego te respondo", 
       "Ah… otra alma preguntando por algo que ya está perdido.", 
       "Preguntás buscando consuelo… pero lo único que hay es eco.",
       "He visto destinos más alegres… y todos terminaron igual.", 
       "Podría mentirte y decir que todo estará bien… pero no soy tan cruel.", 
       "Te juro que vi el futuro… y me dio ganas de abrazarte (y salir corriendo).", 
       "El destino ya lo decidió hace tiempo… solo te está mirando repetir el error.", 
       "El futuro suspiró. No suena prometedor.",
    ],
    peligro: [
      "Prepárate, porque el universo acaba de apostar en tu contra.", 
      "Cuidado con lo que pedís… algunas respuestas no saben volver.", 
      "Puede ser, aunque si insistís, no prometo que salgas ileso.", 
      "Pedís señales, pero si te las dieran, igual las ignorarías… como siempre.", 
      "Los cosmos no quieren contestar a eso.", "Te encanta preguntar por el destino… como si no lo estuvieras saboteando vos mismo.", 
      "[Sin cobertura cósmica]", "Las cartas sangran otra vez, me lavo las manos.", "Tené cuidado, mi cielo. Algunos finales llegan vestidos de oportunidad.", 
      "Dejá de insistir", "No… el fuego aún no te reclama.",
    ],
    alegre: [
     "Oh, mira quién decidió confiar en el destino… qué valiente.", 
     "Tu energía brilla tanto que hasta mis cartas pidieron lentes de sol.", 
     "¿Sabés qué? Me cae bien tu caos.", "Te espera un giro de suerte… o al menos un buen chisme del cosmos.", 
     "El humo dibuja tu destino… se ve hermoso. Aunque, bueno, el humo siempre se disipa.", 
     "¡Ay, pero qué lindo caos estás por vivir! Al menos va a tener estilo.", "A veces las respuestas correctas no llegan… porque el momento correcto no ha empezado aún.",
    "[cosmos: siguiente pregunta por favor]", "El universo te está mirando y dice: ‘ok, me caés bien’",
    ],
    interesante: [
      "El tiempo me mostró tu respuesta… luego pidió disculpas.", 
      "No todas las puertas deben abrirse… pero ya tocaste, ¿verdad?", 
      "Veo un cambio. No sé si es transformación o colapso, pero algo explota, seguro.", 
      "La esfera me mostró tu destino, y por un segundo, pensé que estábamos en modo comedia.", 
      "El universo habló. No entendí todo, pero la risa al final fue bastante clara.", 
      "Algo te espera más adelante… y no sé si te va a abrazar o a empujar por las escaleras.", 
      "Veo posibilidades infinitas… y vos, eligiendo justo la peor con convicción admirable.",
    ],
    ignorando: [
      "¿Es en serio que me vas a preguntar eso?", 
      "¿Esa es tu pregunta? Qué ternura.", 
      "Mm… interesante. Aunque no tanto como creés.", 
      "¿Otra vez con eso? El universo ya archivó ese tema.", 
      "Esa energía tuya… tan insistente. Tan fácil de ignorar.", 
      "Ay, cielo, tus dudas y yo ya nos conocemos. Y ninguna de las dos cambió.", 
      "Lo sabrás cuando te importe menos. O nunca, depende del día.", 
      "[cerrado por exceso de preguntas @#$%^&*]", "Te juro que esa pregunta sonó mejor en tu cabeza.", 
      "No me molestes, es mi hora de comer >:(", "Volvé más tarde, cuando a los cosmos les interese tu pregunta", 
      "Transferime 200 pesos más, y tal vez te lo conteste."
    ]
  };

preguntaInput = select("#preguntaInput");
botonRespuesta = select("#botonRespuesta");
botonRespuesta.mousePressed(mostrarRespuestaCompleta);
pRespuesta = select("#respuestaTexto");


// enter para responder

  window.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && preguntaInput.value().trim() !== "") {
      mostrarRespuestaCompleta();
      e.preventDefault();
    }
  });
  setUrsulaEmotion(EMOTIONS.inicial.id);
  reproducirSonido("inicial");
}

function draw() {
  
}

// estado inicial 

function setUrsulaEmotion(emotionId) {
  const allExpressions = selectAll(".expresion");
  allExpressions.forEach((el) => el.removeClass("visible"));
  select("#" + emotionId)?.addClass("visible");
}

function randomFrom(arr) {
  return arr[int(random(arr.length))];
}

// pausar todos
function reproducirSonido(clave) {
  for (let k in audioFiles) {
    let s = audioFiles[k];
    s.stop();
  }

// reproducir seleccionado
  if (audioFiles[clave]) audioFiles[clave].play();
}


function mostrarRespuestaCompleta() {
  const pregunta = preguntaInput.value().trim();
  let texto = "";

  if (pregunta === "") {
    texto = "Habla, criatura del drama.";
    setUrsulaEmotion(EMOTIONS.inicial.id);
    reproducirSonido("estrella");

  } else {
    if (random() < 0.7) {
      const claves = Object.keys(expresionesUrsula);
      const clave = randomFrom(claves);
      texto = randomFrom(expresionesUrsula[clave]);

      setUrsulaEmotion(EMOTIONS[clave].id);
      reproducirSonido(clave);

    } else {
      texto = randomFrom(respuestasAleatorias);
      setUrsulaEmotion(EMOTIONS.inicial.id);
      reproducirSonido("inicial");
    }
  }

  pRespuesta.html(texto);
  preguntaInput.value("");
}