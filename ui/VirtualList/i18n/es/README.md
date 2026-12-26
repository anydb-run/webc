# VirtualList Lista virtual

Combinada con `Scroll`, renderiza listas largas según el rango visible, con soporte para flujo de líneas y filas de cuadrícula de igual altura. La demostración incluye diez mil registros.

`VirtualList(view, list, estimate, render, grid = false)` devuelve `{ init, reveal, unmount }`.

- `view` recibe `scrollView(inner)`; `list` es el elemento que contiene los elementos de la lista, normalmente `inner`.
- `estimate` es la altura estimada por fila, en píxeles, sin incluir el espaciado de la cuadrícula. Para una cuadrícula de varias columnas, pasar `grid = true`.
- `render(start, end)` actualiza de forma síncrona los hijos directos; el rango incluye el inicio y excluye el fin. Al hacer clic, hay que sumar `start` al índice local.
- `init(count)` reinicia la posición tras un cambio en los datos. Con hasta 32 elementos, se renderizan todos directamente.
- `reveal(index, block)` posiciona el elemento indicado; por defecto solo desplaza la distancia necesaria, aunque también se puede pasar `'center'` para centrarlo.
- `unmount()` desregistra los oyentes y restaura los estilos de marcador de posición; la gestión de los hijos de la lista corresponde al llamador.
