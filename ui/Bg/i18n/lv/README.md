# Nevainojama zīda maigās gaismas audekla fons

Nodrošina visā vietnē vienotu gaiši pelēkbaltu zīda maigās gaismas fonu un pamatlaišanas pārveidi; to var atkārtoti izmantot neatkarīgos audekla konteineros ar klasi `.Bg`.

## Pievienošanas galvenie punkti

Lietotnes sākumpunktā vienu reizi importējiet `import './ui/Bg/_.js'`, lai piemērotu visas lapas fona un tipogrāfijas noteikumus. Atsevišķiem konteineriem izmantojiet klasi `Bg`. Nav pievienošanas atgriezeniskā zvana vai atinstalēšanas rokturis.

## Lietošanas piemērs

```js
const canvas = $div('Bg')
```

## Stila apraksts

- `@layer base` ietvarā vienoti iestatiet `html, :host` globālo bezšrifta maināmo fontu `t`, gludu ritināšanu un fontu mikroregulējumu, lai nepārrakstītu komponentu lokālo prioritāti
- Automātiski iestatiet `html, body` fiksēto skatlauka fonu `svg/bg.svg` un galveno tintes krāsu `var(--c-ink, #111)`
- `code, kbd, samp, pre` un `.Mono` rīku klasēm (ieskaitot `.Mono > input` / `.Mono > textarea`) vienoti konfigurējiet vienplatuma fontu `c`, bet veidlapas elementiem iespējojiet `font-family: inherit`
- Stila klasi `.Bg` var tieši izmantot atsevišķu bloku fona aizpildīšanai
