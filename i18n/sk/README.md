# webc

Minimálna bezrámocová funkcionálna webová komponentová architektúra a buildovací toolchain.

Každý komponent je uložený v nezávislom priečinku so zdrojovým kódom, štýlmi, viacjazyčnými položkami a vstupným bodom prehliadania; buildová fáza podporuje výstup natívnych ESM artefaktov bez npm závislostí, ktoré je možné priamo stiahnuť a upraviť alebo importovať cez online URL `import`.

Na základe [oxc-parser](https://www.npmjs.com/package/oxc-parser) sa v kompilačnej fáze volania `$i18n` prepíšu na prístup k jazykovému balíku podľa pozíčneho indexu; pri prepínaní jazyka sa rozhranie obnoví na mieste bez znovunačítania stránky.

V vývojovej fáze sa položky načítavajú podľa komponenty na požiadanie s podporou horúceho aktualizovania; nezávislé publikačné balíky a ukážky komponentov načítavajú príslušné jazykové balíky lenivým načítaním podľa komponenty; hlavný text celého webu sa spája podľa jazyka do súborov s obsahovým hashom, voliteľne nahratých do objektového úložiska alebo zapísaných do lokálneho priečinka.

## Príručka pre vývoj

- [Proces vývoja komponentov](./dev.md): štvorvrstvová architektúra opätovného použitia, vytvorenie kostry, písanie logiky a proces odberového testovania
- [Štýly a bezšvové dizajnové smernice](./styl.md): základný systém `Lg`/`Bg`/`Btn`, prevencia konfliktov mien tried a špecifikácia tekutého skla
- [Príručka k písaniu a ladeniu ukážok](./demo.md): bezbackendové prehliadanie, viacjazyčnosť podľa potreby, horúce aktualizovanie a zoznam odberových testov v prehliadači
- [Viacjazyčnosť v kompilačnej fáze a dokumentačné smernice](./i18n.md): formát položiek, makro `$i18n`, reaktívne obnovovanie dynamických zdrojov údajov a preklad

## Inštalácia

Globálna inštalácia nástroja príkazového riadka (vyžaduje predchádzajúcu inštaláciu [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Pri vývoji v zdrojovom kóde tohto repozitára je možné po inštalácii závislostí spúšťanie skratkovými skriptmi:

```sh
bun i
bun dev
bun test
```

## Použitie

Vytvorenie komponenty, spustenie prehliadania ukážkového webu, dvakroký build nezávislého komponentového balíka a stiahnutie do cieľového projektu:

```sh
# Vytvorenie kostry novej komponenty
webc new Alert

# Spustenie prehliadania ukážkového webu všetkých komponentov (v prehliadači navštívte http://127.0.0.1:3000)
webc dev

# Spustenie izolovaného ladenia jedného komponentu (v prehliadači navštívte http://127.0.0.1:3000)
webc dev Copy

# Build a lokálne prehliadanie nezávislého statického ukážkového webu (HTML + Islands + lenivým načítaním ukážkových jazykových balíkov)
webc site --preview

# Krok 1: Build čitateľnej, sťahovateľnej komponenty bez npm závislostí do dist/dl
webc dl

# Krok 2: Z dist/dl build dvojjahonového balíka s odkazmi na online URL a npm publikáciou do dist/pub
webc pub

# Stiahnutie komponenty a jej závislostí bez npm z CDN alebo lokálneho priečinka do src/ui (bez zmien v package.json)
webc add Copy Toast -o src/ui
```

Výsledok druhej fázy zostavenia možno priamo importovať v prehliadači alebo vo front-endovom kóde prostredníctvom online adresy URL (čisto štýlové komponenty sa importujú iba ako vedľajší účinok):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Štruktúra balíkov

- [@webc.site/cli](../../pkg/cli/): nástroj príkazového riadka integrujúci kostry, ladenie, preklad, dvakroký build, sťahovanie bez npm a balenie statického webu
- [@webc.site/compile](../../pkg/compile/): kompilátor abstraktnej syntaktickej stromu `$i18n`, skener importových závislostí a kompiler a validátor jazykových balíkov `.nt`
- [@webc.site/i18n](../../pkg/i18n/): správa viacjazyčného stavu, globálna medzinasťová zbernica, šírenie medzi záložkami a behom-vyžadovaný načítavací mechanizmus
- [@webc.site/rsbuild](../../pkg/rsbuild/): plugin [Rsbuild](https://rsbuild.dev/), ktorý integruje validáciu Stylus, generátor spoločného bootu a kompilačnú transformáciu `$i18n`
- [@webc.site/site](../../pkg/site/): engine statického webu a ukážkových balíkov založený na Pug a Markdown bez regulárnych výrazov (vrátane mappy webu, RSS, RealFavicon a historického časového priebehu)

## Priečinky komponentov

- `ui/<meno_modulu>/`: všetky prvej triedy moduly, ktoré je možné samostatne odkazovať a stahovať, sú jednotne uložené vo [ui/](../../ui/):
  - Nástroje v čistej JS (názvy v malom camelcase, napr. [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/) atď.): predvolene obsahujú iba `_.js` a `i18n/<jazyk>/README.md` (moduly vyžadujúce interaktívne vyskúšanie, napr. `dom`, môžu obsahovať aj priečinok `demo/`), bez `_.styl`
  - Základné štýlové komponenty (trieda `style`, názvy vo veľkom camelcase): obsahujú iba `_.styl` a vstupný súbor `_.js` bez akéhokoľvek exportu JS (vedľajší účinok; importuje vlastné štýly aj závislé základné štýly), priamo odkazované prostredníctvom `import 'https://.../Load.js'`
  - Interaktívne a typografické komponenty (trieda `ui`, názvy vo veľkom camelcase): obsahujú `_.js`, `_.styl`, `i18n/<jazyk>/README.md` a priečinok `demo/`, exportujú rozhranie na pripojenie čistých funkcií
  - `i18n/<jazyk>/_.nt`: jednovrstvé ploché kľúčovo-hodnotové položky, s podporou šablónovej interpolácie [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
  - `demo/`: nezávislý vstupný bod prehliadania a výlučné položky `demo/i18n/<jazyk>/_.nt` ukážok; pri buildi komponentových balíkov `dl`/`pub` a jazykových balíkov hlavného webu sa automaticky izolujú a nezačlenia do úvodnej stránky
- `site/`: vrstva zloženia ukážkového webu komponentov, pozri [site/](../../site/); na základe [site.nt](../../site/site.nt) a Pug šablón zoskladá štruktúru celého webu a interaktívne ostrovy

## Vestavené komponenty

### Základné štýly

- [Badge](../../ui/Badge/): odznak s efektom tekutého skla
- [Bg](../../ui/Bg/): bezšvové hodvábne mäkké svetelné plátené pozadie
- [Btn](../../ui/Btn/): jednotný systém tlačidiel tekutého skla
- [DocGrid](../../ui/DocGrid/): štýly mriežkového rozloženia dokumentov so dvomi a tromi stĺpmi
- [Lg](../../ui/Lg/): základný materiál tekutého skla a dizajnové tokeny
- [Load](../../ui/Load/): čisto CSS kruhová animácia načítavania a miestny kontajner

### Interaktívne komponenty

- [Back](../../ui/Back/): okrúhle matné sklo tlačidlo na spätný prechod
- [Box](../../ui/Box/): modálne vyskakovacie okno (podporuje prekrytie, tlačidlo na uzatvorenie a zatvorenie klávesou Esc)
- [Captcha](../../ui/Captcha/): nezávislý binárny vizuálny interaktívny overovací kód a proces vyskakovacieho okna
- [Card](../../ui/Card/): bezšvové matné sklo karty a zoznamy
- [CmdTab](../../ui/CmdTab/): kontajner na prepínanie medzi kartami príkazového riadka a zdrojov inštalácie
- [Copy](../../ui/Copy/): komponent tlačidla s ikonou na kopírovanie jedným kliknutím (s bublinovou nápovedou a automatickým resetovaním)
- [I18n](../../ui/I18n/): tlačidlo na prepínanie viacerých jazykov a vyskakovacie okno s výberom prostredníctvom virtuálneho posúvania
- [Input](../../ui/Input/): plávajúce textové pole s efektom tekutého skla (s podporou RTL a stavu chyby)
- [Menu](../../ui/Menu/): bočný navigačný ponukový panel s efektom matného skla
- [Nav](../../ui/Nav/): priehľadný plávajúci navigačný panel pripevnený k hornej hranici
- [NavMenu](../../ui/NavMenu/): rešponzívny horný navigačný panel a posúvací bočný panel pre mobilné zariadenia
- [Pop](../../ui/Pop/): ľahký komponent bublinovej nápovedy s efektom skla
- [Scroll](../../ui/Scroll/): ľahký kontajner s virtuálnou prekrývajúcou sa posúvacou lištou
- [Search](../../ui/Search/): globálny vyhľadávací komponent panelu príkazov (podporuje aktualizáciu bez obnovenia pri prepnutí jazyka)
- [Select](../../ui/Select/): sklopný výberový prvok v štýle tekutého skla (podporuje dynamické obnovenie možností)
- [Side](../../ui/Side/): posuvný skriňový panel zlevene skla zľava aj zprava
- [Tab](../../ui/Tab/): komponent prepínania záložiek (podporuje bezšvéové duté rohy, aktualizáciu záložiek a perzistencia)
- [Timeline](../../ui/Timeline/): časová os blogu zoskupená podľa rokov – bočný panel a mobilná posuvná skriňa
- [Toast](../../ui/Toast/): nakladané ľahké oznamovacie pásiky (podporujú štandardné aj chybové stavy)
- [Toc](../../ui/Toc/): plovúci panel obsahu so zvýrazňovaním pri scrollovaní textu

### Rozloženie obsahu

- [Code](../../ui/Code/): svetlý kontajner na zobrazenie kódu s kopírovaním na jedno kliknutie
- [H1](../../ui/H1/): stredovo zarovnaná hlavička s kovovým prechodom
- [Md](../../ui/Md/): ľahký bezpečný komponent na vykresľovanie Markdown (včetně tlačítka na kopírovanie hydratovaných blokov kódu)
- [O](../../ui/O/): malé podtitulky s modrým kruhovým deliacim prstencom

### Čisté JS nástroje

- [key](../../ui/key/): určovanie stavu klávesového vstupu a spúšťanie prístupnosti
- [lazyMount](../../ui/lazyMount/): oneskorená montáž vysokonáročných demonštrácií alebo modulov na základe prieniku s viewportom
- [link](../../ui/link/): zachytenie odkazov zo rovnakého pôvodu a označenie externých odkazov `_blank`
- [markdown](../../ui/markdown/): stavečný parser Markdown bez regulárnych výrazov a bezpečný filter
- [math](../../ui/math/): kompilátor TeX do MathML bez regulárnych výrazov so zaťažením na vyžiadanie
- [outTap](../../ui/outTap/): sledovanie kliknutia mimo element
- [pjax](../../ui/pjax/): plynulé prepínanie hlavnej oblasti stránky bez obnovenia celej stránky
- [rx](../../ui/rx/): minimálny reaktívny kontajner hodnôt a odvodené odbery
- [scrollHide](../../ui/scrollHide/): skrytie pri
- [scrollSpy](../../ui/scrollSpy/): Sledovanie polohy názvov dokumentu pri skrolovaní
- [store](../../ui/store/): Lokálne trvalé čítanie a zápis kľúč-hodnoty

## Testovanie a overenie

Spustenie `bun test` v koreni repozitára vykoná celý testovací súbor, ktorý pokrýva:

- Kompilačné prepísanie `$i18n`, skenovanie závislostí, izolácia hraníc položiek v `demo/` a overenie `.nt`
- Runtime bezhlavých komponent, parser Markdown/MathML bez regularných výrazov a reálne prepínanie viacerých jazykov
- Dvookrokový distribučný build (`dl` -> `pub` -> `add`), tok CLI a build nezávislej statickej ukážkovej stránky

## Konfigurácia prekladu

Pri spustení `webc tran` alebo pri prenose `--tran` v buildovom príkaze sa prekladajú položky `.nt` a dokumenty pomocou [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Príklad [i18n.nt](../../i18n.nt) v koreni repozitára:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`: Znakový vzor pre adresáre na skenovanie prekladu
- `from`: Kód zdrojového jazyka
- `to`: Zoznam kódov cieľových jazykov, pri vynechaní sa preloží do všetkých vestených cieľových jazykov nástroja

O rozhraniach jednotlivých podbalíkov a kompletnom zozname parameterov príkazového riadka pozri [dokumentáciu CLI](../../pkg/cli/i18n/zh/README.md).
