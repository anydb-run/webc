# Demonstrāciju rakstīšanas un atkļūdošanas rokasgrāmata

Katrs komponents atrodas pašpietiekamā un neatkarīgā priekšskatījumā `ui/<Comp>/demo/`, bez priekšdzīves saites ar backendu un ar pielāgošanos vairākām valodām, tādēļ to var atsevišķi atkļūdot un automātiski pārbaudīt pārlūkprogrammā.

## 1. Demonstrāciju rakstīšanas noteikumi (`ui/<Comp>/demo/`)

- Ieejas fails `demo/_.js` eksportē tīru funkciju `(dom) => unmount`; atinstalēšanas laikā ar `$un([...], () => $rm(dom, wrap))` jāiztīra komponents, `i18n` abonēšana un DOM mezgli.
- Demonstrācijas teksts tiek rakstīts failā `demo/i18n/zh/_.nt` un vietējā atjaunināts ar `$i18n` (dabiskās valodas stringi stingri aizliegti; nav atļauts izmantot komponenta paša `_.nt` failu, ja nav pieejams `demo/i18n/`).
- Vispārīgajai konteinera izkārtojumam vispirms jāizmanto [ui/_demo](../../ui/_demo/_.js) (piemēram, `DemoRow`, `DemoCol`, `DemoMsg`); komponenta demonstrācijai paredzētais stils tiek rakstīts `demo/_.styl`. Aizliegts demonstrācijas nolūkam paredzētos atstatumus, fonus vai apmales pretēji iekļaut komponenta paša `_.styl` failā.
- Aizliegts `demo/_.styl` failā rakstīt `@import '../_.styl'` vai veikt `@import` starp komponentiem; demonstrējamais komponents un tā atkarīgie komponenti jāimportē ar JS `import`.
- Galvenos stāvokļus un tipiskās mijiedarbības parādiet ar simulētiem datiem, izvairoties no atkārtotiem un liekiem elementiem:
  - Demo neatkārtojiet komponenta nosaukumu, garus ievadtekstus vai „ķīniešu / angļu" valodu pārslēgšanas pogas.
  - Vietnes augšējā panelī jau ir integrēts [I18n](../../ui/I18n/); atkļūdot vienu komponentu ar `bun dev <Comp>`, [dev.js](../../pkg/cli/src/cmd/dev.js) automātiski augšējā labajā stūrī pievienos globālo valodu pārslēgšanas rīku.
  - Modalos uznirstošos logus (piemēram, [Box](../../ui/Box/)) aktivizē pogas klikšķis; tos nedrīkst automātiski parādīt pie montēšanas, aizsedzot visu lapu.

## 2. Lokālās atkļūdošanas komandas

- Palaidiet visas bibliotēkas demonstrācijas vietnes priekšskatījumu (pievienojot vai mainot `ui/` komponentus un ierakstus indekss tiek automātiski pārbūvēts, un notiek karstā atjaunināšana):

```sh
bun dev
```

- Palaidiet izolētu viena komponenta priekšskatījumu (atbalstīta HMR un ierakstu karstā atjaunināšana):

```sh
bun dev Copy
```

- Pārlūkprogrammā vienmēr piekļūiet adresē `http://127.0.0.1:3000` (izmantojiet `127.0.0.1`, nevis `localhost`).

## 3. Pārlūkprogrammas pārbaudes saraksts

- Pārbaudiet, ka konsolē un tīkla pieprasījumos nav 4xx/5xx kļūdu vai skriptu izņēmumu.
- Gan darbvirsmas izšķirtspējā (`1280x800`), gan mobilajā izšķirtspējā (`390x844`) nedrīkst būt horizontālās ritināšanas joslas vai pārplūšanas.
- Pārslēdzoties starp dažādām valodām (piemēram, ķīniešu, angļu, japāņu un arābu RTL), demonstrācijas virsrakstam, pogām un stāvokļa tekstam jāatjauninās vietājā.
- Cilnes, nolaižamās izvēles, uznirstošo logu atvēršana un aizvēršana ar Esc vai pārklājumu, kopēšanas atgriezeniskā saite, meklēšanas filtrēšana un navigācija ar tastatūru visām jādarbojas normāli.
- Kāršu sarakstu, ievades lauku, kodu bloku un ikonu pogu malas ir izlīdzinātas; teksts netiek saspiests un nepāriet jaunā rindā.
