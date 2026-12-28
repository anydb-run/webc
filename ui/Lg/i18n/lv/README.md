# Šķidra stikla pamatmateriāls un dizaina žetoni

Nodrošina visai vietnei vienotus `:root` CSS vizuālos un izkārtojuma mainīgo tokenus, kā arī `.Lg` puscaurspīdīgas šķidra stikla virsmas klasi, ļaujot saimniekprogrammai pārrakstīt mainīgos un ar vienu klikšķi pielāgot tēmu un lapas platumu.

## Pievienošanas pamatprincipi

Komponentu ieejas punktā, kuros tiek izmantots stikla materiāls, importējiet `./ui/Lg/_.js`. Tieši konteineram pievienojiet klasi `Lg` vai komponenta stilos norādiet šos mainīgos. Tēmas pārklājumam jābūt piemērotajam konteineram; JavaScript atgriešanas funkcijas nav jāreģistrē.

## Lietošanas piemērs

```js
const panel = $div('Lg')
```

## Universālie ikoni

Ar `mask-image` norādiet `--ico-chevron` (līkuma bultiņu), `--ico-check` (atzīmi) vai `--ico-clear` (apaļu dzēšanas ikonu), izmantojot `currentColor`, lai krāsa atbilstu teksta krāsai. Līkuma bultiņa pēc noklusējuma ir vērsta pa labi. Iestatiet `scale var(--ico-forward-x) 1`, lai norādītu virzību uz priekšu, un `scale var(--ico-back-x) 1`, lai norādītu virzību atpakaļ. Virziens atbilst tuvākajam konteineram ar `dir="rtl"` vai `dir="ltr"`.

## Iebūvētie mainīgie un stili

- Krāsu tokeni: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Virsmu gradienti un galvenes rakstu tekstūra: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, kā arī vienotā definīcijā izstrādātie pārliekamie gradienti `--bg-ctl` (poga/izvēlētāja stikla virsma), `--bg-err` (brīdinājuma sarkanā), `--bg-hint` (temata krāsas maigs nokrāsojums), `--bg-lift`/`--bg-lift-hot` (gaišā paceluma virsma un hover stāvoklis), `--bg-code` (koda fons); komponentes tieši izmanto `var(--bg-*)` atsauces, vairs katra pati neraksta rezerves gradientu
- Kopas un ritma tokeni: `--w-max` (globālā maksimālā konteinera platums, noklusējums `1360px`), `--pad-x` (dekstopam `24px` / mobilo `16px`), `--sp-sec` (nodalves galvenes augšējā atstarpība `16px` / mobilo `14px`), `--nav-top` (stingra sājkopas augšējā nobīde `68px`, `:root.NavHide` sakļautajā stāvoklī automātiski pārslēdzas uz `16px`)
- `.Lg` nodrošina puscaurspīdīgu matēta stikla fonu, plānu apmali un augšējo spīduma efektu.
- `.LgPanel` nodrošina izvēlnes izvērses apmali, ēnu un skatloga izmēra ierobežojumus. `.LgOption` ar Flex palīdzību izkārto opcijas nosaukumu un papildtekstu atsevišķās kolonnās.
- `.LgEllipsis` tekstu, kas pārsniedz pieejamo platumu, vienā rindā attēlo kā izlaides punktus. Ja tas atrodas iekšējā Flex konteinerā, tēvkonteinera daļai, kurai nepieciešama saraušanās, iestatiet `min-width: 0`.
