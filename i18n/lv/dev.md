# Komponentu izstrādes plūsma

Cetrslāžu komponentu atkārtotās izmantošanas arhitektūra un izstrādes cikls.

## 1. Slāņošana un kopīgā koda atkārtota izmantošana

- Platformas primitīvu līmenis [pkg/](../../pkg/): glabā kompilatora, izpildlaika primitīvus un veidošanas rīkus; te neraksta vizuālos tēmus vai biznesa loģiku
- Tīrā JS rīku līmenis (`ui/<name>/`, ar mazo sākumburtu kameles nosaukumiem, piemēram, [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): glabā starp komponentēm atkārtoti izmantojamo tīro JS darbību un rīku loģiku; nesatur `_.styl` un `demo/`, var izmantot kā pilnvērtīgu moduli `webc add` un CDN viena faila importā; demonstrācijas vietnē pēc lietojuma iedala kategorijās „Tīrais skripts" vai „Pieprasījumi un maršrutēšana" u. c.
- Pamata stila komponentu slānis (`style` klase, lielā kamieļa nosaukumu sistēma): piemēram, [Lg](../../ui/Lg/) (dizaina žetoni un stikla materiāls), [Bg](../../ui/Bg/) (bezšuvju audekla fons), [Btn](../../ui/Btn/) (vienota pogu sistēma), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` neeksportē nekādu JS, tikai importē paša `_.styl` un pamata stila komponentu blakusefektus
- Interakcijas un satura komponentu slānis (`ui` klase, PascalCase nosaukumi): atkārtoti izmanto pamata stila komponentus un tīro JS rīku moduļus, eksportē tīras funkcijas montēšanas interfeisu un atgriež demontēšanas roku vai vadības kopu (vairāku roku vektorā `unmount` novieto pēdējā, 4 un vairāk elementu gadījumā atgriež vārdotu objektu)
- Demonstrēšanas vietnes salikuma slānis [site/](../../site/): saglabā lapu konfigūraciju [site.nt](../../site/site.nt), Pug skeletu un ievara skriptu; vispārējās interakcijas, primitīvi un tipogrāfija pilnībā pārcelti uz `ui/` vai `pkg/`
- Kopīgā demonstrācijas izkārtojuma struktūra [ui/_demo/](../../ui/_demo/): direktorija ar `_` prefiksu komponentu `demo/` vajadzībām ģenerē piemēru datu funkcijas un kopīgos izkārtojuma stilus (piemēram, `.DemoRow`, `.DemoCol`, `.DemoMsg`); kompilēšanas un izplatīšanas process automātiski ignorē direktorijas ar apakšsvītras prefiksu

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
  - Darbības un vaicājumi: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Notikumi un atvienošana: `$on`, `$esc`, `$root`, `$un` (apvieno vairākas atvienošanas funkcijas un garantē idempotu tīrīšanu), `$unPush` (tikai savāc funkcijas tipa fakultatīvus atvienošanas rokturus)
- Tieša `document.createElement` izsaukšana aizliegta; tīrot vai aizstājot dinamisku sarakstu apakšmezglus izmantojiet `$rm` vai `$clear`, nelietojiet `.textContent = ''`, garantējot saderīgu uzvedību pārlūkā un bezgalvā testu vidē.
- Komponentiem ir aizliegts tieši veikt biznesa pieprasījumus. Nepieciešamie saskarnes punkti tiek pārraidīti pēc pozīcijas funkcijai `init(load, submit)`; vienas izvēles funkcijas atgriezeniskie izsaukumi tiek vienā reizē pārraidīti pēc pozīcijas funkcijai `setXxx(a, b, c)`, tādējādi reģistrējot un atreģistrējot visu grupu. Demonstrācijai tiek nodrošināti lokālie dati, bet oficiālajā vietnē tiek izsaukta [api](https://webc.site/zh/ui/api) funkcija `init(url)`. HTTP, RPC, verifikācijas kodi un pieteikšanās katrs ar `default.js` nodrošina modificējamus noklusējuma piesaistes. Pilnīgu piemēru skatīt [Komponentu izstrādes rokasgrāmatā](../../skill/webc.md).
- Komponentiem, kas pieņem ārēju sarakstu vai tagus, jāatbalsta slodzes funkcija `(lang) => ...` vai jānodrošina vietējās atjaunināšanas rokturis, piemēram, `init(title, item_li)`; neatkarīgo stāvokli atjaunina ar `setActive`, lai pārslēdzot valodu izmaiņas sinhronizētos bez lapas atjaunināšanas un lietotāja mijiedarbības stāvoklis paliktu saglabāts (sīkāk skatīt [Daudzvalodības un dokumentācijas standartus](./i18n.md)).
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
