# Šķidra stikla pamatmateriāls un dizaina žetoni

Nodrošina visai vietnei vienotus `:root` CSS vizuālos un izkārtojuma mainīgo tokenus, kā arī `.Lg` puscaurspīdīgas šķidra stikla virsmas klasi, ļaujot saimniekprogrammai pārrakstīt mainīgos un ar vienu klikšķi pielāgot tēmu un lapas platumu.

## Lietošanas piemērs

```js
const panel = $div('Lg')
```

## Iebūvētie mainīgie un stili

- Krāsu tokeni: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Virsmas pārejas un virsrakstu tekstūra: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`
- Izkārtojuma un ritma tokeni: `--w-max` (globālais maksimālais konteinera platums, noklusējuma vērtība `1360px`), `--inset-x` (kapsulu/sānjoslas optiskās iekšējās malas kompensācija `21px`), `--pad-x` (darbvirsmā `24px` / mobilajās ierīcēs `16px`), `--sp-sec` (atstarpe virs nodaļas virsraksta `16px` / mobilajās ierīcēs `14px`), `--nav-top` (fiksētās sānjoslas augšējās malas nobīde `68px`; sarauktajā stāvoklī, izmantojot `:root.NavHide`, automātiski mainās uz `16px`)
- Stila klase `.Lg`: puscaurspīdīgs matēts stikla fons, plāna apmale un augšējā iekšējā spožuma josla
