# Komponentu izstrādes plūsma

Cetrslāžu komponentu atkārtotās izmantošanas arhitektūra un izstrādes cikls.

## 1. Slāņošana un kopīgā koda atkārtota izmantošana

- Platformas primitīvu slānis [pkg/](../../pkg/): satur DOM primitīvus, reaktivitāti, kompilatorus un būvēšanas rīkus; bez vizuālajām tēmām un biznesas loģikas
- Tīro JS rīku slānis (`ui/<name>/`, lowerCamelCase nosaukumi, piem. [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): satur starpkomponentu atkārtoti izmantojamu tīro JS uzvedību un rīku loģiku; nesatur `_.styl` un `demo/`, var piedalīties kā pirmā pakāpes modulis `webc add`, CDN viena faila importā un demonstrēšanas vietnes «Tīri JS rīki» kategorijā
- Pamata stila komponentu slānis (`style` klase, lielā kamieļa nosaukumu sistēma): piemēram, [Lg](../../ui/Lg/) (dizaina žetoni un stikla materiāls), [Bg](../../ui/Bg/) (bezšuvju audekla fons), [Btn](../../ui/Btn/) (vienota pogu sistēma), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` neeksportē nekādu JS, tikai importē paša `_.styl` un pamata stila komponentu blakusefektus
- Interakcijas un satura komponentu slānis (`ui` klase, PascalCase nosaukumi): atkārtoti izmanto pamata stila komponentus un tīro JS rīku moduļus, eksportē tīras funkcijas montēšanas interfeisu un atgriež demontēšanas roku vai vadības kopu (vairāku roku vektorā `unmount` novieto pēdējā, 4 un vairāk elementu gadījumā atgriež vārdotu objektu)
- Demonstrēšanas vietnes salikuma slānis [site/](../../site/): saglabā lapu konfigūraciju [site.nt](../../site/site.nt), Pug skeletu un ievara skriptu; vispārējās interakcijas, primitīvi un tipogrāfija pilnībā pārcelti uz `ui/` vai `pkg/`
- Kopīgais demonstrācijas izkārtojums [ui/_demo/](../../ui/_demo/): `_` apakšsvītras priekšstāves direktorija izmantota tikai komponentu `demo/` kopīgo izkārtojuma stilu atkārtotai izmantošanai (piem. `.DemoRow`, `.DemoCol`, `.DemoMsg`); kompilācijas un sadalē procesi automātiski ignorē apakšsvītras priekšstāves direktorijas

## 2. Ķirsis un kataloga plānošana

- Pirms jauna veidošanas vispirms apskatiet [ui/](../../ui/) esošos komponentus un [Komponentu indeksu](./README.md#内置组件); pamata iespējas, ko var atkārtoti izmantot, vispirms atkārtoti izmantojiet vai paplašiniet.
- Izpildiet komandu, lai ģenerētu kataloga skeletu; komponentu nosaukumi izmanto PascalCase:

```sh
bun new Alert
```

- Kataloga struktūras noteikumi:
  - `ui/<Comp>/_.js`: komponentas galvenā ievara vieta
  - `ui/<Comp>/_.styl`: komponentas stils
  - `ui/<Comp>/demo/`: neatkarīga priekšskatīšanas ievara vieta un `demo/i18n/zh/_.nt` demonstrācijas vārdi (`dl`/`pub` un `add` automātiski ignorēti)
  - `ui/<Comp>/i18n/zh/_.nt`: komponentas ķīniešu valodas vārdi (tikai tekstu, ko izmanto komponentas pamatdaļa)
  - `ui/<Comp>/i18n/zh/README.md`: komponentas ķīniešu valodas dokumentācija
  - `ui/<Comp>/svg/`: komponentas paša izmantotie SVG ikonas (izveidotas pēc vajadzības)

## 3. Komponentas loģikas rakstīšana (`ui/<Comp>/_.js`)

- Pirms izstrādes lasiet [JS koda normas](../../skill/js.md) (tīras funkcijas bez `class`, bultiņu funkcijas, apvienotas `const` deklarācijas, saraksta mainīgie beidzas ar `_li`, angļu valodas komentāri).
- Mezgli, vaicājumi un tīrīšana tiek vienoti importēti no [dom](../../ui/dom/) (`../dom/_.js`) kā primitīvie elementi:
  - Konteneri un etiķetes: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operācijas un vaicājumi: `$txt`, `$cls`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Notikumi un demontāža: `$on`, `$esc`, `$root`, `$un` (apvieno vairākas demontēšanas funkcijas un garantē idempentu tīrīšanos)
- Tieša `document.createElement` izsaukšana aizliegta; tīrot vai aizstājot dinamisku sarakstu apakšmezglus izmantojiet `$rm` vai `$clear`, nelietojiet `.textContent = ''`, garantējot saderīgu uzvedību pārlūkā un bezgalvā testu vidē.
- Datu interfeisi atdalīti no aizmugūres; datu iegūšanu un stāvokļa atgriešanas funkcijas pārsūta kā parametrus; komponenti, kas pieņem ārējus sarakstus vai etiķetes, jāatbalsta `(lang) => ...` ielādētājs vai jānodrošina `setList`/`setLabels`/`setTitle` uzt. vietas atjaunošanas rokas, garantējot sinhronas izmaiņas bez atsvaidzināšanas, pārslēdzot valodu, un saglabājot lietotāja interakcijas stāvokli (sīkāki [Daudzvalodīguma un dokumentācijas normas](./i18n.md)).
- Starpkomponentu atkarības importētieši ar relatīvu ceļu (piem. `import '../Btn/_.js'` vai `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../pkg/cli/src/cmd/dl.js) un `webc add` automātiski izsekos tranzīvajām atkarībām.

## 4. Stilu un ikon rakstīšana (`ui/<Comp>/_.styl`)

- Ievērojiet [Stilu un bezšuvju dizaina normas](./styl.md); prioritāri atkārtoti izmantojiet `Lg` mainīgo žetonu un `Btn`/`Badge` klases nosaukumus, starpkomponentu `@import` aizliegts.

## 5. Neatkarīga demonstrācija un dokumentācija

- Demonstrācijas normas skatīt [Demonstrācijas un atkļūdošanas ceļvedī](./demo.md); vārdu un README normas skatīt [Daudzvalodīguma un dokumentācijas normās](./i18n.md).

## 6. Testēšana un vizuālā pieņemšana

1. Jaunus komponentu pārbaudīšanas vienības papildiniet [ui.components.test.js](../../test/ui.components.test.js); ja iekļauj `ui/` kataloga pievienošanu, dzēšanu vai starpkomponentu atkarību izmaiņas, sinhroni atjauniniet [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) un [cli.test.js](../../test/cli.test.js).
2. Palaidiet `bun test`, lai pārbaudītu komponentes uzvedību, divpakāpju kompilēšanu (`dl` -> `pub`), `add` atkarību instalēšanu un demonstrācijas vietnes veidošanu.
3. Izpildiet `bun dev <Comp>` un `bun dev`, pārlūkā atveriet `http://127.0.0.1:3000` un pārbaudiet galddatora (`1280x800`) un mobilās (`390x844`) versijas.

## 7. Pārbaude un tulkošana vairākās valodās

- Salīdziniet ar [JS koda standartiem](../../skill/js.md) un [stila un nevainojamas saskarnes dizaina standartiem](./styl.md), lai pārbaudītu atkārtoto kodu un klases nosaukumu konfliktus.
- Pēc ķīniešu dokumentācijas un leksikas gala versijas apstiprināšanas palaidiet `bun run tran`, lai sinhroni ģenerētu pārējo valodu versijas.
