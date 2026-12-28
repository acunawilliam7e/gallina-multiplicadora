# 🐔 La Gallina Multiplicadora

Juego educativo para practicar las tablas de multiplicar (de 1.º a 5.º de primaria) con estética retro de Game Boy Advance.

En cada pregunta se rompe un huevo: escribe la respuesta con el teclado y ayuda a la gallina a comer maíz.

## 🎮 Cómo se juega

- Hay **5 niveles** y **8 huevos (preguntas)** en cada nivel.
- Escribe la respuesta con el teclado (solo números) y pulsa **COMPROBAR** o la tecla **Enter**.
- Si aciertas: la gallina se pone verde, come maíz, dice una frase al azar («¡CACARACUÁ!», «¡PON-QUÉ!», «¡MUY BIEN!»…) y da una vuelta de 360°. El huevo queda marcado con ✓.
- Si fallas: pierdes **25 % de vida**, la gallina se pone roja, te muestra la respuesta correcta y el huevo queda marcado con ✗.
- Debajo de los 8 huevos hay un contador: **HUEVOS ROTOS: n/8** con ✓ aciertos y ✗ fallos.
- Con **4 fallos** te quedas sin vida y vuelves a empezar desde el nivel 1.
- La vida vuelve al 100 % al comenzar cada nivel.
- No hay temporizador, no hace falta registrarse y no se guarda nada: al recargar, partida nueva.
- En el móvil se abre el teclado numérico.

### Niveles

| Nivel | Operaciones |
|-------|-------------|
| 1 | Tablas del 1 al 5 × 1 a 10 |
| 2 | Tablas del 1 al 10 × 1 a 10 |
| 3 | 2 cifras × 1 cifra (10–99 × 2–9) |
| 4 | 2 cifras × 2 cifras (10–99 × 10–99) |
| 5 | 3 cifras × 2 cifras (100–999 × 10–99) |

Cada nivel tiene su propio huevo: marrón, rayado azul y amarillo, verde-blanco-azul, rosa con corazón y beige con manchas verdes.

## ✨ Detalles

- Hecho con HTML, CSS y JavaScript puro, sin librerías ni instalación.
- Se puede abrir con doble clic en `index.html` o desde el enlace de abajo.
- Sonido básico con Web Audio; se puede apagar con el botón **SONIDO: SÍ / NO**. Cada nivel tiene su melodía y las rachas de 3, 5 u 8 aciertos seguidos añaden un destello.
- Arte pixel art original hecho con código (SVG): granja, gallina, huevos y nido.
- Responsive desde 320 px y compatible con `prefers-reduced-motion`.

## 📁 Archivos

| Archivo | Qué es |
|---------|--------|
| `index.html` | Estructura de la página: portada, HUD, pregunta y pantallas de resultado |
| `style.css` | Estilos, fondo de granja, animaciones y diseño responsive |
| `app.js` | Lógica de la partida, pantallas y sonido |
| `logica-gallina.js` | Funciones puras: preguntas, vida, respuesta y niveles |
| `dibujos-gallina.js` | Pixel art en SVG: gallina, huevos, cascarón y nido |
| `PressStart2P-Regular.ttf` | Fuente Press Start 2P |
| `OFL.txt` | Licencia de la fuente |
| `spec.md` | Especificación del juego |
| `*.paint` | Dibujos de referencia originales |

## 📜 Créditos

- Fuente **Press Start 2P** de CodeMan38, con licencia SIL Open Font License (ver `OFL.txt`).
- Código y arte pixel art: originales del proyecto.

## 🌐 Enlace directo

👉 **Jugar ahora:** <https://acunawilliam7e.github.io/gallina-multiplicadora/>
