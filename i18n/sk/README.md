# WebC · Rámec webových komponentov

Minimalistický, bezrámcový funkcionálny systém webových komponentov a nástrojový reťazec na tvorbu statických webových stránok vo viacerých jazykoch.

Každý modul má samostatný priečinok, v ktorom sa ukladá zdrojový kód, štýly, jazykové položky a vstup na náhľad. Možno z neho vytvoriť natívny ESM výstup bez závislostí od npm, ktorý možno priamo stiahnuť a upraviť alebo importovať prostredníctvom online adresy.

Kompilátor pomocou [Yuku](https://www.npmjs.com/package/yuku) rozpoznáva a prepisuje volania `$i18n`. Počas vývoja sa texty získavajú podľa názvov kľúčov, pri vydávaní podľa indexov a pri prepnutí jazyka sa text rozhrania obnoví na mieste.

## Rýchly štart

Nainštalujte globálny nástroj príkazového riadka (najprv musíte nainštalovať [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Inicializujte lokalitu, vytvorte komponenty, zobrazte si ich lokálne v náhľade, podľa potreby pridajte verejné komponenty a zostavte statickú lokalitu:

```sh
# Inicializujte novú lokalitu v adresári pracovného priestoru (súbežne naklonujte/aktualizujte webc a skill a automaticky vytvorte symbolické odkazy)
webc init my-site

# Vytvorenie kostry novej komponenty
webc new Alert

# Spustite ukážkovú lokalitu alebo náhľad jednotlivého komponentu (prístup cez http://127.0.0.1:3000)
webc dev
webc dev Copy

# Stiahnite verejné komponenty a ich závislosti do ext/webc (bez úprav súboru package.json)
webc add Copy Toast

# V dvoch krokoch zostavte samostatný balík komponentov (zdrojový kód je dostupný v dist/dl, online import a balíky npm v dist/pub)
webc dl
webc pub

# Zostavte a zobrazte statickú lokalitu v náhľade
webc site --preview
```

Výstup zostavený v druhom kroku možno priamo importovať aj v prehliadači alebo vo frontende (komponenty obsahujúce iba štýly sa importujú len pre ich vedľajšie účinky):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

Pri vývoji v úložisku zdrojového kódu WebC:

```sh
bun i
bun dev
bun test
```

## Navigácia v dokumentácii

Rýchly štart:

- [Vytvorenie a vývoj lokality](./start/init.md): inštalácia nástroja, inicializácia lokality, úlohy jednotlivých priečinkov a príkazy na lokálny vývoj
- [Konfigurácia lokality a usporiadanie dokumentácie](./start/site.md): smerovanie v `site.nt`, zoskupovanie pomocou `index.nt` a `name.md` a prepisovanie šablón
- [Opätovné použitie komponentov a správa softvérových odkazov](./start/add.md): opätovné použitie verejných komponentov pomocou softvérových odkazov prostredníctvom `webc add` a prenášanie závislostí

Vývoj komponentov:

- [Postup vývoja komponentov](./guide/dev.md): štvorúrovňová architektúra opätovného použitia, vytvorenie kostry, písanie logiky a proces overenia
- [Štýly a pravidlá bezproblémového dizajnu](./guide/styl.md): základné systémy `Lg`/`Bg`/`Btn`, predchádzanie konfliktom názvov tried a pravidlá tekutého skla
- [Príručka písania a ladenia ukážok](./guide/demo.md): náhľad bez backendu, jazyky podľa potreby, aktualizácie naživo a kontrolný zoznam overenia v prehliadači
- [Viaceré jazyky počas kompilácie a pravidlá dokumentácie](./guide/i18n.md): formát jazykových položiek, makro `$i18n`, aktualizácia dynamických zdrojov údajov a automatický preklad pomocou `webc tran`
- [Stránka komponentov](../../ui/): prehliadanie všetkých zverejnených modulov a interaktívne ukážky v reálnom čase

Zostavovanie a spolupráca:

- [Dvojstupňové distribúovanie komponentov a online import](./ship/pack.md): `webc dl`, `webc pub`, online import cez URL a samostatný preklad jazykových položiek
- [Zostavovanie a nasadzovanie statických lokalít](./ship/deploy.md): tri režimy `page`, `s3` a `app`, generovanie indexu a kontrolné body pred odoslaním
- [Spolupráca s umelou inteligenciou a pravidlá Skill](./ship/skill.md): automatické pripojenie `webc.skill`, zoznam pravidiel a uzavretý kolobeh spolupráce

## Štruktúra balíkov a priečinkov

- [@webc.site/3d](../../pkg/3d/): kompresor shaderov WGSL, načítavač Rspack a nástroj na overenie WebGPU; podrobnosti nájdete v [dokumentácii trojrozmerných nástrojov](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): kostra, ladenie, preklad, dvojstupňové distribúovanie, sťahovanie komponentov a príkazové nástroje na tvorbu lokalít; podrobnosti nájdete v [dokumentácii príkazového riadka](../../pkg/cli/i18n/zh/README.md)
- [@webc.site/compile](../../pkg/compile/): kompilátor syntaxového stromu `$i18n`, skener závislostí a overovač jazykových balíkov `.nt`
- [@webc.site/pugc](../../pkg/pugc/): izomorfný kompilátor šablón Pug, ktorý generuje HTML pre server a modul prírastkového DOM pre prehliadač
- [@webc.site/rsbuild](../../pkg/rsbuild/): doplnok pre [Rsbuild](https://rsbuild.dev/), ktorý integruje overovanie Stylus, generátor spúšťacích súborov a konverziu kompilácie `$i18n`
- [@webc.site/site](../../pkg/site/): statický engine lokalít a jazykových podbalíkov založený na Pug a Markdown; podrobnosti nájdete v [rozhraní na zostavovanie lokalít](../../pkg/site/i18n/zh/README.md)

Úlohy priečinkov:

- `ui/<názov modulu>/`: všetky prvotriedne moduly, ktoré možno samostatne odkazovať a sťahovať. Delia sa na nástroje v čisto JS (názvy v malom camelCase), základné štýly (názvy vo veľkom CamelCase so vstupom vyvolávajúcim iba vedľajšie účinky štýlov) a interaktívne, rozloženie či trojrozmerné komponenty (názvy vo veľkom CamelCase, vrátane priečinkov `demo/` a `i18n/<jazyk>/`). Úplný zoznam nájdete na [stránke komponentov](../../ui/).
- `site/`: vrstva zostavovania ukážkovej lokality, ktorá na základe [site.nt](../../site/site.nt) a šablón Pug zostavuje kostru celej lokality a interaktívne ostrovy.

## Pravidlá Skill určené pre umelú inteligenciu

Zdieľaný repozitár špecifikácií `webc.skill` obsahuje upravené pravidlá pre programovacie agenty. Spustenie príkazu `webc init my-site` alebo vykonanie príkazu `bun i` v podriadenej lokalite (čo spustí `webc hook install`) súčasne naklonuje alebo aktualizuje nadradené priečinky `../webc` a `../skill` a automaticky vytvorí relatívne symbolické odkazy. Úplný zoznam špecifikácií a postup spolupráce nájdete v dokumente [Spolupráca v oblasti umelej inteligencie a špecifikácie Skill](./ship/skill.md). Pred vývojom spustite v koreňovom priečinku WebC súbor [`./misc/compList.js`](../../misc/compList.js) a pozrite si existujúce komponenty.

## Testovanie a overenie

V koreňovom priečinku úložiska spustite `bun test` a `bun run check`. Testy pokrývajú prepisovanie `$i18n` počas kompilácie, izoláciu hraníc závislostí, prevádzku komponentov bez hlavy, analyzátory Markdown/MathML, zostavovanie pomocou dvojstupňového distribúovania aj zostavovanie statických lokalít. Podrobnosti o používaní prekladu a nasadzovania nájdete v častiach [Viaceré jazyky počas kompilácie a pravidlá dokumentácie](./guide/i18n.md), [Zostavovanie a nasadzovanie statických lokalít](./ship/deploy.md) a [Dokumentácia príkazového riadka](../../pkg/cli/i18n/zh/README.md).
