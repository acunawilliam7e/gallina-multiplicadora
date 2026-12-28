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
   - NIDO_PIXELES: nido de paja.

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
