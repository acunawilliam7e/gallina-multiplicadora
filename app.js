/* ============================================================
   LA GALLINA MULTIPLICADORA - LÓGICA DEL JUEGO
   ------------------------------------------------------------
   QUÉ HACE:
   - Lleva el estado de la partida: nivel, vida, fallos y la
     pregunta actual (todo en memoria, sin localStorage).
   - Pide las preguntas a logica-gallina.js.
   - Pinta el HUD, los huevos de progreso, el contador de huevos
     rotos y la gallina.
   - Gestiona los aciertos (verde, maíz, frase al azar, giro) y
     los fallos (rojo, rascar y aletear, respuesta correcta).
   - Reproduce sonidos básicos con Web Audio (sin archivos):
     melodía distinta por nivel y destello según la racha.
   - Modo historia: presenta cada granja con Doña Clueca y su
     jefe, pinta el paisaje de la granja y marca el 4.º huevo
     como dorado (reto del jefe).
   - Cambia entre portada, historia, partida, nivel completado,
     victoria y derrota.

   Orden de carga en index.html:
   logica-gallina.js -> dibujos-gallina.js -> app.js
   ============================================================ */

"use strict";

/* Duraciones (en milisegundos) */
const MS_ROTURA_HUEVO = 700;
const MS_ROTURA_HUEVO_REDUCIDO = 250;
const MS_ACIERTO = 1400;
const MS_ACIERTO_REDUCIDO = 900;
const MS_FALLO = 2400;
const MS_FALLO_REDUCIDO = 2000;

/* Si el usuario prefiere menos movimiento, acortamos esperas */
const movimientoReducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ==========================================================
   SONIDO BÁSICO (Web Audio API, sin archivos)
   - 5 efectos cortos: acierto, error, nivel, victoria y derrota.
   - El AudioContext se crea o reanuda con un clic del jugador.
   - El interruptor solo vive en memoria (no se guarda).
   ========================================================== */
const sonido = (function () {
  var activo = true;
  var contexto = null;

  function obtenerContexto() {
    if (!contexto) {
      var Constructor = window.AudioContext || window.webkitAudioContext;
      if (!Constructor) {
        return null;
      }
      contexto = new Constructor();
    }
    if (contexto.state === "suspended" && contexto.resume) {
      contexto.resume();
    }
    return contexto;
  }

  /* Un tono corto con subida y bajada suave de volumen */
  function tono(frecuencia, inicio, duracion, tipo, volumen) {
    var ctx = obtenerContexto();
    if (!ctx) {
      return;
    }
    var t0 = ctx.currentTime + inicio;
    var oscilador = ctx.createOscillator();
    var ganancia = ctx.createGain();
    oscilador.type = tipo || "square";
    oscilador.frequency.setValueAtTime(frecuencia, t0);
    ganancia.gain.setValueAtTime(0.0001, t0);
    ganancia.gain.exponentialRampToValueAtTime(volumen || 0.05, t0 + 0.02);
    ganancia.gain.exponentialRampToValueAtTime(0.0001, t0 + duracion);
    oscilador.connect(ganancia);
    ganancia.connect(ctx.destination);
    oscilador.start(t0);
    oscilador.stop(t0 + duracion + 0.03);
  }

  function tocar(notas) {
    if (!activo) {
      return;
    }
    notas.forEach(function (nota) {
      tono(nota.f, nota.i, nota.d, nota.t, nota.v);
    });
  }

  return {
    /* Crea o reanuda el AudioContext tras un clic del jugador */
    desbloquear: function () {
      obtenerContexto();
    },
    estaActivo: function () {
      return activo;
    },
    alternar: function () {
      activo = !activo;
      return activo;
    },
    acierto: function (nivel, racha) {
      /* Melodía de 3 notas según el nivel */
      var melodia = notasAciertoNivel(nivel);
      var notas = [];
      melodia.forEach(function (frecuencia, indice) {
        notas.push({
          f: frecuencia,
          i: indice * 0.09,
          d: indice === melodia.length - 1 ? 0.16 : 0.09,
          t: "square",
          v: 0.05,
        });
      });
      /* Destello agudo si la racha es de 3 aciertos o más */
      var destello = destelloRacha(racha);
      destello.forEach(function (frecuencia, indice) {
        notas.push({
          f: frecuencia,
          i: 0.3 + indice * 0.075,
          d: 0.07,
          t: "square",
          v: 0.032,
        });
      });
      tocar(notas);
    },
    error: function () {
      tocar([
        { f: 196, i: 0, d: 0.16, t: "triangle", v: 0.09 },
        { f: 147, i: 0.16, d: 0.24, t: "triangle", v: 0.09 },
      ]);
    },
    nivel: function () {
      tocar([
        { f: 523, i: 0, d: 0.1 },
        { f: 659, i: 0.1, d: 0.1 },
        { f: 784, i: 0.2, d: 0.1 },
        { f: 1046, i: 0.3, d: 0.22 },
      ]);
    },
    victoria: function () {
      tocar([
        { f: 523, i: 0, d: 0.12 },
        { f: 659, i: 0.12, d: 0.12 },
        { f: 784, i: 0.24, d: 0.12 },
        { f: 1046, i: 0.36, d: 0.18 },
        { f: 784, i: 0.56, d: 0.1 },
        { f: 1046, i: 0.68, d: 0.3 },
      ]);
    },
    derrota: function () {
      tocar([
        { f: 392, i: 0, d: 0.18, t: "triangle", v: 0.09 },
        { f: 311, i: 0.18, d: 0.18, t: "triangle", v: 0.09 },
        { f: 233, i: 0.36, d: 0.34, t: "triangle", v: 0.09 },
      ]);
    },
  };
})();

/* ==========================================================
   ESTADO DE LA PARTIDA (solo en memoria)
   ========================================================== */
const estado = {
  nivel: 1,
  vida: VIDA_INICIAL,
  fallos: 0,
  aciertos: 0,
  racha: 0,
  ultimaFraseAcierto: "",
  ultimaFraseFallo: "",
  preguntas: [],
  indice: 0,
  bloqueado: true,
};

/* ==========================================================
   REFERENCIAS AL HTML
   ========================================================== */
const dom = {
  portada: document.getElementById("pantalla-portada"),
  historia: document.getElementById("pantalla-historia"),
  juego: document.getElementById("pantalla-juego"),
  nivel: document.getElementById("pantalla-nivel"),
  victoria: document.getElementById("pantalla-victoria"),
  derrota: document.getElementById("pantalla-derrota"),

  botonEmpezar: document.getElementById("boton-empezar"),
  botonJugarHistoria: document.getElementById("boton-jugar-historia"),
  botonSiguiente: document.getElementById("boton-siguiente"),
  botonJugarDeNuevo: document.getElementById("boton-jugar-de-nuevo"),
  botonReintentar: document.getElementById("boton-reintentar"),
  botonSonido: document.getElementById("boton-sonido"),
  botonComprobar: document.getElementById("boton-comprobar"),

  fondoGranja: document.getElementById("fondo-granja"),
  historiaNivel: document.getElementById("historia-nivel"),
  historiaGranja: document.getElementById("historia-granja"),
  historiaJefe: document.getElementById("historia-jefe"),
  historiaJefeNombre: document.getElementById("historia-jefe-nombre"),
  historiaTexto: document.getElementById("historia-texto"),
  huevosVictoria: document.getElementById("huevos-victoria"),

  tituloNivelCompletado: document.getElementById("titulo-nivel-completado"),
  textoNivel: document.getElementById("texto-nivel"),
  nivelesCompletados: document.getElementById("niveles-completados"),

  textoVida: document.getElementById("texto-vida"),
  barraVida: document.getElementById("barra-vida"),
  rellenoVida: document.getElementById("relleno-vida"),
  textoFallos: document.getElementById("texto-fallos"),

  progresoHuevos: document.getElementById("progreso-huevos"),
  contadorRotos: document.getElementById("contador-rotos"),
  contadorBienes: document.getElementById("contador-bienes"),
  contadorFallos: document.getElementById("contador-fallos"),
  iconoChulo: document.getElementById("icono-chulo"),
  iconoEquis: document.getElementById("icono-equis"),

  huevoPregunta: document.getElementById("huevo-pregunta"),
  huevoSvgArriba: document.getElementById("huevo-svg-arriba"),
  huevoSvgAbajo: document.getElementById("huevo-svg-abajo"),
  panelPregunta: document.getElementById("panel-pregunta"),
  jefePregunta: document.getElementById("jefe-pregunta"),
  textoPregunta: document.getElementById("texto-pregunta"),
  campoRespuesta: document.getElementById("campo-respuesta"),
  textoAyuda: document.getElementById("texto-ayuda"),

  gallina: document.getElementById("gallina"),
  gallinaDibujo: document.getElementById("gallina-dibujo"),
  gallinaPortada: document.getElementById("gallina-portada"),
  gallinaVictoria: document.getElementById("gallina-victoria"),
  nido: document.getElementById("nido"),
  granosMaiz: document.getElementById("granos-maiz"),
  bocadillo: document.getElementById("bocadillo"),

  anuncio: document.getElementById("anuncio"),
};

/* ==========================================================
   PANTALLAS
   ========================================================== */
function mostrarPantalla(nombre) {
  dom.portada.hidden = nombre !== "portada";
  dom.historia.hidden = nombre !== "historia";
  dom.juego.hidden = nombre !== "juego";
  dom.nivel.hidden = nombre !== "nivel";
  dom.victoria.hidden = nombre !== "victoria";
  dom.derrota.hidden = nombre !== "derrota";
}

/* ==========================================================
   FONDO Y HISTORIA DE LA GRANJA
   ========================================================== */
function pintarFondo(nivel) {
  dom.fondoGranja.innerHTML = crearFondoGranjaSvg(nivel);
}

/* Muestra la presentación de la granja antes de empezar el nivel */
function mostrarHistoria(nivel) {
  var granja = granjaDeNivel(nivel);
  if (!granja) {
    nivel = 1;
    granja = granjaDeNivel(1);
  }
  estado.nivel = nivel;
  pintarFondo(nivel);
  dom.historiaNivel.textContent = "NIVEL " + nivel + " / " + NIVELES;
  dom.historiaGranja.textContent = granja.nombre;
  dom.historiaJefe.innerHTML = crearJefeSvg(nivel);
  dom.historiaJefeNombre.textContent = granja.jefe;
  dom.historiaTexto.textContent = granja.historia;
  dom.jefePregunta.hidden = true;
  dom.jefePregunta.textContent = "";
  dom.panelPregunta.classList.remove("panel--jefe");
  mostrarPantalla("historia");
  dom.botonJugarHistoria.focus();
  anunciar(
    "Nivel " + nivel + " de " + NIVELES + ". " + granja.nombre + ". " +
      granja.jefe + ": " + granja.historia +
      " El huevo " + PREGUNTAS_POR_NIVEL + " es dorado. Pulsa A JUGAR."
  );
}

/* Anuncia un texto a los lectores de pantalla */
function anunciar(texto) {
  dom.anuncio.textContent = "";
  window.setTimeout(function () {
    dom.anuncio.textContent = texto;
  }, 30);
}

/* ==========================================================
   HUD, NIVEL Y HUEVOS DE PROGRESO
   ========================================================== */
function actualizarHud() {
  dom.textoVida.textContent = estado.vida + "%";
  dom.barraVida.setAttribute("aria-valuenow", String(estado.vida));
  dom.rellenoVida.style.width = estado.vida + "%";
  dom.rellenoVida.classList.toggle("vida-media", estado.vida === 50);
  dom.rellenoVida.classList.toggle("vida-baja", estado.vida <= 25);
  dom.textoFallos.textContent = estado.fallos + " / " + FALLOS_PARA_PERDER;
}

function actualizarNivel() {
  dom.textoNivel.textContent = "NIVEL " + estado.nivel + " / " + NIVELES;
  var marcas = "";
  for (var n = 1; n <= NIVELES; n++) {
    var clase = "nivel-marca";
    if (n < estado.nivel) {
      clase += " nivel-marca--completado";
    } else if (n === estado.nivel) {
      clase += " nivel-marca--actual";
    }
    marcas += '<span class="' + clase + '">' + n + "</span>";
  }
  dom.nivelesCompletados.innerHTML = marcas;
  dom.nivelesCompletados.setAttribute(
    "aria-label",
    "Nivel " + estado.nivel + " de " + NIVELES + ". Niveles completados: " + (estado.nivel - 1) + " de " + NIVELES + "."
  );
}

function actualizarContadorHuevos() {
  var rotos = estado.aciertos + estado.fallos;
  dom.contadorRotos.textContent = rotos + "/" + PREGUNTAS_POR_NIVEL;
  dom.contadorBienes.textContent = String(estado.aciertos);
  dom.contadorFallos.textContent = String(estado.fallos);
  dom.progresoHuevos.setAttribute(
    "aria-label",
    "Huevos del nivel: " + rotos + " de " + PREGUNTAS_POR_NIVEL + " rotos. " +
      estado.aciertos + " aciertos y " + estado.fallos + " fallos. " +
      "El huevo " + PREGUNTAS_POR_NIVEL + " es dorado: reto del jefe."
  );
}

function pintarHuevosProgreso() {
  dom.progresoHuevos.innerHTML = "";
  for (var i = 0; i < PREGUNTAS_POR_NIVEL; i++) {
    var huevo = document.createElement("span");
    if (esPreguntaJefe(i)) {
      /* El 4.º huevo es dorado: reto del jefe de la granja */
      huevo.className = "huevo-progreso huevo-progreso--dorado";
      huevo.innerHTML = crearHuevoDoradoSvg();
    } else {
      huevo.className = "huevo-progreso";
      huevo.innerHTML = crearHuevoSvg(estado.nivel);
    }
    dom.progresoHuevos.appendChild(huevo);
  }
  actualizarContadorHuevos();
}

function marcarHuevoRoto(indice, resultado) {
  var huevo = dom.progresoHuevos.children[indice];
  if (!huevo) {
    return;
  }
  huevo.innerHTML = crearCascaronSvg();
  huevo.classList.add("huevo-progreso--roto");

  /* Sello encima del cascarón: chulo verde o equis roja */
  var sello = document.createElement("span");
  sello.className = "huevo-sello";
  if (resultado === "bien") {
    huevo.classList.add("huevo-progreso--bien");
    sello.innerHTML = crearChuloSvg();
  } else {
    huevo.classList.add("huevo-progreso--mal");
    sello.innerHTML = crearEquisSvg();
  }
  huevo.appendChild(sello);

  actualizarContadorHuevos();
}

/* ==========================================================
   AYUDA Y BOCADILLO
   ========================================================== */
function ponerAyuda(texto, tipo) {
  dom.textoAyuda.textContent = texto;
  dom.textoAyuda.className = "texto-ayuda" + (tipo ? " texto-ayuda--" + tipo : "");
}

function mostrarBocadillo(texto, tipo) {
  dom.bocadillo.textContent = texto;
  dom.bocadillo.className = "bocadillo bocadillo--visible bocadillo--" + tipo;
}

function ocultarBocadillo() {
  dom.bocadillo.textContent = "";
  dom.bocadillo.className = "bocadillo";
}

function limpiarGallina() {
  dom.gallina.classList.remove(
    "gallina--acierto",
    "gallina--fallo",
    "gallina--comer",
    "gallina--girar",
    "gallina--rascar",
    "gallina--aletear"
  );
  dom.granosMaiz.classList.remove("granos-maiz--activo");
}

/* ==========================================================
   PARTIDA Y NIVELES
   ========================================================== */
function empezarNivel(nivel) {
  estado.nivel = nivel;
  estado.vida = VIDA_INICIAL;
  estado.fallos = 0;
  estado.aciertos = 0;
  estado.racha = 0;
  estado.preguntas = generarPreguntasNivel(nivel, PREGUNTAS_POR_NIVEL, Math.random);
  estado.indice = 0;
  estado.bloqueado = true;

  limpiarGallina();
  ocultarBocadillo();
  dom.gallina.classList.remove("gallina--acierto", "gallina--fallo");
  dom.panelPregunta.classList.remove("visible");

  /* Paisaje propio de la granja */
  pintarFondo(nivel);

  actualizarHud();
  actualizarNivel();
  pintarHuevosProgreso();
  mostrarPantalla("juego");
  pedirPregunta();
}

/* Pide la pregunta actual: rompe el huevo y muestra el panel */
function pedirPregunta() {
  var pregunta = estado.preguntas[estado.indice];
  if (!pregunta) {
    return;
  }
  estado.bloqueado = true;
  var esJefe = esPreguntaJefe(estado.indice);
  var granja = granjaDeNivel(estado.nivel);
  dom.textoPregunta.textContent = pregunta.a + " × " + pregunta.b;
  dom.campoRespuesta.value = "";
  dom.campoRespuesta.disabled = true;
  dom.botonComprobar.disabled = true;
  ponerAyuda("", "");
  dom.panelPregunta.classList.remove("visible");

  /* El 4.º huevo es dorado y muestra el reto del jefe */
  if (esJefe && granja) {
    dom.jefePregunta.textContent = "¡RETO DEL JEFE! " + granja.jefe;
    dom.jefePregunta.hidden = false;
    dom.panelPregunta.classList.add("panel--jefe");
    dom.huevoSvgArriba.innerHTML = crearHuevoDoradoSvg();
    dom.huevoSvgAbajo.innerHTML = crearHuevoDoradoSvg();
  } else {
    dom.jefePregunta.textContent = "";
    dom.jefePregunta.hidden = true;
    dom.panelPregunta.classList.remove("panel--jefe");
    dom.huevoSvgArriba.innerHTML = crearHuevoSvg(estado.nivel);
    dom.huevoSvgAbajo.innerHTML = crearHuevoSvg(estado.nivel);
  }

  /* Huevo entero y animación de rotura (se reinicia a la fuerza) */
  dom.huevoPregunta.classList.remove("oculto");
  dom.huevoPregunta.classList.remove("huevo-pregunta--rompiendo");
  void dom.huevoPregunta.offsetWidth;
  dom.huevoPregunta.classList.add("huevo-pregunta--rompiendo");
  anunciar(
    (esJefe && granja ? "¡Reto del jefe! " + granja.jefe + ". " : "") +
      "Pregunta: " + pregunta.a + " por " + pregunta.b + "."
  );

  var espera = movimientoReducido ? MS_ROTURA_HUEVO_REDUCIDO : MS_ROTURA_HUEVO;
  window.setTimeout(function () {
    /* Si la partida cambió mientras tanto, no hacemos nada */
    if (estado.preguntas[estado.indice] !== pregunta) {
      return;
    }
    dom.huevoPregunta.classList.add("oculto");
    dom.huevoPregunta.classList.remove("huevo-pregunta--rompiendo");
    dom.panelPregunta.classList.add("visible");
    dom.campoRespuesta.disabled = false;
    dom.botonComprobar.disabled = false;
    estado.bloqueado = false;
    dom.campoRespuesta.focus();
  }, espera);
}

/* Comprueba la respuesta escrita por el jugador */
function enviarRespuesta() {
  if (estado.bloqueado) {
    return;
  }
  var pregunta = estado.preguntas[estado.indice];
  if (!pregunta) {
    return;
  }
  var texto = dom.campoRespuesta.value;
  if (texto.trim() === "") {
    ponerAyuda("Escribe un número.", "");
    anunciar("Escribe un número.");
    dom.campoRespuesta.focus();
    return;
  }
  if (esRespuestaCorrecta(texto, pregunta.producto)) {
    responderBien(pregunta);
  } else {
    responderMal(pregunta);
  }
}

/* Acierto: gallina verde, maíz, cacareo y giro de 360° */
function responderBien(pregunta) {
  estado.bloqueado = true;
  dom.campoRespuesta.disabled = true;
  dom.botonComprobar.disabled = true;
  estado.aciertos = estado.aciertos + 1;
  estado.racha = estado.racha + 1;
  marcarHuevoRoto(estado.indice, "bien");
  ponerAyuda("¡BIEN!", "bien");
  anunciar("¡Correcto! " + pregunta.a + " por " + pregunta.b + " es " + pregunta.producto + ".");
  sonido.acierto(estado.nivel, estado.racha);

  /* Frase al azar, sin repetir la anterior */
  var frase = elegirFraseAcierto(estado.ultimaFraseAcierto, Math.random);
  estado.ultimaFraseAcierto = frase;
  mostrarBocadillo(frase, "bien");
  dom.gallina.classList.add("gallina--acierto", "gallina--comer");
  dom.granosMaiz.classList.remove("granos-maiz--activo");
  void dom.granosMaiz.offsetWidth;
  dom.granosMaiz.classList.add("granos-maiz--activo");

  var tiempoGiro = window.setTimeout(
    function () {
      dom.gallina.classList.add("gallina--girar");
    },
    movimientoReducido ? 0 : 260
  );

  var espera = movimientoReducido ? MS_ACIERTO_REDUCIDO : MS_ACIERTO;
  window.setTimeout(function () {
    window.clearTimeout(tiempoGiro);
    limpiarGallina();
    ocultarBocadillo();
    avanzar();
  }, espera);
}

/* Fallo: -25% de vida, gallina roja, rasca y aletea, respuesta correcta */
function responderMal(pregunta) {
  estado.bloqueado = true;
  dom.campoRespuesta.disabled = true;
  dom.botonComprobar.disabled = true;
  estado.fallos = estado.fallos + 1;
  estado.vida = vidaTrasFallos(estado.fallos);
  estado.racha = 0;
  marcarHuevoRoto(estado.indice, "mal");
  actualizarHud();

  ponerAyuda("La respuesta era " + pregunta.producto + ".", "fallo");
  anunciar("Fallaste. La respuesta era " + pregunta.producto + ". Vida " + estado.vida + "%.");
  sonido.error();

  /* Exclamación al azar, sin repetir la anterior, y la respuesta correcta */
  var exclamacion = elegirFraseFallo(estado.ultimaFraseFallo, Math.random);
  estado.ultimaFraseFallo = exclamacion;
  mostrarBocadillo(exclamacion + " ERA " + pregunta.producto, "fallo");
  dom.gallina.classList.add("gallina--fallo", "gallina--rascar", "gallina--aletear");

  var esUltimoFallo = esDerrota(estado.fallos);
  var espera = movimientoReducido ? MS_FALLO_REDUCIDO : MS_FALLO;
  window.setTimeout(function () {
    limpiarGallina();
    ocultarBocadillo();
    if (esUltimoFallo) {
      sonido.derrota();
      mostrarPantalla("derrota");
      dom.botonReintentar.focus();
      anunciar("Perdiste. Te quedaste sin vida. Pulsa REINTENTAR para empezar de nuevo.");
    } else {
      avanzar();
    }
  }, espera);
}

/* Pasa a la siguiente pregunta o termina el nivel */
function avanzar() {
  estado.indice = estado.indice + 1;
  if (estado.indice >= estado.preguntas.length) {
    terminarNivel();
    return;
  }
  pedirPregunta();
}

/* Fin del nivel: siguiente nivel o victoria tras el nivel 5 */
function terminarNivel() {
  estado.bloqueado = true;
  var siguiente = siguienteNivel(estado.nivel);
  if (siguiente === null) {
    sonido.victoria();
    mostrarPantalla("victoria");
    dom.botonJugarDeNuevo.focus();
    anunciar("¡Ganaste! Doña Clueca completó las 5 granjas y recuperó los 5 huevos dorados.");
    return;
  }
  sonido.nivel();
  dom.tituloNivelCompletado.textContent = "¡NIVEL " + estado.nivel + " COMPLETADO!";
  mostrarPantalla("nivel");
  dom.botonSiguiente.focus();
  anunciar("¡Nivel " + estado.nivel + " completado! Pulsa SIGUIENTE NIVEL.");
}

/* ==========================================================
   SONIDO: BOTÓN DE SÍ / NO
   ========================================================== */
function actualizarBotonSonido() {
  var activo = sonido.estaActivo();
  dom.botonSonido.textContent = activo ? "SONIDO: SÍ" : "SONIDO: NO";
  dom.botonSonido.setAttribute("aria-pressed", activo ? "true" : "false");
}

function alternarSonido() {
  sonido.desbloquear();
  sonido.alternar();
  actualizarBotonSonido();
}

/* ==========================================================
   EVENTOS E INICIO
   ========================================================== */
function iniciar() {
  /* Dibujos pixel art */
  dom.gallinaDibujo.innerHTML = crearGallinaSvg();
  dom.gallinaPortada.innerHTML = crearGallinaSvg();
  dom.gallinaVictoria.innerHTML = crearGallinaSvg();
  dom.nido.innerHTML = crearNidoSvg();
  pintarFondo(1);

  /* 5 huevos dorados de la victoria */
  var dorados = "";
  for (var i = 0; i < NIVELES; i++) {
    dorados += '<span class="huevo-victoria">' + crearHuevoDoradoSvg() + "</span>";
  }
  dom.huevosVictoria.innerHTML = dorados;

  /* Sellos ✓ y ✗ del contador */
  dom.iconoChulo.innerHTML = crearChuloSvg();
  dom.iconoEquis.innerHTML = crearEquisSvg();

  actualizarBotonSonido();
  mostrarPantalla("portada");

  dom.botonEmpezar.addEventListener("click", function () {
    sonido.desbloquear();
    mostrarHistoria(1);
  });

  dom.botonJugarHistoria.addEventListener("click", function () {
    sonido.desbloquear();
    empezarNivel(estado.nivel);
  });

  dom.botonSiguiente.addEventListener("click", function () {
    sonido.desbloquear();
    mostrarHistoria(estado.nivel + 1);
  });

  dom.botonJugarDeNuevo.addEventListener("click", function () {
    sonido.desbloquear();
    mostrarHistoria(1);
  });

  dom.botonReintentar.addEventListener("click", function () {
    sonido.desbloquear();
    empezarNivel(1);
  });

  dom.botonComprobar.addEventListener("click", enviarRespuesta);

  dom.botonSonido.addEventListener("click", alternarSonido);

  dom.campoRespuesta.addEventListener("keydown", function (evento) {
    if (evento.key === "Enter") {
      evento.preventDefault();
      enviarRespuesta();
    }
  });

  /* Solo se pueden escribir números */
  dom.campoRespuesta.addEventListener("input", function () {
    var limpio = dom.campoRespuesta.value.replace(/[^0-9]/g, "");
    if (limpio !== dom.campoRespuesta.value) {
      dom.campoRespuesta.value = limpio;
    }
    if (dom.textoAyuda.textContent === "Escribe un número.") {
      ponerAyuda("", "");
    }
  });
}

iniciar();
