# Šķidra stikla pamatmateriāls un dizaina žetoni

Nodrošina visai vietnei vienotus `:root` CSS vizuālos un izkārtojuma mainīgo tokenus, kā arī `.Lg` puscaurspīdīgas šķidra stikla virsmas klasi, ļaujot saimniekprogrammai pārrakstīt mainīgos un ar vienu klikšķi pielāgot tēmu un lapas platumu.

## Lietošanas piemērs

```js
const panel = $div('Lg')
```

## Iebūvētie mainīgie un stili

- Krāsu tokeni: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Virsmu gradienti un galvenes rakstu tekstūra: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, kā arī vienotā definīcijā izstrādātie pārliekamie gradienti `--bg-ctl` (poga/izvēlētāja stikla virsma), `--bg-err` (brīdinājuma sarkanā), `--bg-hint` (temata krāsas maigs nokrāsojums), `--bg-lift`/`--bg-lift-hot` (gaišā paceluma virsma un hover stāvoklis), `--bg-code` (koda fons); komponentes tieši izmanto `var(--bg-*)` atsauces, vairs katra pati neraksta rezerves gradientu
- Kopas un ritma tokeni: `--w-max` (globālā maksimālā konteinera platums, noklusējums `1360px`), `--pad-x` (dekstopam `24px` / mobilo `16px`), `--sp-sec` (nodalves galvenes augšējā atstarpība `16px` / mobilo `14px`), `--nav-top` (stingra sājkopas augšējā nobīde `68px`, `:root.NavHide` sakļautajā stāvoklī automātiski pārslēdzas uz `16px`)
- Stila klase `.Lg`: puscaurspīdīgs matēts stikla fons, plāna apmale un augšējā iekšējā spožuma josla
