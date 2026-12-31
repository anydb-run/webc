# Demonstrācijas rakstīšanas un atkļūdošanas rokasgrāmata

Katrs komponents failā `ui/<Comp>/demo/` satur pašpietiekamu neatkarīgu priekšskatījumu bez beigsistēmas priekšējās saites, ar atbalstu vairākām valodām, lai atvieglotu neatkarīgu atkļūdošanu un automatizētu pārlūka akceptēšanu.

## 1. Demonstrācijas rakstīšanas noteikumi (`ui/<Comp>/demo/`)

- Ieejas fails `demo/_.js` eksportē tīru funkciju `(dom) => unmount`; atinstalēšanas laikā ar `$unRoot(wrap, [...])` notīriet komponentu, `i18n` abonementus un DOM mezglus.
- Demonstrācijas tekstu raksta failā `demo/i18n/zh/_.nt` un atjauno vietā ar `$i18n` (nav atļauts kodēt dabiskās valodas virknes, kā arī izmantot komponenta paša `_.nt` failu starpkomponentu izmantošanai, ja nav `demo/i18n/`).
- Vispārīgajam konteinera izkārtojumam vispirms izmantojiet [ui/_demo](../../../ui/_demo/_.js) (piem., `DemoRow`, `DemoCol`, `DemoMsg`); komponenta demonstrācijai paredzētos stilus rakstiet `demo/_.styl`. Nav atļauts demonstrācijas vajadzībām paredzētos atstarpes, fonus vai apmales pretēji iekļaut komponenta paša `_.styl` failā.
- Failā `demo/_.styl` nav atļauts rakstīt `@import '../_.styl'` vai veikt starpkomponentu `@import`; demonstrējamais komponents un tā atkarīgie komponenti tiek importēti ar JS `import`.
- Parādiet galvenos stāvokļus un tipiskas mijiedarbības, izmantojot simulētus datus, un izvairieties no atkārtotiem, liekiem elementiem:
  - Demo failā neatkārtojiet komponenta nosaukumu, garus ievadtekstus vai valodas pārslēgšanas pogu „Ķīniešu / Angļu"
  - Demonstrācijas vietnes augšējā panelī jau ir integrēts [I18n](../../../ui/I18n/); atkļūdojot vienu komponentu ar `bun dev <Comp>`, [dev.js](../../../pkg/cli/src/cmd/dev.js) automātiski augšējā labajā stūrī pievieno globālo valodas pārslēgšanas rīku
  - Modalu uznirstošo logu komponentus (piem., [Box](../../../ui/Box/)) aktivizē ar pogas klikšķi; tos nedrīkst automātiski parādīt pieslēgšanas laikā, aizsedzot visu lapu

## 2. Lokālās atkļūdošanas komandas

- Palaidiet pilnas bibliotēkas demonstrācijas vietnes priekšskatījumu (pievienojot vai mainot `ui/` komponentus un ierakstus, indekss tiek automātiski pārveidots un notiek karstā atjaunināšana):

```sh
bun dev
```

- Palaidiet izolētu viena komponenta priekšskatījumu (atbalstīta HMR un ierakstu karstā atjaunināšana):

```sh
bun dev Copy
```

- Pārlūkprogrammā vienmēr piekļūiet `http://127.0.0.1:3000` (izmantojiet `127.0.0.1`, nevis `localhost`).

## 3. Pārlūkprogrammas akceptēšanas saraksts

- Pārbaudiet, vai konsolē un tīkla pieprasījumos nav 4xx/5xx kļūdu vai skriptu izņēmumu.
- Gan darbvirsmas izšķirtspējā (`1280x800`), gan mobilajā izšķirtspējā (`390x844`) nedrīkst būt horizontālās ritināšanas joslas vai pārplūšanas.
- Pārslēdzoties starp dažādām valodām (piem., ķīniešu / angļu / japāņu / arābu RTL), demonstrācijas virsrakstam, pogām un stāvokļa tekstam jāatjauninās vietā, sinhroni.
- Tabu lapas, nolaižamās izvēles, uznirstošo logu atvēršana un aizvēršana ar Esc vai aizkari, kopēšanas atgriezeniskā saite, meklēšanas filtrēšana un navigācija ar tastatūru — visam jādarbojas normāli.
- Kāršu sarakstiem, ievades laukiem, kodu laukiem un ikonu pogām malām jābūt izlīdzinātām; tekstam nedrīkst būt saspiests vai pārnestas rindas.
