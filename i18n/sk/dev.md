# Príbeh vývoja komponentov

Štvorvrstvová architektúra opakovane použiteľných komponentov a uzavretý cyklus vývoja.

## 1. Zvrstovanie a opätovné použitie spoločného kódu

- Vrstva platformových prímov [pkg/](../../pkg/): ukladá prím DOM, reaktivitu, kompilátor a build nástroje; nepíše vizuálne témy ani obchodnú logiku
- Vrstva čistých JS nástrokov (`ui/<name>/`, malá kamelí notácia, napr. [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): ukladá opätovne použiteľné čisté JS správanie a logiku nástrokov naprieč komponentmi; neobsahuje `_.styl` ani `demo/`, môže slúžiť ako prvolíh modul v `webc add`, importi jediného súboru z CDN aj v kategórii «Čisté JS nástroky» na výstavnej stránke
- Vrstva základných štýlových komponentov (trieda `style`, pomenovanie v PascalCase): napr. [Lg](../../ui/Lg/) (dizajnové tokeny a sklenené materiály), [Bg](../../ui/Bg/) (bezšvové pozadie plátna), [Btn](../../ui/Btn/) (jednotný systém tlačidiel), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` neobsahuje žiadne JS exporty, iba vedľajší účinok importu vlastného `_.styl` a základných štýlových komponentov
- Vrstva interakčných a obsahových komponentov (trieda `ui`, veľká kamelí notácia): opätovne používa základné štýlové komponenty a moduly čistých JS nástrokov, exportuje rozhranie montáže čistej funkcie a vráti úchytku na odmontovanie alebo množinu ovládacích úchytiek (pri viacnásobnej n-tici úchytok ide `unmount` na koniec, 4 a viac položiek vráti pomenovaný objekt)
- Zvrstovanie výstavnej stránky [site/](../../site/): zachováva konfiguráciu stránky [site.nt](../../site/site.nt), Pug kostru a vstupný skript; všeobecné interakcie, prím a typografia sa všetko presúvajú do `ui/` alebo `pkg/`
- Zdieľaná demonstračná typografia [ui/_demo/](../../ui/_demo/): adresár s predponou `_` slúži iba na opätovné použitie spoločných štýlov rozloženia v `demo/` komponentov (napr. `.DemoRow`, `.DemoCol`, `.DemoMsg`); proces kompilácie a distribúcie automaticky ignoruje adresáre s predponou podčiarkovníka

## 2. Šablóna a plánovanie adresárov

- Pred vytvorením nového zloženia najprv pozrite si existujúce komponenty v [ui/](../../ui/) a [index komponentov](./README.md#内置组件); základné funkcie, ktoré je možné opätovne použiť, majú prioritné opätovné použitie alebo rozšírenie.
- Vykonajte príkaz na generovanie kostry adresára; názvy komponentov používajú veľkú kameliu notáciu (PascalCase):

```sh
bun new Alert
```

- Dohoda o štruktúre adresárov:
  - `ui/<Comp>/_.js`: hlavný vstupný bod komponenty
  - `ui/<Comp>/_.styl`: štýly komponenty
  - `ui/<Comp>/demo/`: samostatný vstupný bod predhľadu a demonštračné heslá `demo/i18n/zh/_.nt` (`dl`/`pub` a `add` sa automaticky ignorujú)
  - `ui/<Comp>/i18n/zh/_.nt`: čínske heslá komponenty (umiestnite iba texty používané samotnou komponentou)
  - `ui/<Comp>/i18n/zh/README.md`: čínska dokumentácia komponenty
  - `ui/<Comp>/svg/`: vlastné SVG ikony komponenty (vytvorené podľa potreby)

## 3. Zostavenie logiky komponenty (`ui/<Comp>/_.js`)

- Pred vývojom si prečítajte [pravidlá pre JS kód](../../skill/js.md) (čisté funkcie bez `class`, šípky, zlučené deklarácie `const`, premenné zoznamov končia na `_li`, anglické komentáre).
- Primitívy pre uzly, dotazy a čistenie sa jednotne importujú z [dom](../../ui/dom/) (`../dom/_.js`):
  - Kontajnery a značky: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operácie a dopyty: `$txt`, `$cls`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Udarí a odmontovanie: `$on`, `$esc`, `$root`, `$un` (agreguje viacero funkcií odmontovania a zaisťuje idempotentné čistenie)
- Priamy volanie `document.createElement` je zakázané; pri čistení alebo nahradzovaní podpuzlov dynamických zoznamov používajte `$rm` alebo `$clear`, nespoľahujte sa na `.textContent = ''`, aby sa správanie v prehliadači aj v headless testovacom prostredí zhodovalo.
- Rozhranie dát je oddelené od backendu; načítanie dát a stavové spätné väzby sa prenosia parametrami. Komponenty, ktoré akceptujú externé zoznamy alebo značky, musia podporovať loader `(lang) => ...` alebo poskytovať úchytky na aktualizáciu na mieste ako `setList`/`setLabels`/`setTitle`, aby prepnutie jazyku prebehlo synchronne bez obnovenia stránky a zachoval sa stav interakcie používateľa (viac v [Pravidlá viaczväzčnosti a dokumentácie](./i18n.md)).
- Medzikomponentové závislosti sa importujú priamo relatívnou cestou (napr. `import '../Btn/_.js'` alebo `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../pkg/cli/src/cmd/dl.js) a `webc add` automaticky vyriešia tranzitívne závislosti.

## 4. Zostavenie štýlov a ikon (`ui/<Comp>/_.styl`)

- Dodržujte [pravidlá štýlov a bezšvíhového dizajnu](./styl.md); prioritne opäť používajte premenné tokeny `Lg` a mená tried `Btn`/`Badge`, `@import` medzi komponentmi je zakázané.

## 5. Zostavenie samostatnej demonštrácie a dokumentácie

- Pravidlá demonštrácie nájdete v [príručke demonštrácie a ladenia](./demo.md), pravidlá pre heslá a README v [pravidlách viaczväzčnosti a dokumentácie](./i18n.md).

## 6. Testovanie a vizuálna akceptácia

1. Do [ui.components.test.js](../../test/ui.components.test.js) doplniť jednotkové testy pre nové komponenty; pri pridaní alebo odstránení adresárov `ui/` alebo zmenách medzikomponentových závislostí synchronizovať aktualizácie [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) a [cli.test.js](../../test/cli.test.js).
2. Spustite `bun test` na overenie správania komponentov, dvojstupňového buildu (`dl` -> `pub`), inštalácie závislostí cez `add` a výstavby ukážkovej stránky.
3. Spustite `bun dev <Comp>` a `bun dev`, otvorte `http://127.0.0.1:3000` v prehliadači a skontrolujte desktop (`1280x800`) aj mobilný režim (`390x844`).

## 7. Kontrola a preklad do viacerých jazykov

- Porovnajte s [kodexom pre JS](../../skill/js.md) a [pravidlami pre štýly a plynulý dizajn](./styl.md) a skontrolujte duplicitný kód aj konflikty mení tried.
- Po potvrdení finálnej verzie čínskej dokumentácie a záznamov spustite `bun run tran` pre synchronné vygenerovanie verzií v ďalších jazykoch.
