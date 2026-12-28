/* ============================================================
   LA GALLINA MULTIPLICADORA - DIBUJOS PIXEL ART (SVG)
   ------------------------------------------------------------
   Convierte cuadrículas de píxeles (filas de texto) en SVG
   hecho con rectángulos. Todo el arte es original y se genera
   con código: no hay archivos de imagen externos.

   - GALLINA_PIXELES: gallina amarilla con cresta roja.
   - HUEVOS_PIXELES: los 5 diseños de huevo (uno por nivel).
   - CASCARON_PIXELES: huevo roto para el progreso del nivel.
   - CHULO_PIXELES y EQUIS_PIXELES: sellos de acierto y fallo.
   - HUEVO_DORADO_PIXELES: huevo dorado del reto del jefe.
   - RATON, ESPANTAPAJAROS, ZORRO, CUERVO y TORO: jefes de las
     5 granjas del modo historia.
   - NIDO_PIXELES: nido de paja.
   - crearFondoGranjaSvg(nivel): fondo distinto para cada granja
     (amanecer, maizal, arroyo, molino y colina de noche).

   Los colores de la gallina salen de variables CSS para poder
   teñirla de verde (acierto) o de rojo (fallo) cambiando solo
   la clase del contenedor.
   ============================================================ */

"use strict";

/* Paleta de la gallina: cada letra es un color (variable CSS) */
const PALETA_GALLINA = {
  o: "var(--gallina-contorno)",
  O: "var(--gallina-contorno)",
  y: "var(--gallina-cuerpo)",
  Y: "var(--gallina-brillo)",
  s: "var(--gallina-sombra)",
  i: "var(--gallina-sombra)",
  d: "var(--gallina-sombra)",
  r: "var(--gallina-cresta)",
  R: "var(--gallina-cresta-sombra)",
  b: "var(--gallina-pico)",
  B: "var(--gallina-pico-sombra)",
  e: "var(--gallina-ojo)",
  w: "#FFFFFF",
  f: "var(--gallina-patas)",
};

/* Paleta de los huevos y del cascarón roto */
const PALETA_HUEVO = {
  o: "#3D2E0F",
  y: "#FFD93B",
  m: "#D9A066",
  M: "#B5793F",
  a: "#38B6E8",
  g: "#7CC142",
  w: "#FFFFFF",
  p: "#F0459C",
  h: "#FF9AC9",
  n: "#EAD9A0",
  c: "#F2E6C9",
  C: "#D6C49A",
};

/* Paleta del nido de paja */
const PALETA_NIDO = {
  o: "#3D2E0F",
  t: "#D9A02B",
  a: "#F2C94C",
  b: "#9A6B16",
};

/* Paletas de los sellos de acierto (chulo verde) y fallo (equis roja) */
const PALETA_CHULO = {
  o: "#1B1B1B",
  g: "#2FB344",
};

const PALETA_EQUIS = {
  o: "#1B1B1B",
  g: "#E53935",
};

/* Paleta del huevo dorado (reto del jefe) */
const PALETA_HUEVO_DORADO = {
  o: "#7A4A00",
  y: "#FFD93B",
  h: "#FFF6B0",
  s: "#E0A800",
};

/* Paletas de los 5 jefes del modo historia */
const PALETA_RATON = {
  o: "#3A3340",
  g: "#A7ADBA",
  l: "#E4E7EE",
  p: "#FFA6B8",
  n: "#1B1B1B",
  w: "#FFFFFF",
  t: "#FFFFFF",
  k: "#3A3340",
};

const PALETA_ESPANTAPAJAROS = {
  o: "#2E2418",
  h: "#D9A441",
  H: "#9A6B16",
  s: "#E8D3A0",
  S: "#C4A46B",
  k: "#2E2418",
  y: "#F2C94C",
  c: "#3B82C4",
  r: "#D94A3D",
  m: "#7A4A22",
};

const PALETA_ZORRO = {
  o: "#3A2416",
  r: "#E8762C",
  R: "#C25A1A",
  w: "#FFF6E8",
  n: "#1B1B1B",
  g: "#5BC236",
};

const PALETA_CUERVO = {
  o: "#14141C",
  c: "#2B2F45",
  C: "#4A5178",
  b: "#FFB020",
  B: "#D9820F",
  e: "#FFFFFF",
  n: "#1B1B1B",
  h: "#E8C15A",
  H: "#B08A2E",
};

const PALETA_TORO = {
  o: "#2A1B12",
  b: "#7A4E32",
  w: "#F4EFE4",
  s: "#F4A6A6",
  S: "#D97A7A",
  n: "#1B1B1B",
  e: "#FFFFFF",
  y: "#FFD93B",
  Y: "#C9991A",
  r: "#E53935",
};

/* Gallina (22 x 27 píxeles). Las letras i y d son las alas. */
const GALLINA_PIXELES = [
  ".........oooo.........",
  ".........orro.........",
  "........oorroo........",
  ".....oooorrrroooo.....",
  ".....oooooooooooo.....",
  ".....oooooooooooo.....",
  "...ooyYYYyyyyyyyyoo...",
  "..oyyyyyyyyyyyyyyyyo..",
  "..oyyweeyyyyyywewyyo..",
  "..oyyeeeyyyyyyeeeyyo..",
  "..oyyeeeyyyyyyeeeyyo..",
  "..oyyyyyooooooyyyyyo..",
  "..oyyyyoYYbbbboyyyyo..",
  "..oyyyyobbbbbboyyyyo..",
  "..oOOOOoBBBBBBoOOOOo..",
  "..oOiiOoBBBBBBoOddOo..",
  "..oOiiOyooooooyOddOo..",
  "..oOiiOyyyyyyyyOddOo..",
  "..oOiiOyyyyyyyyOddOo..",
  "..oOOOOyyyyyyyyOOOOo..",
  "..oyyyyyyyyyyyyyyyyo..",
  "...oyyyyyyyyyyyyyyo...",
  "....oooooooooooooo....",
  ".......ff....ff.......",
  ".......ff....ff.......",
  ".....f.ff.ff.ff.f.....",
  "......................",
];

/* 5 diseños de huevo (13 x 16 píxeles), uno por nivel */
const HUEVOS_PIXELES = [
  /* Nivel 1: marrón con pecas */
  [
    "....ooooo....",
    "..oommmmmoo..",
    ".ommmmmmMmmo.",
    ".ommMmmmmmmo.",
    "ommmmmmmmmmmo",
    "ommmmmmmmMmmo",
    "ommmmmmMMmmmo",
    "ommmmMmmmmmmo",
    "ommmmmmmmmmmo",
    "ommMmmmmmmmmo",
    "ommmmmmmmmMmo",
    "ommmmmmmMmmmo",
    ".ommmmmMmmmo.",
    ".ommMmmmmmmo.",
    "..oommmmmoo..",
    "....ooooo....",
  ],
  /* Nivel 2: rayas azules y amarillas */
  [
    "....ooooo....",
    "..ooaaaaaoo..",
    ".oaaaaaaaaao.",
    ".oyayayayayo.",
    "oyyyyyyyyyyyo",
    "oyyyyyyyyyyyo",
    "oyayayayayayo",
    "oaaaaaaaaaaao",
    "oaaaaaaaaaaao",
    "oayayayayayao",
    "oyyyyyyyyyyyo",
    "oyyyyyyyyyyyo",
    ".oayayayayao.",
    ".oaaaaaaaaao.",
    "..ooaaaaaoo..",
    "....ooooo....",
  ],
  /* Nivel 3: verde, blanco y azul */
  [
    "....ooooo....",
    "..oogggggoo..",
    ".ogggggggggo.",
    ".ogggggggggo.",
    "ogggggggggggo",
    "owgwgwgwgwgwo",
    "ogwgwgwgwgwgo",
    "owwwwwwwwwwwo",
    "owawawawawawo",
    "oawawawawawao",
    "oaaaaaaaaaaao",
    "oaaaaaaaaaaao",
    ".oaaaaaaaaao.",
    ".oaaaaaaaaao.",
    "..ooaaaaaoo..",
    "....ooooo....",
  ],
  /* Nivel 4: rosa con corazón */
  [
    "....ooooo....",
    "..oopppppoo..",
    ".opppppppppo.",
    ".opppppppppo.",
    "opppppppppppo",
    "oppphhphhpppo",
    "oppphhhhhpppo",
    "oppphhhhhpppo",
    "opppphhhppppo",
    "oppppphpppppo",
    "opppppppppppo",
    "opppppppppppo",
    ".opppppppppo.",
    ".opppppppppo.",
    "..oopppppoo..",
    "....ooooo....",
  ],
  /* Nivel 5: beige con manchas verdes */
  [
    "....ooooo....",
    "..oonnnnnoo..",
    ".onwwnnnnnno.",
    ".onnggnnnnno.",
    "onnnggnnnnnno",
    "onnggnnnnnnno",
    "onnnnnnnggnno",
    "onnnnnnnggnno",
    "onnnnnnngnnno",
    "onnnggnnnnnno",
    "onnnggnnngnno",
    "onnngnnnnggno",
    ".onnnnnnnggo.",
    ".onnnnnnnnno.",
    "..oonnnnnoo..",
    "....ooooo....",
  ],
];

/* Cascarón roto (13 x 8 píxeles) para los huevos de progreso */
const CASCARON_PIXELES = [
  "..oo..oo..oo.",
  "ooccooccoocco",
  "occccccccccco",
  "occccccccccco",
  "ocCCCCCccccco",
  "occCCCcccccco",
  ".ooocccccooo.",
  "....ooooo....",
];

/* Chulo verde (11 x 11 píxeles) para los huevos acertados */
const CHULO_PIXELES = [
  "...........",
  ".......oooo",
  "......ooggo",
  "ooo..ooggoo",
  "ogoooogggo.",
  "gggoogggoo.",
  "oggggggoo..",
  "ooggggoo...",
  ".ooggoo....",
  "..oooo.....",
  "...........",
];

/* Equis roja (11 x 11 píxeles) para los huevos fallados */
const EQUIS_PIXELES = [
  "oooo...oooo",
  "oggoo.ooggo",
  "ogggooogggo",
  "oogggogggoo",
  ".oogggggoo.",
  "..oogggoo..",
  ".oogggggoo.",
  "oogggogggoo",
  "ogggooogggo",
  "oggoo.ooggo",
  "oooo...oooo",
];

/* Huevo dorado (13 x 16 píxeles): pregunta 8, el reto del jefe */
const HUEVO_DORADO_PIXELES = [
  "....ooooo....",
  "..oohhhhhoo..",
  ".ohhhhhhhhho.",
  ".ohhhyyyyyyo.",
  "ohhhyyyyyyyyo",
  "ohhyyyysyyyyo",
  "ohyyyyysyyyyo",
  "oyyysyyyyyyyo",
  "oyyysyyyyyyyo",
  "oyyyyyyyysyyo",
  "oyyyyyyyysyyo",
  "oyyysyyyyyyyo",
  ".oyyysyyyyyo.",
  ".oysyyyyyyyo.",
  "..oosyyyyoo..",
  "....ooooo....",
];

/* Jefe 1: Ratón Travieso (20 x 19 píxeles) */
const RATON_PIXELES = [
  "...ooo........ooo...",
  "..ooooo......ooooo..",
  ".ogggggo....ogggggo.",
  "oggppggo....oggppggo",
  "oggppggo....oggppggo",
  ".oggggooooooooggggo.",
  "..oggggggggggggggo..",
  "..oggggggggggggggo..",
  "..oggggggggggggggo..",
  "..oggwnnggggwnnggo..",
  "..oggwnnggggwnnggo..",
  "..oggnnnggggnnnggo..",
  "..oggggggggggggggo..",
  "koggllllllllllggo..k",
  ".ogglllllpplllllggo.",
  "k.oggllllttllllggo.k",
  "...oggllkkkkllggo...",
  "....ooggggggggoo....",
  ".....oppo..oppo.....",
];

/* Jefe 2: Espantapájaros Dormilón (20 x 22 píxeles) */
const ESPANTAPAJAROS_PIXELES = [
  ".......oooooo.......",
  "......ohhhhhho......",
  "......ohhhhhho......",
  "......oHHHHHHo......",
  "..ohhhhhhhhhhhhhho..",
  "yyooooooooooooooooyy",
  "....oooooooooooo....",
  "....osssssssssSo....",
  "....oskkksskkkSo....",
  "....ossssSSsssSo....",
  "....osskskskskSo....",
  "yyyyooooooooooooyyyy",
  "oooooooooooooooooooo",
  "ccccocrccrrccrcocccc",
  "ccccocrccyyccrcocccc",
  "ooooorrrrrrrrrrooooo",
  "yyy.ocrccyyccrco.yyy",
  "....oooooooooooo....",
  "........ommo........",
  "........ommo........",
  "........ommo........",
  "........ommo........",
];

/* Jefe 3: Zorro Astuto (22 x 18 píxeles) */
const ZORRO_PIXELES = [
  "...nn....nn...........",
  "..nnnn..nnnn..........",
  ".orrrro.orrrro........",
  ".orrrro.orrrro........",
  ".orrrrrrrrrrrrooooooo.",
  "orrrrrrrrrrrrrrowwwwwo",
  "orrrRRrrrRRRrrrowwwwwo",
  "orrggngrrrggngrowwwwwo",
  "owwwwwrrrrrrrroowwwwwo",
  "nnwwwwrrrrrrrroorrrrro",
  "owwwwwrrrrrrrrorrrrrro",
  ".oooooooooooooorrrrrRo",
  ".....oooooooooorrrrrRo",
  ".....owwwrRrroorrrrrRo",
  ".....owwwrRrrooooooooo",
  ".....owwwrrrro........",
  ".....ooooooooo........",
  ".....nnn...nnn........",
];

/* Jefe 4: Cuervo Granjero (20 x 20 píxeles) */
const CUERVO_PIXELES = [
  "......ohhhhhho......",
  ".....ohhhhhhhho.....",
  ".....ohhhhhhhho.....",
  ".....oHHHHHHHHo.....",
  "..ohhhhhhhhhhhhhho..",
  ".oooooooooooooooooo.",
  "...occCCCccccccco...",
  "...oceeecccceeeco...",
  "...ocenecccccenec...",
  "...oceeecccceeeco...",
  "...occccbBBbcccco...",
  "....oooobBBboooo....",
  "....oCCccccccCCo....",
  "....oCCccccccCCo....",
  "....oCCccccccCCo....",
  "....oCCccccccCCo....",
  "....occcccccccco....",
  ".....oooooooooo.....",
  "......bb....bb......",
  ".....BBB....BBB.....",
];

/* Jefe 5: Toro Bravo (22 x 21 píxeles) */
const TORO_PIXELES = [
  "..oooo..........oooo..",
  ".owwwwo........owwwwo.",
  "owwwwo..........owwwwo",
  "owwwoooooooooooooowwwo",
  "....oooooooooooooo....",
  ".ooobbbbbbbbbbbbbbooo.",
  "obbobbbbbbbbbbbbbbobbo",
  "oooobrrrrbbbbrrrrboooo",
  "...obeenbbbbbbneebo...",
  "...obnnnbbbbbbnnnbo...",
  "...obbbbbbbbbbbbbbo...",
  "...obboooooooooobbo...",
  "...obbossssssssobbo...",
  "...obbosnnssnnsobbo...",
  "...obbossssssssobbo...",
  "...obboooooooooobbo...",
  "....bbbbboyyobbbbb....",
  "...obbbbboYYobbbbbo...",
  "....bbbbboooobbbbb....",
  "...obbbbbbbbbbbbbbo...",
  "....oooooooooooooo....",
];

/* Jefes en orden de nivel: filas, paleta y viewBox */
const JEFES = [
  { filas: RATON_PIXELES, paleta: PALETA_RATON, vista: "0 0 20 19" },
  { filas: ESPANTAPAJAROS_PIXELES, paleta: PALETA_ESPANTAPAJAROS, vista: "0 0 20 22" },
  { filas: ZORRO_PIXELES, paleta: PALETA_ZORRO, vista: "0 0 22 18" },
  { filas: CUERVO_PIXELES, paleta: PALETA_CUERVO, vista: "0 0 20 20" },
  { filas: TORO_PIXELES, paleta: PALETA_TORO, vista: "0 0 22 21" },
];

/* Nido de paja (36 x 11 píxeles) */
const NIDO_PIXELES = [
  "......oao.......oaao.......oto......",
  "....oooooooooooooooooooooooooooo....",
  ".oootttbtattbtttabttttbatttbttatooo.",
  "ottbttttbtattbtttabttttbatttbttatbto",
  "otttbttttbtattbtttabttttbatttbttatbo",
  "ottttbttttbtattbtttabttttbatttbttato",
  ".ottttbttttbtattbtttabttttbatttbtto.",
  "..ooottbttttbtattbtttabttttbattooo..",
  ".....oooottttbtattbtttabtttoooo.....",
  ".........ooooobtattbttooooo.........",
  "..............oooooooo..............",
];

/* ==========================================================
   crearSvgPixel(filas, paleta, opciones)
   ----------------------------------------------------------
   Devuelve los <rect> de una cuadrícula de píxeles.
   - Cada fila se recorre de izquierda a derecha y los píxeles
     seguidos del mismo color se unen en un solo rectángulo.
   - El carácter "." es transparente.
   - "opciones.grupos" permite envolver ciertos caracteres en un
     <g class="..."> (por ejemplo, las alas de la gallina).
   ========================================================== */
function crearSvgPixel(filas, paleta, opciones) {
  opciones = opciones || {};
  var grupos = opciones.grupos || {};
  var ancho = filas[0].length;
  var alto = filas.length;
  var sueltos = [];
  var porGrupo = {};

  for (var r = 0; r < alto; r++) {
    var c = 0;
    while (c < ancho) {
      var caracter = filas[r][c];
      if (caracter === "." || !paleta[caracter]) {
        c++;
        continue;
      }
      var inicio = c;
      while (c < ancho && filas[r][c] === caracter) {
        c++;
      }
      var rect =
        '<rect x="' + inicio + '" y="' + r + '" width="' + (c - inicio) + '" height="1" style="fill:' +
        paleta[caracter] + '"></rect>';
      var claseGrupo = grupos[caracter];
      if (claseGrupo) {
        if (!porGrupo[claseGrupo]) {
          porGrupo[claseGrupo] = [];
        }
        porGrupo[claseGrupo].push(rect);
      } else {
        sueltos.push(rect);
      }
    }
  }

  var salida = sueltos.join("");
  for (var nombreGrupo in porGrupo) {
    if (Object.prototype.hasOwnProperty.call(porGrupo, nombreGrupo)) {
      salida += '<g class="' + nombreGrupo + '">' + porGrupo[nombreGrupo].join("") + "</g>";
    }
  }
  return salida;
}

/* ==========================================================
   crearGallinaSvg()
   Devuelve el SVG completo de la gallina.
   ========================================================== */
function crearGallinaSvg() {
  var rects = crearSvgPixel(GALLINA_PIXELES, PALETA_GALLINA, {
    grupos: { i: "ala ala--izq", d: "ala ala--der" },
  });
  return (
    '<svg class="gallina-svg" viewBox="0 0 22 27" aria-hidden="true" focusable="false" shape-rendering="crispEdges">' +
    rects +
    "</svg>"
  );
}

/* ==========================================================
   crearHuevoSvg(nivel)
   Devuelve el SVG del huevo del nivel indicado (1 a 5).
   ========================================================== */
function crearHuevoSvg(nivel) {
  var indice = nivel - 1;
  if (indice < 0 || indice >= HUEVOS_PIXELES.length) {
    indice = 0;
  }
  return (
    '<svg class="huevo-svg" viewBox="0 0 13 16" aria-hidden="true" focusable="false" shape-rendering="crispEdges">' +
    crearSvgPixel(HUEVOS_PIXELES[indice], PALETA_HUEVO) +
    "</svg>"
  );
}

/* ==========================================================
   crearCascaronSvg()
   Devuelve el SVG del cascarón roto (huevo ya respondido).
   ========================================================== */
function crearCascaronSvg() {
  return (
    '<svg class="cascaron-svg" viewBox="0 0 13 8" aria-hidden="true" focusable="false" shape-rendering="crispEdges">' +
    crearSvgPixel(CASCARON_PIXELES, PALETA_HUEVO) +
    "</svg>"
  );
}

/* ==========================================================
   crearChuloSvg()
   Devuelve el SVG del chulo verde (acierto).
   ========================================================== */
function crearChuloSvg() {
  return (
    '<svg class="sello-svg" viewBox="0 0 11 11" aria-hidden="true" focusable="false" shape-rendering="crispEdges">' +
    crearSvgPixel(CHULO_PIXELES, PALETA_CHULO) +
    "</svg>"
  );
}

/* ==========================================================
   crearEquisSvg()
   Devuelve el SVG de la equis roja (fallo).
   ========================================================== */
function crearEquisSvg() {
  return (
    '<svg class="sello-svg" viewBox="0 0 11 11" aria-hidden="true" focusable="false" shape-rendering="crispEdges">' +
    crearSvgPixel(EQUIS_PIXELES, PALETA_EQUIS) +
    "</svg>"
  );
}

/* ==========================================================
   crearNidoSvg()
   Devuelve el SVG del nido de paja.
   ========================================================== */
function crearNidoSvg() {
  return (
    '<svg class="nido-svg" viewBox="0 0 36 11" aria-hidden="true" focusable="false" shape-rendering="crispEdges">' +
    crearSvgPixel(NIDO_PIXELES, PALETA_NIDO) +
    "</svg>"
  );
}

/* ==========================================================
   crearHuevoDoradoSvg()
   Devuelve el SVG del huevo dorado (pregunta 8, reto del jefe).
   ========================================================== */
function crearHuevoDoradoSvg() {
  return (
    '<svg class="huevo-svg huevo-svg--dorado" viewBox="0 0 13 16" aria-hidden="true" focusable="false" shape-rendering="crispEdges">' +
    crearSvgPixel(HUEVO_DORADO_PIXELES, PALETA_HUEVO_DORADO) +
    "</svg>"
  );
}

/* ==========================================================
   crearJefeSvg(nivel)
   Devuelve el SVG del jefe de la granja (nivel 1 a 5).
   ========================================================== */
function crearJefeSvg(nivel) {
  var indice = nivel - 1;
  if (typeof nivel !== "number" || Math.floor(nivel) !== nivel || indice < 0 || indice >= JEFES.length) {
    indice = 0;
  }
  var jefe = JEFES[indice];
  return (
    '<svg class="jefe-svg" viewBox="' + jefe.vista + '" aria-hidden="true" focusable="false" shape-rendering="crispEdges">' +
    crearSvgPixel(jefe.filas, jefe.paleta) +
    "</svg>"
  );
}

/* ==========================================================
   FONDOS DE LAS 5 GRANJAS DEL MODO HISTORIA
   Cada nivel tiene su propio paisaje pixel art en SVG:
   1 amanecer, 2 maizal, 3 arroyo, 4 molino, 5 colina de noche.
   ========================================================== */

/* Rectángulo de color para los fondos */
function rectFondo(x, y, ancho, alto, color) {
  return (
    '<rect x="' + x + '" y="' + y + '" width="' + ancho + '" height="' + alto + '" fill="' + color + '"></rect>'
  );
}

/* Nube pixelada que se mueve despacio con la clase "nube" */
function nubeFondo(x, y, clara, sombra, clase) {
  return (
    '<g class="' + clase + '">' +
    rectFondo(x + 10, y + 2, 18, 10, clara) +
    rectFondo(x + 26, y, 18, 10, clara) +
    rectFondo(x + 40, y + 4, 14, 8, clara) +
    rectFondo(x + 6, y + 8, 52, 14, clara) +
    rectFondo(x + 6, y + 18, 52, 4, sombra) +
    "</g>"
  );
}

/* Pasto verde común (nivel 1 y 3) */
function pastoFondo() {
  return (
    rectFondo(0, 176, 480, 94, "#74BE3D") +
    rectFondo(0, 176, 480, 5, "#8FD65A") +
    rectFondo(0, 228, 480, 30, "#68B237") +
    rectFondo(0, 258, 480, 12, "#5A9E2C")
  );
}

/* Nivel 1: Granja del Amanecer */
function fondoAmanecer() {
  var s = "";
  /* Cielo de amanecer */
  s += rectFondo(0, 0, 480, 70, "#F28C6B");
  s += rectFondo(0, 70, 480, 52, "#F9AE72");
  s += rectFondo(0, 122, 480, 54, "#FFD08F");
  /* Sol asomando por el horizonte */
  s += rectFondo(104, 132, 44, 14, "#FFE27A");
  s += rectFondo(94, 146, 64, 14, "#FFE27A");
  s += rectFondo(84, 160, 84, 16, "#FFE27A");
  s += rectFondo(112, 136, 28, 12, "#FFF3B0");
  s += rectFondo(102, 148, 48, 12, "#FFF3B0");
  /* Colinas lejanas */
  s += rectFondo(0, 156, 130, 20, "#D98F6C");
  s += rectFondo(110, 164, 160, 12, "#D98F6C");
  s += rectFondo(300, 160, 180, 16, "#D98F6C");
  /* Nubes */
  s += nubeFondo(40, 30, "#FFE3D0", "#F2BFA8", "nube nube--1");
  s += nubeFondo(196, 14, "#FFE9DA", "#F2BFA8", "nube nube--2");
  s += nubeFondo(318, 52, "#FFE3D0", "#F2BFA8", "nube nube--3");
  /* Pasto */
  s += pastoFondo();
  /* Granero rojo */
  s += rectFondo(386, 72, 28, 8, "#D7DDE0");
  s += rectFondo(374, 80, 52, 8, "#E8ECEE");
  s += rectFondo(362, 88, 76, 8, "#F4F6F7");
  s += rectFondo(350, 96, 100, 8, "#F4F6F7");
  s += rectFondo(348, 104, 104, 8, "#D7DDE0");
  s += rectFondo(346, 112, 108, 4, "#B8C0C6");
  s += rectFondo(354, 116, 84, 60, "#C8372D");
  s += rectFondo(422, 116, 16, 60, "#A62A22");
  s += rectFondo(390, 120, 12, 12, "#4A2E22");
  s += rectFondo(392, 122, 8, 8, "#FFF4C2");
  s += rectFondo(382, 138, 28, 38, "#F2F2F2");
  s += rectFondo(385, 141, 22, 35, "#8E231C");
  s += rectFondo(395, 141, 2, 35, "#F2F2F2");
  s += rectFondo(385, 157, 22, 2, "#F2F2F2");
  s += rectFondo(414, 136, 14, 14, "#F2F2F2");
  s += rectFondo(416, 138, 10, 10, "#9FDCF5");
  /* Valla de madera a la izquierda */
  for (var i = 0; i < 5; i++) {
    s += rectFondo(24 + i * 26, 192, 6, 40, "#8A5A2B");
  }
  s += rectFondo(20, 202, 128, 5, "#A66B36") + rectFondo(20, 218, 128, 5, "#A66B36");
  /* Matas de pasto */
  [[24, 208], [118, 236], [212, 194], [304, 224], [446, 204], [150, 256], [70, 254], [332, 254]].forEach(function (p) {
    s += rectFondo(p[0], p[1], 3, 8, "#5A9E2C") + rectFondo(p[0] + 5, p[1] + 4, 3, 5, "#5A9E2C");
  });
  /* Florecitas */
  s += rectFondo(58, 212, 6, 6, "#FFFFFF") + rectFondo(60, 214, 2, 2, "#FFD93B");
  s += rectFondo(258, 246, 6, 6, "#FFFFFF") + rectFondo(260, 248, 2, 2, "#FFD93B");
  s += rectFondo(328, 208, 6, 6, "#FF9AC9") + rectFondo(330, 210, 2, 2, "#FFD93B");
  s += rectFondo(446, 228, 6, 6, "#FFFFFF") + rectFondo(448, 230, 2, 2, "#FFD93B");
  return s;
}

/* Nivel 2: Granja del Maizal */
function fondoMaizal() {
  var s = "";
  /* Cielo de mediodía */
  s += rectFondo(0, 0, 480, 104, "#3FA9E0");
  s += rectFondo(0, 104, 480, 60, "#7AD0F2");
  /* Sol alto */
  s += rectFondo(384, 10, 20, 8, "#FFE45C");
  s += rectFondo(374, 18, 40, 8, "#FFE45C");
  s += rectFondo(366, 26, 56, 24, "#FFE45C");
  s += rectFondo(374, 50, 40, 8, "#FFE45C");
  s += rectFondo(384, 58, 20, 8, "#FFE45C");
  s += rectFondo(380, 30, 16, 16, "#FFF3A6");
  /* Nubes */
  s += nubeFondo(34, 30, "#FFFFFF", "#D7EEF9", "nube nube--1");
  s += nubeFondo(196, 44, "#FFFFFF", "#D7EEF9", "nube nube--2");
  /* Campo lejano */
  s += rectFondo(0, 150, 480, 30, "#8FCB4A");
  s += rectFondo(0, 164, 480, 16, "#7DBF3D");
  /* Granero rojo lejano a la izquierda */
  s += rectFondo(36, 118, 12, 6, "#D7DDE0");
  s += rectFondo(28, 124, 28, 6, "#F4F6F7");
  s += rectFondo(20, 130, 44, 6, "#F4F6F7");
  s += rectFondo(18, 136, 48, 4, "#B8C0C6");
  s += rectFondo(24, 140, 36, 34, "#C8372D");
  s += rectFondo(34, 152, 16, 22, "#8E231C");
  s += rectFondo(36, 154, 2, 20, "#F2F2F2") + rectFondo(34, 162, 16, 2, "#F2F2F2");
  /* Tierra */
  s += rectFondo(0, 176, 480, 94, "#7A4F24");
  s += rectFondo(0, 176, 480, 6, "#96682F");
  s += rectFondo(0, 248, 480, 22, "#684118");
  /* Filas de maíz (12 plantas de dos alturas) */
  for (var i = 0; i < 12; i++) {
    var x = 10 + i * 40;
    var alto = i % 2 === 0 ? 86 : 70;
    var y = 252 - alto;
    s += rectFondo(x, y, 4, alto, "#3F7F1F");
    s += rectFondo(x - 12, y + 18, 14, 4, "#5FA62F");
    s += rectFondo(x + 2, y + 30, 16, 4, "#5FA62F");
    s += rectFondo(x - 14, y + 46, 16, 4, "#4E9228");
    s += rectFondo(x + 2, y + 58, 14, 4, "#4E9228");
    s += rectFondo(x - 10, y + 68, 12, 4, "#5FA62F");
    /* Mazorca */
    s += rectFondo(x + 6, y + 36, 8, 16, "#FFD93B");
    s += rectFondo(x + 6, y + 36, 8, 4, "#E8A800");
    s += rectFondo(x + 8, y + 40, 2, 8, "#FFF3A6");
    s += rectFondo(x + 7, y + 52, 6, 4, "#5FA62F");
  }
  return s;
}

/* Nivel 3: Granja del Arroyo */
function fondoArroyo() {
  var s = "";
  /* Cielo de tarde */
  s += rectFondo(0, 0, 480, 86, "#58B4E0");
  s += rectFondo(0, 86, 480, 54, "#8FD3EE");
  s += rectFondo(0, 140, 480, 36, "#FFE0A8");
  /* Sol bajo */
  s += rectFondo(66, 96, 28, 8, "#FFE27A");
  s += rectFondo(58, 104, 44, 16, "#FFE27A");
  s += rectFondo(66, 120, 28, 8, "#FFE27A");
  s += rectFondo(66, 104, 28, 12, "#FFF3B0");
  /* Nubes */
  s += nubeFondo(228, 28, "#FFFFFF", "#CFEAF7", "nube nube--1");
  s += nubeFondo(352, 58, "#FFF3E2", "#F2CFB0", "nube nube--2");
  /* Colinas */
  s += '<polygon points="0,176 0,150 50,138 104,150 150,134 210,152 260,140 320,154 380,138 440,150 480,142 480,176" fill="#6FA85A"></polygon>';
  s += '<polygon points="0,176 0,162 70,154 140,164 230,156 310,166 400,156 480,164 480,176" fill="#5E964C"></polygon>';
  /* Pasto */
  s += pastoFondo();
  /* Arroyo: sale del horizonte y se ensancha hacia abajo */
  s += '<polygon points="224,176 256,176 304,212 372,270 132,270 200,212" fill="#2E9FD8"></polygon>';
  s += '<polygon points="234,176 248,176 280,212 328,270 180,270 220,212" fill="#6FD6F5"></polygon>';
  s += rectFondo(230, 184, 20, 4, "#C9F2FF");
  s += rectFondo(222, 200, 34, 4, "#C9F2FF");
  s += rectFondo(262, 224, 26, 4, "#C9F2FF");
  s += rectFondo(204, 238, 30, 4, "#C9F2FF");
  s += rectFondo(286, 252, 28, 4, "#C9F2FF");
  s += rectFondo(168, 258, 34, 4, "#9FE6FA");
  /* Puente de madera */
  s += rectFondo(142, 208, 6, 26, "#7A4A22");
  s += rectFondo(334, 208, 6, 26, "#7A4A22");
  s += rectFondo(186, 208, 6, 22, "#7A4A22");
  s += rectFondo(298, 208, 6, 22, "#7A4A22");
  s += rectFondo(150, 196, 190, 6, "#D9A066");
  s += rectFondo(146, 202, 198, 6, "#B5793F");
  s += rectFondo(142, 182, 6, 16, "#7A4A22");
  s += rectFondo(334, 182, 6, 16, "#7A4A22");
  s += rectFondo(142, 180, 198, 5, "#D9A066");
  /* Juncos a la orilla */
  for (var i = 0; i < 4; i++) {
    var xj = 176 + i * 12;
    s += rectFondo(xj, 226, 3, 34, "#3F7F1F");
    s += rectFondo(xj - 1, 226, 5, 10, "#7A4A22");
  }
  /* Árbol a la derecha */
  s += rectFondo(430, 150, 10, 46, "#7A4A22");
  s += rectFondo(424, 110, 40, 26, "#3F8F2F");
  s += rectFondo(412, 122, 64, 26, "#4FA53A");
  s += rectFondo(420, 100, 34, 12, "#57B342");
  s += rectFondo(436, 112, 20, 8, "#7CCB55");
  /* Flores */
  s += rectFondo(60, 214, 6, 6, "#FFFFFF") + rectFondo(62, 216, 2, 2, "#FFD93B");
  s += rectFondo(96, 242, 6, 6, "#FF9AC9") + rectFondo(98, 244, 2, 2, "#FFD93B");
  s += rectFondo(390, 236, 6, 6, "#FFFFFF") + rectFondo(392, 238, 2, 2, "#FFD93B");
  return s;
}

/* Nivel 4: Granja del Molino */
function fondoMolino() {
  var s = "";
  /* Cielo de atardecer */
  s += rectFondo(0, 0, 480, 58, "#3B2A6B");
  s += rectFondo(0, 58, 480, 42, "#7E3C70");
  s += rectFondo(0, 100, 480, 40, "#C9506A");
  s += rectFondo(0, 140, 480, 36, "#EF8E4E");
  /* Sol poniéndose */
  s += rectFondo(64, 112, 34, 10, "#FFE08A");
  s += rectFondo(54, 122, 54, 22, "#FFE08A");
  s += rectFondo(44, 144, 74, 22, "#FFE08A");
  s += rectFondo(66, 124, 30, 18, "#FFF3B8");
  s += rectFondo(58, 142, 46, 18, "#FFF3B8");
  /* Nubes teñidas de naranja */
  s += nubeFondo(110, 22, "#F2A07A", "#C26A7A", "nube nube--1");
  s += nubeFondo(248, 40, "#F7B48A", "#C26A7A", "nube nube--2");
  /* Colina */
  s += '<polygon points="0,196 0,168 80,158 160,172 240,152 330,166 410,150 480,162 480,196" fill="#4F5A2E"></polygon>';
  /* Campo de trigo */
  s += rectFondo(0, 192, 480, 78, "#C9963A");
  s += rectFondo(0, 192, 480, 5, "#E0B04E");
  s += rectFondo(0, 240, 480, 30, "#B07F2C");
  s += rectFondo(0, 258, 480, 12, "#966A22");
  /* Espigas de trigo */
  for (var i = 0; i < 12; i++) {
    var xi = 12 + i * 40;
    s += rectFondo(xi, 230, 3, 26, "#8A5A22");
    s += rectFondo(xi - 3, 222, 9, 10, "#F2C94C");
    s += rectFondo(xi - 1, 218, 5, 6, "#FFD93B");
  }
  /* Molino */
  s += '<polygon points="338,192 362,92 398,92 422,192" fill="#CFC3A8"></polygon>';
  s += '<polygon points="384,92 398,92 422,192 396,192" fill="#A89A7F"></polygon>';
  s += '<polygon points="354,94 380,62 406,94" fill="#7A3B2E"></polygon>';
  s += rectFondo(380, 60, 16, 6, "#5A2A20");
  s += rectFondo(368, 160, 18, 32, "#5A3A22");
  s += rectFondo(370, 162, 14, 30, "#7A4A22");
  s += rectFondo(372, 120, 14, 16, "#FFD93B");
  s += rectFondo(374, 122, 10, 12, "#FFF3A6");
  s += rectFondo(370, 192, 50, 6, "#8A7A5E");
  /* Aspas que giran con CSS (centro en 384, 96) */
  s +=
    '<g class="aspa">' +
    rectFondo(376, 32, 16, 58, "#7A4A22") +
    rectFondo(380, 36, 8, 50, "#F2E6C9") +
    rectFondo(376, 102, 16, 58, "#7A4A22") +
    rectFondo(380, 106, 8, 50, "#F2E6C9") +
    rectFondo(320, 88, 58, 16, "#7A4A22") +
    rectFondo(324, 92, 50, 8, "#F2E6C9") +
    rectFondo(390, 88, 58, 16, "#7A4A22") +
    rectFondo(394, 92, 50, 8, "#F2E6C9") +
    rectFondo(376, 88, 16, 16, "#5A2A20") +
    "</g>";
  /* Valla */
  for (var j = 0; j < 5; j++) {
    s += rectFondo(24 + j * 28, 196, 6, 34, "#5A3A22");
  }
  s += rectFondo(20, 206, 140, 5, "#7A4A22") + rectFondo(20, 220, 140, 5, "#7A4A22");
  return s;
}

/* Nivel 5: Granja de la Colina (de noche) */
function fondoColina() {
  var s = "";
  /* Cielo de noche */
  s += rectFondo(0, 0, 480, 90, "#0F1638");
  s += rectFondo(0, 90, 480, 70, "#1B2A5C");
  s += rectFondo(0, 160, 480, 40, "#2C3F7A");
  /* Estrellas (posiciones fijas, sin azar) */
  var estrellas = [
    [22, 18, 3, "#FFF3B0"], [58, 48, 2, "#FFFFFF"], [96, 22, 3, "#FFF3B0"], [140, 62, 2, "#9FD0FF"],
    [176, 30, 3, "#FFFFFF"], [214, 74, 2, "#FFF3B0"], [252, 18, 3, "#FFF3B0"], [286, 52, 2, "#FFFFFF"],
    [318, 26, 3, "#9FD0FF"], [352, 70, 2, "#FFF3B0"], [372, 18, 2, "#FFFFFF"], [448, 78, 3, "#FFF3B0"],
    [462, 24, 2, "#FFFFFF"], [132, 96, 2, "#FFF3B0"], [300, 100, 2, "#FFFFFF"], [40, 82, 2, "#9FD0FF"],
    [236, 44, 2, "#9FD0FF"], [414, 112, 2, "#FFF3B0"]
  ];
  for (var i = 0; i < estrellas.length; i++) {
    s += rectFondo(estrellas[i][0], estrellas[i][1], estrellas[i][2], estrellas[i][2], estrellas[i][3]);
  }
  /* Luna */
  s += rectFondo(412, 20, 12, 6, "#FFF3B0");
  s += rectFondo(404, 26, 28, 8, "#FFF3B0");
  s += rectFondo(398, 34, 40, 16, "#FFF3B0");
  s += rectFondo(404, 50, 28, 8, "#FFF3B0");
  s += rectFondo(412, 58, 12, 6, "#FFF3B0");
  s += rectFondo(420, 30, 14, 10, "#0F1638");
  s += rectFondo(426, 30, 8, 14, "#0F1638");
  s += rectFondo(420, 40, 8, 4, "#0F1638");
  /* Nubes oscuras */
  s += nubeFondo(70, 36, "#2A3A6E", "#1F2C58", "nube nube--1");
  s += nubeFondo(260, 14, "#24335F", "#1B2748", "nube nube--2");
  /* Colina lejana */
  s += '<polygon points="0,200 0,172 90,150 190,166 300,140 400,158 480,148 480,200" fill="#1E2E4E"></polygon>';
  /* Colina principal */
  s += '<polygon points="0,270 0,206 80,190 170,176 260,152 350,160 420,178 480,190 480,270" fill="#1F3A2E"></polygon>';
  s += '<polygon points="0,270 0,240 120,222 250,214 380,222 480,236 480,270" fill="#182B24"></polygon>';
  /* Granja en la colina con ventanas encendidas */
  s += rectFondo(296, 138, 54, 26, "#3A2A22");
  s += '<polygon points="290,138 323,112 356,138" fill="#5A2E28"></polygon>';
  s += rectFondo(334, 116, 10, 24, "#3A2A22");
  s += rectFondo(300, 146, 10, 10, "#FFD93B") + rectFondo(336, 146, 10, 10, "#FFD93B");
  s += rectFondo(302, 148, 6, 6, "#FFF3A6") + rectFondo(338, 148, 6, 6, "#FFF3A6");
  s += rectFondo(320, 150, 8, 14, "#5A3A22");
  /* Valla que sigue la ladera */
  for (var j = 0; j < 9; j++) {
    var xv = 150 + j * 24;
    var yv = 178 - Math.round(j * 1.7);
    s += rectFondo(xv, yv, 4, 20, "#182B24");
    if (j < 8) {
      s += rectFondo(xv, yv + 8, 28, 4, "#182B24");
    }
  }
  /* Árbol oscuro a la izquierda */
  s += rectFondo(52, 172, 8, 42, "#101E1A");
  s += rectFondo(36, 138, 40, 24, "#122A22");
  s += rectFondo(28, 152, 56, 22, "#122A22");
  s += rectFondo(44, 128, 28, 14, "#16362A");
  /* Luciérnagas */
  var luces = [[116, 236], [186, 208], [262, 248], [348, 232], [406, 250], [436, 214]];
  for (var k = 0; k < luces.length; k++) {
    s += rectFondo(luces[k][0], luces[k][1], 4, 4, "#FFE27A");
  }
  return s;
}

/* ==========================================================
   crearFondoGranjaSvg(nivel)
   Devuelve el fondo SVG completo de la granja del nivel.
   ========================================================== */
function crearFondoGranjaSvg(nivel) {
  var escenas = [fondoAmanecer, fondoMaizal, fondoArroyo, fondoMolino, fondoColina];
  var indice = nivel - 1;
  if (typeof nivel !== "number" || Math.floor(nivel) !== nivel || indice < 0 || indice >= escenas.length) {
    indice = 0;
  }
  return (
    '<svg class="fondo-escena" viewBox="0 0 480 270" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false" shape-rendering="crispEdges">' +
    escenas[indice]() +
    "</svg>"
  );
}
