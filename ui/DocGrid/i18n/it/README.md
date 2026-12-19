# Struttura di base per layout di allineamento di documenti e pagine responsive

Sistema di griglia responsive basato esclusivamente su stili, che riutilizza i token di layout `Lg` per fornire il contenitore di allineamento a larghezza massima `.PageW`, la struttura a tre colonne per documenti (`.DocGrid`) e le regole di disposizione per le demo a due colonne (`.Col2`).

## Punti chiave per l'integrazione

Importare lo stile all'ingresso della pagina e inserire i nodi esistenti nell'ordine: barra laterale sinistra, corpo principale, indice. In assenza di indice, aggiungere `NoToc` al contenitore; in assenza di barra laterale, aggiungere `NoSide`. Il passaggio tra i breakpoint è gestito da CSS, quindi non è necessario registrare un listener per le dimensioni della finestra.

## Esempi di utilizzo

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Descrizione delle classi di stile

- `.PageW`：riutilizza `--w-max` (predefinito `1360px`) e `--pad-x`, mantenendo l'allineamento pixel-perfect a destra e sinistra con `.Nav` (il contenuto come la barra laterale non necessita più di compensazioni tramite margini negativi)
- `.DocGrid` fa sì che il corpo principale occupi lo spazio rimanente tra le due barre laterali. La larghezza massima della barra laterale è `236px`, quella dell'indice è `216px`, e sono limitate rispettivamente al `34%` e al `24%` della larghezza del contenitore. Quando la larghezza della viewport non supera `1100px`, `.Toc` a destra viene nascosta; quando non supera `760px`, il layout si riduce a una singola colonna.
- `.DocGrid.NoSide`: layout a due colonne in assenza di navigazione a sinistra
- `.DocGrid.NoToc`: in assenza dell'indice a destra, la colonna destra viene liberata, consentendo all'area del contenuto principale di sfruttare lo spazio rimanente (compatibile con `.WideSide` e `.NoSide`)
- `.DocGrid.WideSide` aumenta la larghezza massima della barra laterale a `252px`, adatto per le schede della timeline. Quando la larghezza della viewport non supera `1180px`, l'indice viene nascosto; quando non supera `860px`, il layout si riduce a una singola colonna.
- `.Col2` utilizza Flex per far sì che le due sottocolonne `.Col` abbiano la stessa larghezza. Quando la larghezza della viewport non supera `900px`, le due colonne si dispongono una sopra l'altra.
