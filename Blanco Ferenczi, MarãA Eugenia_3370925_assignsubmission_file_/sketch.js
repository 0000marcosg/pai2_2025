var cachoSonido, chaboSonido, chapuSonido, locoSonido;
var moriaSonido, susanaSonido, telecatpSonido, vascoletSonido;
var raffoSonido, mirthaSonido;

function preload() {
  cachoSonido = loadSound("recursos/cacho.mp3");
  chaboSonido = loadSound("recursos/chabo.mp3");
  chapuSonido = loadSound("recursos/chapu.mp3");
  locoSonido = loadSound("recursos/loco.mp3");
  moriaSonido = loadSound("recursos/moria.mp3");
  susanaSonido = loadSound("recursos/susana.mp3");
  telecatpSonido = loadSound("recursos/telecatp.mp3");
  vascoletSonido = loadSound("recursos/vascolet.mp3");
  raffoSonido = loadSound("recursos/raffo.mp3");
  mirthaSonido = loadSound("recursos/mirtha.mp3");

}

function setup() {
  noCanvas();

  select("#imagenContainer").style("display", "none");

  select("#control1").mousePressed(function(){ cambiar("recursos/cacho.png", cachoSonido); });
  select("#control2").mousePressed(function(){ cambiar("recursos/chabo.png", chaboSonido); });
  select("#control3").mousePressed(function(){ cambiar("recursos/mirtha.png", mirthaSonido); });
  select("#control4").mousePressed(function(){ cambiar("recursos/loco.png", locoSonido); });
  select("#control5").mousePressed(function(){ cambiar("recursos/moria.png", moriaSonido); });
  select("#control6").mousePressed(function(){ cambiar("recursos/susana.png", susanaSonido); });
  select("#control7").mousePressed(function(){ cambiar("recursos/telecatap.png", telecatpSonido); });
  select("#control8").mousePressed(function(){ cambiar("recursos/vascolet.png", vascoletSonido); });
  select("#control9").mousePressed(function(){ cambiar("recursos/chapu.png", chapuSonido); });
  select("#control10").mousePressed(function(){ cambiar("recursos/raffo.png", raffoSonido); });
}

function detenerTodos() {
  cachoSonido.stop();
  chaboSonido.stop();
  chapuSonido.stop();
  locoSonido.stop();
  moriaSonido.stop();
  susanaSonido.stop();
  telecatpSonido.stop();
  vascoletSonido.stop();
  raffoSonido.stop();
  mirthaSonido.stop();
}

function cambiar(ruta, sonido) {
  detenerTodos();
  select("#imagenContainer").style("display", "flex");
  select("#imagenMostrada").attribute("src", ruta);
  sonido.play();
}
