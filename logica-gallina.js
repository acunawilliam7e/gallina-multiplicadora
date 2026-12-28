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
   - Elige frases al azar para la gallina sin repetir la anterior.
   - Devuelve las notas de acierto por nivel y el destello de racha.
   - Guarda los datos del modo historia (granjas, jefes y textos).
   - Dice cuál es el siguiente nivel.
   ============================================================ */

"use strict";

/* Constantes del juego */
const NIVELES = 5;
const PREGUNTAS_POR_NIVEL = 8;
const FALLOS_PARA_PERDER = 4;
const VIDA_INICIAL = 100;
const VIDA_POR_FALLO = 25;

/* Frases que dice la gallina en el bocadillo al acertar */
const FRASES_ACIERTO = [
  "¡CACARACUÁ!",
  "¡PON-QUÉ!",
  "¡MUY BIEN!",
  "¡HUEVO PERFECTO!",
  "¡AL TOQUE!",
  "¡BRAVO!",
];

/* Exclamaciones que acompañan a la respuesta correcta al fallar */
const FRASES_FALLO = ["¡CASI!", "¡UY!", "¿OTRA VEZ?", "¡CUIDADO!"];

/*
  Melodía de acierto de cada nivel: 3 notas (en Hz) que suben de
  tono de nivel en nivel (Do, Re, Mi, Fa, Sol).
*/
const NOTAS_ACIERTO_NIVEL = {
  1: [523, 659, 784],
  2: [587, 740, 880],
  3: [659, 830, 988],
  4: [698, 880, 1047],
  5: [784, 988, 1175],
};

/*
  Notas extra de destello según la racha de aciertos seguidos:
  - 3 o 4 aciertos: 2 notas
  - 5, 6 o 7 aciertos: 3 notas
  - 8 o más aciertos: 4 notas
*/
const DESTELLO_RACHA = {
  3: [1047, 1319],
  5: [1047, 1319, 1568],
  8: [1047, 1319, 1568, 2093],
};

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

/*
  Modo historia: una granja por nivel. Cada granja tiene su nombre,
  el jefe que cuida el huevo dorado y un texto corto para la
  pantalla de historia previa al nivel.
*/
const GRANJAS = [
  {
    nombre: "GRANJA DEL AMANECER",
    jefe: "EL RATÓN TRAVIESO",
    historia: "Doña Clueca despierta con el sol. ¡El Ratón Travieso escondió sus huevos!",
  },
  {
    nombre: "GRANJA DEL MAIZAL",
    jefe: "EL ESPANTAPÁJAROS DORMILÓN",
    historia: "Al mediodía, el maíz cruje. El Espantapájaros Dormilón cuida el huevo dorado.",
  },
  {
    nombre: "GRANJA DEL ARROYO",
    jefe: "EL ZORRO ASTUTO",
    historia: "Por la tarde brilla el arroyo. El Zorro Astuto vigila el huevo dorado.",
  },
  {
    nombre: "GRANJA DEL MOLINO",
    jefe: "EL CUERVO GRANJERO",
    historia: "El sol se esconde tras el molino. El Cuervo Granjero grazna desde el tejado.",
  },
  {
    nombre: "GRANJA DE LA COLINA",
    jefe: "EL TORO BRAVO",
    historia: "Noche de estrellas en la colina. ¡El Toro Bravo cuida el último huevo dorado!",
  },
];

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
   elegirFrase(lista, anterior, azar)
   Devuelve una frase de la lista sin repetir la anterior.
   Si la lista está vacía devuelve ""; si no hay forma de
   evitar la repetición (lista de una sola frase), la repite.
   ========================================================== */
function elegirFrase(lista, anterior, azar) {
  if (!lista || lista.length === 0) {
    return "";
  }
  var opciones = [];
  for (var i = 0; i < lista.length; i++) {
    if (lista[i] !== anterior) {
      opciones.push(lista[i]);
    }
  }
  if (opciones.length === 0) {
    return lista[0];
  }
  var tiro = typeof azar === "function" ? azar() : Math.random();
  var indice = Math.floor(tiro * opciones.length);
  if (indice < 0) {
    indice = 0;
  }
  if (indice >= opciones.length) {
    indice = opciones.length - 1;
  }
  return opciones[indice];
}

/* Frase de acierto para el bocadillo, sin repetir la anterior */
function elegirFraseAcierto(anterior, azar) {
  return elegirFrase(FRASES_ACIERTO, anterior, azar);
}

/* Exclamación de fallo, sin repetir la anterior */
function elegirFraseFallo(anterior, azar) {
  return elegirFrase(FRASES_FALLO, anterior, azar);
}

/* Devuelve una copia de las 3 notas de acierto del nivel */
function notasAciertoNivel(nivel) {
  var notas = NOTAS_ACIERTO_NIVEL[nivel] || NOTAS_ACIERTO_NIVEL[1];
  return notas.slice();
}

/* Devuelve las notas extra de destello según la racha */
function destelloRacha(racha) {
  if (racha >= 8) {
    return DESTELLO_RACHA[8].slice();
  }
  if (racha >= 5) {
    return DESTELLO_RACHA[5].slice();
  }
  if (racha >= 3) {
    return DESTELLO_RACHA[3].slice();
  }
  return [];
}

/* ==========================================================
   granjaDeNivel(nivel)
   Devuelve los datos de la granja del nivel (1 a 5), o null si
   el nivel no existe.
   ========================================================== */
function granjaDeNivel(nivel) {
  if (typeof nivel !== "number" || nivel < 1 || nivel > GRANJAS.length || Math.floor(nivel) !== nivel) {
    return null;
  }
  return GRANJAS[nivel - 1];
}

/* ==========================================================
   esPreguntaJefe(indice)
   La última pregunta del nivel (índice 7, la número 8) es el
   reto del jefe con el huevo dorado.
   ========================================================== */
function esPreguntaJefe(indice) {
  return indice === PREGUNTAS_POR_NIVEL - 1;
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
    FRASES_ACIERTO: FRASES_ACIERTO,
    FRASES_FALLO: FRASES_FALLO,
    NOTAS_ACIERTO_NIVEL: NOTAS_ACIERTO_NIVEL,
    GRANJAS: GRANJAS,
    generarPreguntasNivel: generarPreguntasNivel,
    granjaDeNivel: granjaDeNivel,
    esPreguntaJefe: esPreguntaJefe,
    vidaTrasFallos: vidaTrasFallos,
    esDerrota: esDerrota,
    esRespuestaCorrecta: esRespuestaCorrecta,
    elegirFrase: elegirFrase,
    elegirFraseAcierto: elegirFraseAcierto,
    elegirFraseFallo: elegirFraseFallo,
    notasAciertoNivel: notasAciertoNivel,
    destelloRacha: destelloRacha,
    siguienteNivel: siguienteNivel,
  };
}
