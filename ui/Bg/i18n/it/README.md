# Sfondo della tela in seta senza cuciture con luce morbida

Fornisce uno sfondo uniforme per l'intero sito, in seta con luce morbida e color bianco-grigiastro chiaro, insieme a un ripristino base della tipografia; riutilizzabile tramite `.Bg` in contenitori canvas indipendenti.

## Punti chiave per l'integrazione

Basta importare una sola volta `import './ui/Bg/_.js'` nel punto di ingresso dell'applicazione per applicare lo sfondo e le regole tipografiche a tutta la pagina. Per i contenitori locali, usare la classe `Bg`. Non sono presenti callback di montaggio né gestori di smontaggio.

## Esempio di utilizzo

```js
const canvas = $div('Bg')
```

## Descrizione dello stile

- In `@layer base`, impostare uniformemente per `html, :host` il font variabile sans-serif globale `t`, lo scorrimento fluido e la regolazione fine del font, evitando di sovrascrivere la specificità a livello di componente.
- Impostare automaticamente per `html, body` lo sfondo fisso del viewport `svg/bg.svg` e il colore inchiostro primario `var(--c-ink, #111)`.
- Configurare uniformemente il font monospace `c` per `code, kbd, samp, pre` e la classe utilità `.Mono` (inclusi `.Mono > input` / `.Mono > textarea`), e abilitare `font-family: inherit` per i controlli form.
- La classe di stile `.Bg` può essere applicata direttamente per il riempimento dello sfondo di blocchi locali
