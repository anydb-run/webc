# VirtualList Llista virtual

Combinat amb `Scroll`, renderitza llistes llargues segons l'àrea visible i admet línies amb retorn de carro i files en graella d'alçada uniforme. La demostració inclou deu mil registres.

`VirtualList(view, list, estimate, render, grid = false)` retorna `{ init, reveal, unmount }`.

- `view` rep `scrollView(inner)`; `list` és l'element que conté les opcions i, normalment, coincideix amb `inner`.
- `estimate` és l'alçada estimada de cada fila, en píxels i sense incloure l'espaiament entre files de la graella. Per a graelles amb diverses columnes, passeu `grid = true`.
- `render(start, end)` actualitza de manera síncrona els fills directes; l'interval inclou l'inici però no pas el final. En fer-hi clic, cal afegir `start` al número d'ordre local.
- `init(count)` reinicia la posició quan canvien les dades. Si hi ha com a màxim 32 elements, els renderitza tots directament.
- `reveal(index, block)` desplaça fins a l'element especificat. Per defecte, només fa el desplaçament necessari; també es pot passar `'center'` per centrar-lo.
- `unmount()` cancel·la els escoltadors i restaura l'estil dels marcadors d'espai; els fills de la llista els gestiona qui la crida.
