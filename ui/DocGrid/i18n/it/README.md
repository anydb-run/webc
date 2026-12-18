# Struttura di base per layout di allineamento di documenti e pagine responsive

Sistema di griglia responsive basato esclusivamente su stili, che riutilizza i token di layout `Lg` per fornire il contenitore di allineamento a larghezza massima `.PageW`, la struttura a tre colonne per documenti (`.DocGrid`) e le regole di disposizione per le demo a due colonne (`.Col2`).

## Esempi di utilizzo

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Descrizione delle classi di stile

- `.PageW`：riutilizza `--w-max` (predefinito `1360px`) e `--pad-x`, mantenendo l'allineamento pixel-perfect a destra e sinistra con `.Nav` (il contenuto come la barra laterale non necessita più di compensazioni tramite margini negativi)
- `.DocGrid`: le tre colonne riempiono interamente `.PageW` (`--w-side` + `minmax(0, 1fr)` + `--w-toc`); su schermi stretti la colonna destra `.Toc` viene automaticamente nascosta e la struttura si riduce a una singola colonna
- `.DocGrid.NoSide`: layout a due colonne in assenza di navigazione a sinistra
- `.DocGrid.NoToc`: in assenza dell'indice a destra, la colonna destra viene liberata, consentendo all'area del contenuto principale di sfruttare lo spazio rimanente (compatibile con `.WideSide` e `.NoSide`)
- `.DocGrid.WideSide`: allarga la colonna sinistra (`--w-side-wide`, adatta per indici a schede cronologiche); al di sotto di `860px` la struttura si riduce a una singola colonna
- `.Col2`: contenitore a due colonne di larghezza uguale (da utilizzare con le sottoclassi `.Col`); sotto i `900px` si riduce a una singola colonna
