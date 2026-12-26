# webc

Minimálna bezrámocová funkcionálna webová komponentová architektúra a buildovací toolchain.

Každý komponent je uložený v nezávislom priečinku so zdrojovým kódom, štýlmi, viacjazyčnými položkami a vstupným bodom prehliadania; buildová fáza podporuje výstup natívnych ESM artefaktov bez npm závislostí, ktoré je možné priamo stiahnuť a upraviť alebo importovať cez online URL `import`.

Na základe [oxc-parser](https://www.npmjs.com/package/oxc-parser) sa v komilačnej fáze prepisujú volania `$i18n`; počas vývoja sa pojmy načítajú podľa kľúča, v produkčnej verzii podľa indexu poľohy v poli a pri prepnutí jazyka sa text v rozhraní obnoví na mieste bez potreby znovunačítania stránky.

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

# Stiahnuť komponenty aj ich závislosti z CDN alebo lokálneho adresára do ext/webc bez použitia npm (package.json sa nemení)
webc add Copy Toast
```

Výsledok druhej fázy zostavenia možno priamo importovať v prehliadači alebo vo front-endovom kóde prostredníctvom online adresy URL (čisto štýlové komponenty sa importujú iba ako vedľajší účinok):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Štruktúra balíkov

- [@webc.site/3d](../../pkg/3d/): Kompresor WGSL shaderov, loader Rspack a referenčný nástroj na overovanie WebGPU, viac v [dokumentácii 3D nástrojov](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): nástroj príkazového riadka integrujúci kostry, ladenie, preklad, dvakroký build, sťahovanie bez npm a balenie statického webu
- [@webc.site/compile](../../pkg/compile/): kompilátor abstraktnej syntaktickej stromu `$i18n`, skener importových závislostí a kompiler a validátor jazykových balíkov `.nt`
- Kompilátor šablón Pug, ktorý generuje funkcie na vykresľovanie HTML na strane servera a moduly pre inkrementálny DOM na strane prehliadača
- [@webc.site/rsbuild](../../pkg/rsbuild/): plugin [Rsbuild](https://rsbuild.dev/), ktorý integruje validáciu Stylus, generátor spoločného bootu a kompilačnú transformáciu `$i18n`
- [@webc.site/site](../../pkg/site/): statický stránkový a demo balíčkový engine založený na Pug a Markdown; podrobnejšie pozri [Rozhranie stavania stránok](../../pkg/site/i18n/zh/README.md)

## Priečinky komponentov

- `ui/<meno_modulu>/`: všetky prvej triedy moduly, ktoré je možné samostatne odkazovať a stahovať, sú jednotne uložené vo [ui/](../../ui/):
  - Čisté JS nástroje (menovanie camelCase, napr. [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/) atď.): predvolene obsahujú iba `_.js` a `i18n/<jazyk>/README.md` (moduly vyžadujúce interaktívnu skúšku, ako `dom`, môžu obsahovať aj `demo/`), bez `_.styl`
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
- [Hero](../../ui/Hero/): Adaptívny layout šablóny pre prvú obrazovku úvodnej stránky
- [Lg](../../ui/Lg/): základný materiál tekutého skla a dizajnové tokeny
- [Load](../../ui/Load/): čisto CSS kruhová animácia načítavania a miestny kontajner

### Interaktívne komponenty

- [Bar](../../ui/Bar/) – odložený horný ukazovateľ postupu načítania
- [Back](../../ui/Back/): okrúhle matné sklo tlačidlo na spätný prechod
- [Box](../../ui/Box/): modálne vyskakovacie okno (podporuje prekrytie, tlačidlo na uzatvorenie a zatvorenie klávesou Esc)
- [BoxMd](../../ui/BoxMd/) – zobrazuje viacjazyčné Markdown dokumenty v dialogovom okne
- [Auth](../../ui/Auth/) – riadi relácie viacerých účtov; na žiadosť prepája prihlasovanie e-mailom, telefónom, cez tretiu stranu, registráciu a obnovenie hesla
- [Captcha](../../ui/Captcha/) Pripojenie captcha na výber bodov cez callback, podporuje zabudovanie, dialogové okno a offline ukážku
- [Captcha.api](../../ui/Captcha.api/) Pripojenie captcha cez binárny HTTP, priložený príklad serverovej strany v Bun
- [Card](../../ui/Card/): bezšvové matné sklo karty a zoznamy
- [CmdTab](../../ui/CmdTab/): kontajner na prepínanie medzi kartami príkazového riadka a zdrojov inštalácie
- [Copy](../../ui/Copy/): komponent tlačidla s ikonou na kopírovanie jedným kliknutím (s bublinovou nápovedou a automatickým resetovaním)
- [Http404](../../ui/Http404/) – poskytuje interaktívnu 404 stránku a odkaz na návrat
- [I18n](../../ui/I18n/): tlačidlo na prepínanie viacerých jazykov a vyskakovacie okno s výberom prostredníctvom virtuálneho posúvania
- [Input](../../ui/Input/): plávajúce textové pole s efektom tekutého skla (s podporou RTL a stavu chyby)
- [InputCode](../../ui/InputCode/) – odosiela overovaciu kód a podľa účtu riadi odpočítavanie opätovného odoslania
- [InputPassword](../../ui/InputPassword/) – vstupné pole pre heslo s prepínateľným zobrazením a skrytím
- [Menu](../../ui/Menu/): bočný navigačný ponukový panel s efektom matného skla
- [Nav](../../ui/Nav/): priehľadný plávajúci navigačný panel pripevnený k hornej hranici
- [NavMenu](../../ui/NavMenu/): rešponzívny horný navigačný panel a posúvací bočný panel pre mobilné zariadenia
- [LinkMenu](../../ui/LinkMenu/) Menu externých odkazov v hornej lište, podporuje ikony platforiem a priamy prechod na jeden odkaz
- [Pop](../../ui/Pop/): ľahký komponent bublinovej nápovedy s efektom skla
- [Scroll](../../ui/Scroll/): ľahký kontajner s virtuálnou prekrývajúcou sa posúvacou lištou
- [Search](../../ui/Search/): globálny vyhľadávací komponent panelu príkazov (podporuje aktualizáciu bez obnovenia pri prepnutí jazyka)
- [DropMenu](../../ui/DropMenu/) – trojuholníkové tlačidlo na rozbalenie akcií; podporuje navigáciu klávesnicou a scrollovací kontajner
- [DropChoice](../../ui/DropChoice/) – jednoznačná rozbaľovacia ponuka so šípku vľavo označujúcou aktuálnu voľbu
- [DropGrid](../../ui/DropGrid/) – trojuholníkové tlačidlo na rozbalenie automaticky usporiadanej ponuky ikon
- [DropBar](../../ui/DropBar/) – podľa šírky riadka schová tlačidlá ikon, ktoré sa nezmestí, do menu
- [Select](../../ui/Select/): sklopný výberový prvok v štýle tekutého skla (podporuje dynamické obnovenie možností)
- [Side](../../ui/Side/): posuvný skriňový panel zlevene skla zľava aj zprava
- [Tab](../../ui/Tab/): komponent prepínania záložiek (podporuje bezšvéové duté rohy, aktualizáciu záložiek a perzistencia)
- [TagFilter](../../ui/TagFilter/) – filtruje karty časovej osi podľa štítkov
- [Timeline](../../ui/Timeline/): časová os blogu zoskupená podľa rokov – bočný panel a mobilná posuvná skriňa
- [Toast](../../ui/Toast/): nakladané ľahké oznamovacie pásiky (podporujú štandardné aj chybové stavy)
- [Toc](../../ui/Toc/): plovúci panel obsahu so zvýrazňovaním pri scrollovaní textu

### Rozloženie obsahu

- [Code](../../ui/Code/): svetlý kontajner na zobrazenie kódu s kopírovaním na jedno kliknutie
- [H1](../../ui/H1/): stredovo zarovnaná hlavička s kovovým prechodom
- [Md](../../ui/Md/): ľahký bezpečný komponent na vykresľovanie Markdown (včetně tlačítka na kopírovanie hydratovaných blokov kódu)
- [O](../../ui/O/): malé podtitulky s modrým kruhovým deliacim prstencom

### 3D aktíva

- [Logo3d](../../ui/Logo3d/): 3D logo úvodnej stránky, podporuje vstupnú šikmú animáciu, odskok pri napichovaní a opätovné prehranie po kliknutí
- [Stage3d](../../ui/Stage3d/): Kontajner na prepínanie medzi 3D plátnom a statickou záložnou grafikou
- [Text3d](../../ui/Text3d/): Viaczýčné vykresľovanie trojrozmerného textu
- [TextReveal](../../ui/TextReveal/): Animácia postupného odhaľovania po znakoch a slovách
- [Word3d](../../ui/Word3d/): 3D logotyp synchronizovaný s ikonou

### Čisté JS nástroje

- [$i18n](../../ui/$i18n/) – načítava jazykové balíky, prepína jazyky a odoberá zmeny pojmov; podrobnejšie pozri [Viacjazyčné runtime](../../ui/$i18n/i18n/zh/README.md).

- [dom](../../ui/dom/) – opätovné použitie uzlov, udalostí a funkcií odmontovania
- [ease](../../ui/ease/): Postup animácie, interpolácia a easingové funkcie
- [key](../../ui/key/): určovanie stavu klávesového vstupu a spúšťanie prístupnosti
- [lazyMount](../../ui/lazyMount/): oneskorená montáž vysokonáročných demonštrácií alebo modulov na základe prieniku s viewportom
- [link](../../ui/link/): zachytenie odkazov zo rovnakého pôvodu a označenie externých odkazov `_blank`
- [markdown](../../ui/markdown/): stavečný parser Markdown bez regulárnych výrazov a bezpečný filter
- [math](../../ui/math/): kompilátor TeX do MathML bez regulárnych výrazov so zaťažením na vyžiadanie
- [net](../../ui/net/): nastavenie predpony API stránky, prenosovej funkcie a spätného volania HTTP chyby
- [outTap](../../ui/outTap/): sledovanie kliknutia mimo element
- [router](../../ui/router/) – spracováva klientové smerovanie, načítanie stránok a prepí
- [rx](../../ui/rx/): minimálny reaktívny kontajner hodnôt a odvodené odbery
- [scrollHide](../../ui/scrollHide/): skrytie pri
- [scrollSpy](../../ui/scrollSpy/): Sledovanie polohy názvov dokumentu pri skrolovaní
- [store](../../ui/store/): Lokálne trvalé čítanie a zápis kľúč-hodnoty
- [textFit](../../ui/textFit/): Meranie na offscreen plátne a adaptívna veľkosť písania pomocou dynamického programovania
- [textSegment](../../ui/textSegment/): Rozdelenie textu podľa slov a grafémov
- [wgpu](../../ui/wgpu/): Lehké WebGPU runtime primitívy a zdieľané shaderové fragmenty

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
