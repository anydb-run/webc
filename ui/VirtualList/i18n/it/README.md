# VirtualList Elenco virtuale

Abbinato a `Scroll`, renderizza elenchi lunghi in base all'area visibile, supportando righe a più linee e righe a griglia di altezza uniforme. La demo include diecimila record.

`VirtualList(view, list, estimate, render, grid = false)` restituisce `{ init, reveal, unmount }`.

- `view` riceve `scrollView(inner)`; `list` è l'elemento che contiene le opzioni, solitamente proprio `inner`.
- `estimate` indica l'altezza stimata per ogni riga, in pixel, escluso lo spazio tra le celle della griglia. Per le griglie a più colonne, passare `grid = true`.
- `render(start, end)` aggiorna in modo sincrono i figli diretti; l'intervallo include il punto iniziale ed esclude quello finale. Per i clic, è necessario aggiungere `start` all'indice locale.
- `init(count)` azzera la posizione quando i dati cambiano. Con al massimo 32 elementi, li renderizza tutti direttamente.
- `reveal(index, block)` posiziona lo scorrimento all'elemento specificato; per impostazione predefinita, scorre solo la distanza necessaria, ma si può passare `'center'` per centrarlo.
- `unmount()` rimuove i listener e ripristina lo stile segnaposto; i figli dell'elenco sono gestiti dal chiamante.
