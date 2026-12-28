/* ============================================================
   LA GALLINA MULTIPLICADORA - LÓGICA PURA
   ------------------------------------------------------------
   Este archivo contiene solo funciones puras: reciben datos y
   devuelven un resultado. No tocan el HTML, no usan localStorage
   ni el reloj.

   QUÉ HACE:
   - Define las constantes del juego (niveles, vida, fallos).
   - Genera las preguntas al azar de cada nivel sin repetir.
   - Calcula la vida según los fallos y cuándo se pierde.
   - Comprueba si la respuesta escrita es correcta.
   - Dice cuál es el siguiente nivel.
   ============================================================ */

"use strict";

/* Constantes del juego */
const NIVELES = 5;
const PREGUNTAS_POR_NIVEL = 8;
const FALLOS_PARA_PERDER = 4;
const VIDA_INICIAL = 100;
const VIDA_POR_FALLO = 25;

/*
  Rangos de las operaciones de cada nivel (de primero a quinto).
  "a" es el primer número y "b" el segundo; ambos inclusive.
*/
const RANGOS_NIVEL = {
  1: { aMin: 1, aMax: 5, bMin: 1, bMax: 10 },
  2: { aMin: 1, aMax: 10, bMin: 1, bMax: 10 },
  3: { aMin: 10, aMax: 99, bMin: 2, bMax: 9 },
  4: { aMin: 10, aMax: 99, bMin: 10, bMax: 99 },
  5: { aMin: 100, aMax: 999, bMin: 10, bMax: 99 },
};

/* ==========================================================
   enteroEntre(minimo, maximo, azar)
   Devuelve un número entero entre minimo y maximo (ambos
   incluidos). "azar" es una función que devuelve 0..1.
   ========================================================== */
function enteroEntre(minimo, maximo, azar) {
  return minimo + Math.floor(azar() * (maximo - minimo + 1));
}

/* ==========================================================
   claveOperacion(a, b)
   Devuelve una clave para detectar operaciones repetidas.
   a x b y b x a cuentan como la misma operación.
   ========================================================== */
function claveOperacion(a, b) {
  var menor = Math.min(a, b);
  var mayor = Math.max(a, b);
  return menor + "x" + mayor;
}

/* ==========================================================
   generarPreguntasNivel(nivel, cantidad, azar)
   ----------------------------------------------------------
   Devuelve "cantidad" preguntas distintas del nivel pedido.
   Cada pregunta es { a, b, producto }.
   - Respeta los rangos de RANGOS_NIVEL.
   - No repite la misma operación ni su invertida.
   - Recibe "azar" como parámetro para que los tests sean
     deterministas.
   ========================================================== */
function generarPreguntasNivel(nivel, cantidad, azar) {
  var rango = RANGOS_NIVEL[nivel];
  if (!rango || cantidad <= 0) {
    return [];
  }

  var preguntas = [];
  var usadas = {};
  var intentos = 0;
  var maximoIntentos = cantidad * 100;

  while (preguntas.length < cantidad && intentos < maximoIntentos) {
    intentos = intentos + 1;
    var a = enteroEntre(rango.aMin, rango.aMax, azar);
    var b = enteroEntre(rango.bMin, rango.bMax, azar);
    var clave = claveOperacion(a, b);
    if (usadas[clave]) {
      continue;
    }
    usadas[clave] = true;
    preguntas.push({ a: a, b: b, producto: a * b });
  }

  return preguntas;
}

/* ==========================================================
   vidaTrasFallos(fallos)
   Devuelve la vida que queda (100 menos 25 por fallo), sin
   bajar nunca de 0.
   ========================================================== */
function vidaTrasFallos(fallos) {
  var vida = VIDA_INICIAL - VIDA_POR_FALLO * fallos;
  if (vida < 0) {
    vida = 0;
  }
  return vida;
}

/* ==========================================================
   esDerrota(fallos)
   Con 4 fallos o más la partida se pierde.
   ========================================================== */
function esDerrota(fallos) {
  return fallos >= FALLOS_PARA_PERDER;
}

/* ==========================================================
   esRespuestaCorrecta(texto, producto)
   ----------------------------------------------------------
   Acepta solo números enteros escritos (puede haber espacios
   alrededor). Cualquier otra cosa (vacío, letras, decimales,
   negativos) no es una respuesta válida y devuelve false.
   ========================================================== */
function esRespuestaCorrecta(texto, producto) {
  if (typeof texto !== "string") {
    return false;
  }
  var limpio = texto.trim();
  if (!/^\d+$/.test(limpio)) {
    return false;
  }
  return Number(limpio) === producto;
}

/* ==========================================================
   siguienteNivel(nivel)
   Devuelve el número del siguiente nivel, o null si ya se
   terminó el nivel 5 (victoria).
   ========================================================== */
function siguienteNivel(nivel) {
  if (nivel < 1 || nivel >= NIVELES) {
    return null;
  }
  return nivel + 1;
}

/* ==========================================================
   EXPORTACIÓN PARA LOS TESTS
   ----------------------------------------------------------
   En el navegador no existe "module", así que este bloque no
   hace nada. En Node, permite que los tests usen las funciones.
   ========================================================== */

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    NIVELES: NIVELES,
    PREGUNTAS_POR_NIVEL: PREGUNTAS_POR_NIVEL,
    FALLOS_PARA_PERDER: FALLOS_PARA_PERDER,
    VIDA_INICIAL: VIDA_INICIAL,
    VIDA_POR_FALLO: VIDA_POR_FALLO,
    RANGOS_NIVEL: RANGOS_NIVEL,
    generarPreguntasNivel: generarPreguntasNivel,
    vidaTrasFallos: vidaTrasFallos,
    esDerrota: esDerrota,
    esRespuestaCorrecta: esRespuestaCorrecta,
    siguienteNivel: siguienteNivel,
  };
}
