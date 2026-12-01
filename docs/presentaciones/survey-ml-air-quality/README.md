# Presentación: Machine Learning for Urban Air Quality Analytics (survey)

Presentación animada del survey [arXiv 2310.09620](https://arxiv.org/abs/2310.09620) (Han, Zhang, Liu, Xiong · HKUST · 2023).

**En línea:** [survey-ml-air-quality.vercel.app](https://survey-ml-air-quality.vercel.app)

## Cómo abrirla

Abre `index.html` en Chrome. Todo está en esta carpeta (GSAP, Three.js y fuentes incluidos), así que funciona sin internet.

| Tecla | Acción |
| --- | --- |
| Espacio, →, Enter | Siguiente paso |
| ←, Retroceso | Paso anterior |
| F | Pantalla completa |
| Inicio / Fin | Primer / último paso |

Para ir a un paso concreto agrega `#n` a la URL (por ejemplo `index.html#106` es el mapa general completo).

## Estructura (116 pasos)

| Escena | Pasos | Qué muestra |
| --- | --- | --- |
| Portada | 1 | Partículas de smog (Three.js) sobre la ciudad |
| ¿Qué es este paper? | 7 | Tipo, autores, fecha, cómo se hizo, qué aporta, por qué es difícil |
| Índice | 2 | Las 3 partes; luego el mapa se abre en sus 7 secciones |
| El mapa | 96 | Una ciudad ilustrada: cada sección es un lugar. Intro del lugar → cada subsección se abre y sus métodos entran como viñetas → las viñetas se encogen a miniaturas y la subsección pasa al riel → sección completa → el lugar se encoge a postal en el mapa general (solo secciones y subsecciones) |
| ¿Dónde está hoy? | 10 | 9 hitos 2023–2026 con enlaces (Microsoft Aurora incluido) |

## Cómo editarla

- `js/data.js`: el contenido. `TREE` es el árbol del mapa (sección → subsección → método, con `tags` de papers), `PAL` las paletas por sección y `WHERE` los hitos recientes.
- `js/mundo.js`: el kit de ilustración plana (edificios, estaciones, sensores, satélite, personas…) y los 7 lugares.
- `js/vinetas.js`: una viñeta ilustrada por método (600×400).
- `js/bg.js`: los fondos pintados por sección (noche, niebla, brasas, mapa topográfico, tormenta, archivo, amanecer, aurora), dibujados una vez en canvas.
- `js/icons.js`: un ícono animado por concepto (SVG de 100×100). Solo se anima la tarjeta en foco.
- `js/deck.js`: escenas, layout del mapa y navegación. Cada escena tiene `go(k, tl)`, que lleva la escena al paso `k`.
- `css/deck.css`: estilos y animaciones de los íconos.

Agregar un método al mapa es agregar un objeto en `TREE`: el número de pasos y el reacomodo del mapa se calculan solos.

## Despliegue

Es un sitio estático. Desde esta carpeta: `npx vercel deploy --prod`.
