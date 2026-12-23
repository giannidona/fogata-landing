# Identidad de la landing de Fogata

**Tesis:** bajar por la página es un bloque de foco. El reloj de la barra arranca en 25:00 y llega a 0:00 con el scroll; mientras lees, Lumi y Tero levantan un edificio en la isla del juego.

Los colores, bordes y botones salen de la app. Si cambian allá, cambian acá.

## Color (`app/globals.css`)
| Token | Valor | Uso |
|---|---|---|
| `--crema` | #FFF8EE | papel, tarjetas |
| `--pergamino` | #F3E7D3 | superficies dentro del papel |
| `--borde` | #E6D5BC | borde de 2 px y canto duro |
| `--tinta` / `--tinta2` | #2B2330 / #6B5F66 | texto |
| `--brasa` | #E8743B | avance (barras, reloj) |
| `--brasa-boton` | #C4562A | sólo botones (pasa contraste con blanco) |
| techo, comida, explorar, oficios, encuentro | los de las tarjetas de la app | sólo para esas categorías |

El cielo es lavanda a rosa con las nubes de la app. No se usa el naranja para resaltar palabras de un titular.

## Tipografía
- **Source Serif 4, 700**, interletrado −0,03 em, interlínea ~1: titulares, la voz del pueblo (en la app es New York).
- **Nunito**, 500 cuerpo, 700–800 interfaz, 900 números (en la app es SF Rounded).
- Japonés y coreano usan las del sistema.

## Forma
- Tarjeta 28 px de radio, carta 18, píldora 99. Sombra: un canto duro de 3 a 6 px hacia abajo, nunca difusa.
- Los botones se hunden al apretarlos.
- Los edificios van sueltos sobre el papel, sin caja.

## Movimiento
- Cámara y obra siguen el scroll con resorte. Rebote y papelitos sólo cuando algo se termina.
- `prefers-reduced-motion`: sin giro solo, sin papelitos, cámara y avance directos.

## Voz
Concreta y tranquila. Dice qué pasa ("Se acabó el tiempo. Eso queda."), sin superlativos ni promesas que la app no cumple. Nada de reseñas, puntajes o números de usuarios hasta que existan.
