# VirtualList Lista virtual

Combínase con `Scroll` para renderizar listas longas dentro do rango visible, admitindo quebra de liña e filas de cuadrícula de altura uniforme. A demostración inclúe dez mil rexistros.

`VirtualList(view, list, estimate, render, grid = false)` devolve `{ init, reveal, unmount }`.

- `view` recibe `scrollView(inner)`; `list` é o elemento que acolle as opcións, normalmente o propio `inner`.
- `estimate` é a altura estimada de cada fila, en píxeles, sen incluír o espazado da cuadrícula. Para cuadrículas de varias columnas, pásase `grid = true`.
- `render(start, end)` actualiza de forma síncrona os fillos directos; o intervalo inclúe o punto de partida e exclúe o de chegada. Ao facer clic, cómpre engadir `start` ao índice local.
- `init(count)` restablece a posición despois dun cambio nos datos. Cando hai no máximo 32 elementos, renderízanse todos directamente.
- `reveal(index, block)` despraza ata o elemento indicado. Por defecto, só se despraza a distancia necesaria; tamén se pode pasar `'center'` para centralo.
- `unmount()` retira os escoitas e restaura o estilo do espazo reservado. Os fillos da lista xestiónanos a parte que realiza a chamada.
