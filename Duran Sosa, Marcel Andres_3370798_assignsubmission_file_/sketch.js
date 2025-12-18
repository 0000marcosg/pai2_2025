/////////////////* audios y volumen
let drums
let bass
let rythm
let vdrums = 0
let vbass = 0
let vrythm = 1
let sdrums = 0
let srythm = 0
let sbass = 0

let drums1
let rythm1
let bass1

let drums2
let rythm2
let bass2

let drums3
let rythm3
let bass3

/////////////////* efectos de sonido
let efecto1
let efecto2
let efecto3
let efecto4
let efecto5
let efecto6
let efecto7
let efecto8

/////////////////* discos y drag
let rate = 1
let mdrag = 0
let mdrag2 = 0
let giro = 0
let giro2 = 0

/////////////////* variables filtros audio  
let filtrolowpass
let filtrohighpass
let distortion
let reverb
let lowpassactivado = 0
let highpassactivado = 0
let distortionactivado = 0
let reverbactivado = 0



/////////////////* variables Selector Colores
let color1 = 1
let color2 = 1

/////////////////* VUMETRO
let vum1
let vum2
let vum3

/////////////////* Creditos artista
let creditos

/////////////////* FADERS
let nuevapos




///////////////////////////*SETUP //////////////////////////////////////////////////////////////////////////////////////




function setup() {

  /////////////////* Cortinas inicio
  select('#bstart').mousePressed(abrirCortina);



  /////////////////* play music  

  drums1 = loadSound('sonidos/rojo drums.mp3');
  rythm1 = loadSound('sonidos/rojo piano.mp3');
  bass1 = loadSound('sonidos/rojo bass.mp3');

  drums2 = loadSound('sonidos/azul drums.mp3');
  rythm2 = loadSound('sonidos/azul piano.mp3');
  bass2 = loadSound('sonidos/azul bass.mp3');

  drums3 = loadSound('sonidos/verde drums.mp3');
  rythm3 = loadSound('sonidos/verde piano.mp3');
  bass3 = loadSound('sonidos/verde bass.mp3');

  drums = drums1;
  rythm = rythm1;
  bass = bass1;

  drums.setVolume(vdrums);
  bass.setVolume(vbass);
  rythm.setVolume(vrythm);

  efecto1 = loadSound('sonidos/efecto1.mp3')
  efecto2 = loadSound('sonidos/efecto2.mp3')
  efecto3 = loadSound('sonidos/efecto3.mp3')
  efecto4 = loadSound('sonidos/efecto4.mp3')
  efecto5 = loadSound('sonidos/efecto5.mp3')
  efecto6 = loadSound('sonidos/efecto6.mp3')
  efecto7 = loadSound('sonidos/efecto7.mp3')
  efecto8 = loadSound('sonidos/efecto8.mp3')


  /////////////////* Botones  play Mute y SOLO

  select('#play').mousePressed(sonidostart);



  select('#bc1').mousePressed(muteDrums);
  select('#bc2').mousePressed(muteRythm);
  select('#bc3').mousePressed(muteBass);

  select('#bc3').addClass('botcmute');
  select('#bc1').addClass('botcmute');

  select('#bc4').mousePressed(soloDrums);
  select('#bc5').mousePressed(soloRythm);
  select('#bc6').mousePressed(soloBass);




  /////////////////* Discos  
  select('#d1').mousePressed(pressedDrag);  
  select('#d2').mousePressed(pDrag);
  select('#cont').mouseReleased(releaseAll);




  /////////////////* Filtros  

  filtrolowpass = new p5.LowPass();
  filtrohighpass = new p5.HighPass();
  distortion = new p5.Distortion();
  reverb = new p5.Reverb();


  filtrolowpass.freq(210);

  filtrohighpass.freq(1200);

  distortion.amp(3);
  distortion.set(0.004);
  distortion.drywet(0.6);

  reverb.set(3.5, 3.0);




  select('#b1').mousePressed(filtro1);
  select('#b4').mousePressed(filtro2);
  select('#b9').mousePressed(filtro3);
  select('#b12').mousePressed(filtro4);



  /////////////////* Botones Efectos sonidos

  select('#b2').mousePressed(efectoSonido1);
  select('#b3').mousePressed(efectoSonido2);
  select('#b5').mousePressed(efectoSonido3);
  select('#b6').mousePressed(efectoSonido4);
  select('#b7').mousePressed(efectoSonido5);
  select('#b8').mousePressed(efectoSonido6);
  select('#b10').mousePressed(efectoSonido7);
  select('#b11').mousePressed(efectoSonido8);


  /////////////////* Botones Selector Colores

  select('#p1').mousePressed(moverPote);
  select('#p2').mousePressed(moverPote2);



  /////////////////* VUMETRO
  vum1 = new p5.Amplitude();
  vum1.setInput(drums);

  vum2 = new p5.Amplitude();
  vum2.setInput(rythm);

  vum3 = new p5.Amplitude();
  vum3.setInput(bass);


  /////////////////* DISPLAY CREDITOS MUSICA

  creditos = createElement('p', 'You Know Me - Jeremy Black');
  creditos.parent('seccen');
  creditos.addClass('textocreditos');
}





///////////////////////////* DRAW ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////



function draw() {

  /////////////////* VUMETRO DRAW
  select('#v1').style('height', vum1.getLevel() * 188 + 'px');
  select('#v2').style('height', vum2.getLevel() * 188 + 'px');
  select('#v3').style('height', vum3.getLevel() * 188 + 'px');


  /////////////////* Disco 1 rate  draw
  if (mdrag == 1) {
    giro = mouseY - pmouseY;
    rate = rate + giro * -0.001;
    rate = constrain(rate, 0.01, 1.5);
    select('#d1').addClass('discodrag');
  } else {
    rate = 1;
    select('#d1').removeClass('discodrag');
  }
  drums.rate(rate);
  bass.rate(rate);
  rythm.rate(rate);


  /////////////////* Disco 2 blend draw
  if (mdrag2 == 1) {
    giro2 = mouseX - pmouseX;
    rate = rate + giro2 * -0.00055;
    rate = constrain(rate, 0.4, 1.38);
    select('#d2').addClass('discodrag');
  } else {
    select('#d2').removeClass('discodrag');
  }
  drums.rate(rate);
  bass.rate(rate);
  rythm.rate(rate);


  /////////////////* Boton play y stop aparece solo si se termina la musica
  if (rythm.isPlaying()) {
    select('#play').style("display", "none");
    select('#disckeando').style("display", "flex");
  } else {
    select('#play').style("display", "flex");
    select('#disckeando').style("display", "none");
  }



  /////////////////* GIRO DISCOS 1 y 2 con la musica

  if (rythm.isPlaying()) {
    select('#cengiro1').addClass('centrogiro');
    select('#cengiro2').addClass('centrogiro');
  } else {
    select('#cengiro1').removeClass('centrogiro');
    select('#cengiro2').removeClass('centrogiro');
  }
}




///////////////////////////* FUNCTIONS //////////////////////////////////////////////////







/////////////////* Functions potes deslizables 

function moverPote() {
  nuevapos = random(1, 100);
  select('#p1').style('top', nuevapos + 'px');
  cambiarColor1();
}


function moverPote2() {
  nuevapos = random(1, 100);
  select('#p2').style('top', nuevapos + 'px');
  cambiarColor2();
}



function cambiarColor1() {
  color1 = color1 + 1;
  if (color1 > 3) {
    color1 = 1;
  }

  if (color1 == 1) {
    select('#disp1').addClass('crojo');
    select('#disp1').removeClass('cazul');
    select('#disp1').removeClass('cverde');
  }

  if (color1 == 2) {
    select('#disp1').addClass('cazul');
    select('#disp1').removeClass('crojo');
    select('#disp1').removeClass('cverde');
  }

  if (color1 == 3) {
    select('#disp1').addClass('cverde');
    select('#disp1').removeClass('cazul');
    select('#disp1').removeClass('crojo');
  }
  cambioAudio();
}


function cambiarColor2() {
  color2 = color2 + 1;
  if (color2 > 3) {
    color2 = 1;
  }

  if (color2 == 1) {
    select('#disp2').addClass('crojo');
    select('#disp2').removeClass('cazul');
    select('#disp2').removeClass('cverde');
  }

  if (color2 == 2) {
    select('#disp2').addClass('cazul');
    select('#disp2').removeClass('crojo');
    select('#disp2').removeClass('cverde');
  }

  if (color2 == 3) {
    select('#disp2').addClass('cverde');
    select('#disp2').removeClass('cazul');
    select('#disp2').removeClass('crojo');
  }
  cambioAudio();
}


/////////////////* Functions Cambia audio y colores de las luces 

function cambioAudio() {
  if (color1 == color2) {
    if (color1 == 1) {
      select('#ban2').addClass('brojo');
      select('#ban2').removeClass('bazul');
      select('#ban2').removeClass('bverde');
      select('#cendi1').removeClass('azuldisco');
      select('#cendi1').removeClass('verdedisco');
      select('#cendi2').removeClass('azuldisco');
      select('#cendi2').removeClass('verdedisco');
      drums.stop(); bass.stop(); rythm.stop();
      drums = drums1; rythm = rythm1; bass = bass1;
      Vumetro();
      controlVolumen();
      drums.play(); bass.play(); rythm.play();
      creditos.html('You Know Me - Jeremy Black');
      Ruteo();
    }
  }

  if (color1 == color2) {
    if (color1 == 2) {
      select('#ban2').addClass('bazul');
      select('#ban2').removeClass('brojo');
      select('#ban2').removeClass('bverde');
      select('#cendi1').addClass('azuldisco');
      select('#cendi2').addClass('azuldisco');
      select('#cendi1').removeClass('verdedisco');
      select('#cendi2').removeClass('verdedisco');
      drums.stop(); bass.stop(); rythm.stop();
      drums = drums2; rythm = rythm2; bass = bass2;
      Vumetro();
      controlVolumen();
      drums.play(); bass.play(); rythm.play();
      creditos.html('Rate The Rizz - The Soundlings');
      Ruteo();
    }
  }

  if (color1 == color2) {
    if (color1 == 3) {
      select('#ban2').addClass('bverde');
      select('#ban2').removeClass('brojo');
      select('#ban2').removeClass('bazul');
      select('#cendi1').addClass('verdedisco');
      select('#cendi1').removeClass('azuldisco');
      select('#cendi2').addClass('verdedisco');
      select('#cendi1').removeClass('azuldisco');
      drums.stop(); bass.stop(); rythm.stop();
      drums = drums3; rythm = rythm3; bass = bass3;
      Vumetro();
      controlVolumen();
      drums.play(); bass.play(); rythm.play();
      creditos.html('Drum Or Bass - Ryan Stasik');
      Ruteo();
    }
  }
}






/////////////////* Functions Cortinas Inicio
function abrirCortina() {
  select('#izquierda').addClass('abrir');
  select('#derecha').addClass('abrir');
  select('#bstart').style("display", "none");
  drums.play();
  bass.play();
  rythm.play();
}




/////////////////* Function boton play/stop (aparece solo si la musica termina)

function sonidostart() {
  if (rythm.isPlaying()) {
    drums.stop();
    bass.stop();
    rythm.stop();
    select('#ban2').removeClass('bazul');
    select('#ban2').removeClass('bverde');
    select('#ban2').removeClass('brojo');
  } else {
    drums.play();
    bass.play();
    rythm.play();
  }
}


/////////////////* Function play/stop al presionar barra espaciadora

function keyPressed() {
  if (key == ' ') {
    if (rythm.isPlaying()) {
      drums.stop();
      bass.stop();
      rythm.stop();
    } else {
      drums.play();
      bass.play();
      rythm.play();
    }
  }
}



/////////////////* Functions Filtros

function filtro1() {
  if (lowpassactivado == 1) {
    lowpassactivado = 0;
    Ruteo();
    select('#b1').removeClass('botfiltro');
  } else {
    lowpassactivado = 1;
    Ruteo();
    select('#b1').addClass('botfiltro');
  }
}


function filtro2() {
  if (highpassactivado == 1) {
    highpassactivado = 0;
    Ruteo();
    select('#b4').removeClass('botfiltro2');
  } else {
    highpassactivado = 1;
    Ruteo();
    select('#b4').addClass('botfiltro2');
  }
}


function filtro3() {
  if (distortionactivado == 1) {
    distortionactivado = 0;
    Ruteo();
    select('#b9').removeClass('botfiltro');
  } else {
    distortionactivado = 1;
    Ruteo();
    select('#b9').addClass('botfiltro');
  }
}



function filtro4() {
  if (reverbactivado == 1) {
    reverbactivado = 0;
    Ruteo();
    select('#b12').removeClass('botfiltro2');
  } else {
    reverbactivado = 1;
    reverb.drywet(0.4);
    Ruteo();
    select('#b12').addClass('botfiltro2');
  }
}


/////////////////* RUTEO FILTROS 

function Ruteo() {
  drums.disconnect();
  bass.disconnect();
  rythm.disconnect();

  if (lowpassactivado + highpassactivado + distortionactivado + reverbactivado == 0) {
    drums.connect();
    bass.connect();
    rythm.connect();
  }

  if (lowpassactivado) {
    drums.connect(filtrolowpass);
    bass.connect(filtrolowpass);
    rythm.connect(filtrolowpass);
  }

  if (highpassactivado) {
    drums.connect(filtrohighpass);
    bass.connect(filtrohighpass);
    rythm.connect(filtrohighpass);
  }

  if (distortionactivado) {
    drums.connect(distortion);
    bass.connect(distortion);
    rythm.connect(distortion);
  }

  if (reverbactivado) {
    drums.connect(reverb);
    bass.connect(reverb);
    rythm.connect(reverb);
  }
  Vumetro();
}


/////////////////* DISCOS

function pressedDrag() {
  mdrag = 1;
}

function pDrag() {
  mdrag2 = 1;
}

function releaseAll() {
  mdrag = 0;
  mdrag2 = 0;
  rate = 1;
  select('#d1').removeClass('discodrag');
  select('#d2').removeClass('discodrag');
}




/////////////////* botones MUTE   

function muteDrums() {
  if (vdrums == 1) {
    vdrums = 0;
  }
  else {
    vdrums = 1;
  }
  controlVolumen();

  if (vdrums == 0) {
    select('#bc1').addClass('botcmute');
  } else {
    select('#bc1').removeClass('botcmute');
  }
}

function muteBass() {
  if (vbass == 1) {
    vbass = 0;
  }
  else {
    vbass = 1;
  }
  controlVolumen();

  if (vbass == 0) {
    select('#bc3').addClass('botcmute');
  } else {
    select('#bc3').removeClass('botcmute');
  }
}

function muteRythm() {
  if (vrythm == 1) {
    vrythm = 0;
  }
  else {
    vrythm = 1;
  }
  controlVolumen();

  if (vrythm == 0) {
    select('#bc2').addClass('botcmute');
  } else {
    select('#bc2').removeClass('botcmute');
  }
}



/////////////////* botones SOLO

function soloDrums() {
  if (sdrums == 1) {
    sdrums = 0;
  } else {
    sdrums = 1;
  }
  controlVolumen();

  if (sdrums == 1) {
    select('#bc4').addClass('botcsolo');
  } else {
    select('#bc4').removeClass('botcsolo');
  }
}

function soloBass() {
  if (sbass == 1) {
    sbass = 0;
  } else {
    sbass = 1;
  }
  controlVolumen();

  if (sbass == 1) {
    select('#bc6').addClass('botcsolo');
  } else {
    select('#bc6').removeClass('botcsolo');
  }
}

function soloRythm() {
  if (srythm == 1) {
    srythm = 0;
  } else {
    srythm = 1;
  }
  controlVolumen();

  if (srythm == 1) {
    select('#bc5').addClass('botcsolo');
  } else {
    select('#bc5').removeClass('botcsolo');
  }

}



function controlVolumen() {
  if (sdrums + sbass + srythm > 0) {
    drums.setVolume(sdrums);
    bass.setVolume(sbass);
    rythm.setVolume(srythm);
  } else {
    drums.setVolume(vdrums);
    bass.setVolume(vbass);
    rythm.setVolume(vrythm);
  }
}



/////////////////* Funciones botones Efectos sonido


function efectoSonido1() {
  efecto1.play();
  select('#b2').addClass('botsonidos');
  setTimeout(apagarBoton1, 1000);
}
function apagarBoton1() {
  select('#b2').removeClass('botsonidos');
}



function efectoSonido2() {
  efecto2.play();
  select('#b3').addClass('botsonidos');
  setTimeout(apagarBoton2, 1000);
}
function apagarBoton2() {
  select('#b3').removeClass('botsonidos');
}



function efectoSonido3() {
  efecto3.play();
  select('#b5').addClass('botsonidos2');
  setTimeout(apagarBoton3, 1000);
}
function apagarBoton3() {
  select('#b5').removeClass('botsonidos2');
}



function efectoSonido4() {
  efecto4.play();
  select('#b6').addClass('botsonidos2');
  setTimeout(apagarBoton4, 1000);
}
function apagarBoton4() {
  select('#b6').removeClass('botsonidos2');
}



function efectoSonido5() {
  efecto5.play();
  select('#b7').addClass('botsonidos');
  setTimeout(apagarBoton5, 1000);
}
function apagarBoton5() {
  select('#b7').removeClass('botsonidos');
}



function efectoSonido6() {
  efecto6.play();
  select('#b8').addClass('botsonidos');
  setTimeout(apagarBoton6, 1000);
}
function apagarBoton6() {
  select('#b8').removeClass('botsonidos');
}



function efectoSonido7() {
  efecto7.play();
  select('#b10').addClass('botsonidos2');
  setTimeout(apagarBoton7, 1000);
}
function apagarBoton7() {
  select('#b10').removeClass('botsonidos2');
}



function efectoSonido8() {
  efecto8.play();
  select('#b11').addClass('botsonidos2');
  setTimeout(apagarBoton8, 1000);
}
function apagarBoton8() {
  select('#b11').removeClass('botsonidos2');
}



/////////////////* FUNCTION VUMETRO

function Vumetro() {
  vum1.setInput(drums);
  vum2.setInput(rythm);
  vum3.setInput(bass);
}