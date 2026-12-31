# Príbeh vývoja komponentov

Štvorvrstvová architektúra opakovane použiteľných komponentov a uzavretý cyklus vývoja.

## 1. Zvrstovanie a opätovné použitie spoločného kódu

- Vrstva platformných primitív [pkg/](../../../pkg/): uchováva primitíva kompilátora, runtimeu a nástroje na zostavovanie; neobsahuje vizuálne témy ani biznis logiku
- Vrstva nástrojov v čistej JS (`ui/<name>/`, mená v camelCase, napr. [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)): uchováva čisto JS správanie a nástrojovú logiku zdieľanú naprieč komponentmi; neobsahuje `_.styl` ani `demo/`, môže sa používať ako plnohodnotný modul s príkazom `webc add` alebo sa importovať ako samostatný súbor cez CDN; na prezentačnom webe sa podľa účelu zaraďuje do kategórií „čisté skripty" alebo „žiadania a smerovanie"
- Vrstva základných štýlových komponentov (trieda `style`, pomenovanie v PascalCase): napr. [Lg](../../../ui/Lg/) (dizajnové tokeny a sklenené materiály), [Bg](../../../ui/Bg/) (bezšvové pozadie plátna), [Btn](../../../ui/Btn/) (jednotný systém tlačidiel), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); `_.js` neobsahuje žiadne JS exporty, iba vedľajší účinok importu vlastného `_.styl` a základných štýlových komponentov
- Vrstva interakčných a obsahových komponentov (trieda `ui`, veľká kamelí notácia): opätovne používa základné štýlové komponenty a moduly čistých JS nástrokov, exportuje rozhranie montáže čistej funkcie a vráti úchytku na odmontovanie alebo množinu ovládacích úchytiek (pri viacnásobnej n-tici úchytok ide `unmount` na koniec, 4 a viac položiek vráti pomenovaný objekt)
- Zvrstovanie výstavnej stránky [site/](../../../site/): zachováva konfiguráciu stránky [site.nt](../../../site/site.nt), Pug kostru a vstupný skript; všeobecné interakcie, prím a typografia sa všetko presúvajú do `ui/` alebo `pkg/`
- Zdieľané ukážkové rozloženie [ui/_demo/](../../../ui/_demo/): priečinok s prefixom `_` slúži na zdieľanie generátorov ukážkových údajov a verejných štýlov rozloženia (napr. `.DemoRow`, `.DemoCol`, `.DemoMsg`) pre priečinok `demo/` komponentov; proces kompilácie a distribúcie priečinky s podčiarkníkovým prefixom automaticky ignoruje

## 2. Šablóna a plánovanie adresárov

- Pred vytvorením nového zloženia najprv pozrite si existujúce komponenty v [ui/](../../../ui/) a [index komponentov](../README.md#内置组件); základné funkcie, ktoré je možné opätovne použiť, majú prioritné opätovné použitie alebo rozšírenie.
- Vytvárač automaticky aktualizuje [skupiny komponentov](../../../site/compGroup.js). Nástroje v malom camelCase sa priradia do `cat_js`, komponenty v veľkom camelCase do `cat_ui`; existujúcu skupinu je možné špecifikovať pomocou `--cat`. V koreňovom adresári repozitára spustením `bun new motionCurve` vytvoríte čistý skriptový komponent v malom camelCase. Vytvárač vygeneruje iba `_.js` a `i18n/zh/README.md`. Nahraďte ukázkovú funkciu a overte samostatne import aj skutočného volajúceho. Pozrite si [ease](../../../ui/ease/) a [textSegment](../../../ui/textSegment/).
- Komponenty so štýlmi a ukážkami sa pomenúvajú v stave UpperCamelCase. Spustite nasledujúci príkaz a vygenerujte úplnú štruktúru adresára.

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

- Pred vývojom si prečítajte [pravidlá pre JS kód](../../../skill/js.md) (čisté funkcie bez `class`, šípky, zlučené deklarácie `const`, premenné zoznamov končia na `_li`, anglické komentáre).
- Primitívy pre uzly, dotazy a čistenie sa jednotne importujú z [dom](../../../ui/dom/) (`../dom/_.js`):
  - Kontajnery a značky: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operácie a dotazy: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Udalosti a odhlásenie: `$on`, `$esc`, `$root`, `$un` (agreguje viacero funkcií odhlásenia a zaručuje idempotentné vyčistenie), `$unPush` (zbiera iba voliteľné odhlasovacie úchyty funkčného typu)
- Priamy volanie `document.createElement` je zakázané; pri čistení alebo nahradzovaní podpuzlov dynamických zoznamov používajte `$rm` alebo `$clear`, nespoľahujte sa na `.textContent = ''`, aby sa správanie v prehliadači aj v headless testovacom prostredí zhodovalo.
- Komponenty nesmú posielať priame biznisové požiadavky. Povinné rozhrania sa prenášajú podľa pozície do `init(load, submit)`, kallbacky pre tú istú voliteľnú funkciu sa podľa pozície prenášajú naraz do `setXxx(a, b, c)` a celá skupina sa registrová aj odhlasuje. Demo poskytuje lokálne dáta, oficiálny web si sám vstrekne kallbacky pre požiadavky. Úplný príklad pozrite v [Príručke pre vývoj komponentov](../../../skill/webc.md).
- Komponenty, ktoré prijímajú externé zoznamy alebo značky, musia podporovať načítavač `(lang) => ...` alebo poskytovať obsluhu aktualizácie na mieste, napr. `init(title, item_li)`. Nezávislý stav sa aktualizuje pomocou `setActive`, aby sa pri prepnutí jazyka zmeny synchronizovali bez obnovenia stránky a zachoval sa stav používateľskej interakcie (podrobnosti pozri v [špecifikácii viacerých jazykov a dokumentácie](./i18n.md)).
- Medzikomponentové závislosti sa importujú priamo relatívnou cestou (napr. `import '../Btn/_.js'` alebo `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../../pkg/cli/src/cmd/dl.js) a `webc add` automaticky vyriešia tranzitívne závislosti.

## 4. Zostavenie štýlov a ikon (`ui/<Comp>/_.styl`)

- Dodržujte [pravidlá štýlov a bezšvíhového dizajnu](./styl.md); prioritne opäť používajte premenné tokeny `Lg` a mená tried `Btn`/`Badge`, `@import` medzi komponentmi je zakázané.

## 5. Zostavenie samostatnej demonštrácie a dokumentácie

- Pravidlá demonštrácie nájdete v [príručke demonštrácie a ladenia](./demo.md), pravidlá pre heslá a README v [pravidlách viaczväzčnosti a dokumentácie](./i18n.md).

## 6. Testovanie a vizuálna akceptácia

1. V súbore [ui.component.test.js](../../../test/ui.component.test.js) doplňte jednotkové testy nových komponentov; ak dôjde k pridaniu alebo odstráneniu v adresári `ui/` alebo k zmene závislostí medzi komponentmi, synchronizovane aktualizujte [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js) a [cli.test.js](../../../test/cli.test.js).
2. Spustite `bun test` na overenie správania komponentov, dvojstupňového buildu (`dl` -> `pub`), inštalácie závislostí cez `add` a výstavby ukážkovej stránky.
3. Spustite `bun dev <Comp>` a `bun dev`, otvorte `http://127.0.0.1:3000` v prehliadači a skontrolujte desktop (`1280x800`) aj mobilný režim (`390x844`).

## 7. Kontrola a preklad do viacerých jazykov

- Porovnajte s [kodexom pre JS](../../../skill/js.md) a [pravidlami pre štýly a plynulý dizajn](./styl.md) a skontrolujte duplicitný kód aj konflikty mení tried.
- Po potvrdení finálnej verzie čínskej dokumentácie a záznamov spustite `bun run tran` pre synchronné vygenerovanie verzií v ďalších jazykoch.
