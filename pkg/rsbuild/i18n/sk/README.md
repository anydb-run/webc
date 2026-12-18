# @webc.site/rsbuild

Pre webc: kompilačný plugin pre [Rsbuild](https://rsbuild.dev/), kontrola štýlov a generátor spoločného boot kódu.

Zodpovedá za pripojenie kompilácie Stylus a kontrolu medzikomponentových obmedzení štýlov, prepisovanie makra `$i18n` podľa hraníc komponentu/demonstrácie, poskytovanie rozhrania pre jazykové balíky na požiadanie a hot reload cez SSE počas vývoja, a generovanie mapy ciest runtime a boot kódu.

## Použitie

Demonštrácia pochádza zo súboru [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Generuje konfiguráciu s kompilačnými pluginmi WebC Stylus a $i18n
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Overí pravidlá štýlov komponentov (zakazuje @import medzi komponentmi v súboroch _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Rozhrania

### rsbuildConf

`rsbuildConf(opts = {})` vytvorí kompletný objekt konfigurácie Rsbuild:

- `cwd`: koreňový adresár projektu, predvolene `process.cwd()`.
- `entry`: vstupný objekt Rsbuild, napr. `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: výstupný adresár vzhľadom na `cwd`, predvolene `'dist'`.
- `html_template`: cesta k šablóne stránky, účinná iba ak nie je deaktivovaný plugin HTML.
- `asset_prefix`: predpona adries zdrojov; pri vynechaní sa použije predvolená hodnota Rsbuild.
- `clean_dist`: či sa výstupný adresár pred zostavením vymaže, predvolene zapnuté v produkčnom režime.
- `flat_hash`: po nastavení na `true` rozloží zdroje do koreňa výstupu a použije 12-miestny obsahový hash a príponu určenú v `flat_ext_li`. Tento režim sa používa pri ukážkovom prehliadaní a zostavovaní stránok.
- `single_bundle`: po nastavení na `true` vypne asynchronné bloky kódu a vložené štýly a prevedie obrázky a ďalšie zdroje na Data URL, čím vytvorí jediný offline balík.
- `imports`: mapovanie externých závislostí; kľúčom je názov modulu alebo predpona končiaca sa znakom `/`. Zodpovedajúce importy sa zachovajú ako natívne externé importy ESM.
- `flat_ext_li`: zoznam prípon `[js, css, font, svg, png]` v režime `flat_hash`, predvolene `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang`: zdrojový jazyk, predvolene `zh`.
- `is_prod`: či sa zapne produkčný režim, predvolene `false`. Po zapnutí sa nastaví `mode: 'production'` a prepošle sa pluginom.
- `manifest` a `demo_manifest`: zoznamy jazykových balíkov v produkčnom režime, ktoré sa používajú na vytvorenie `i18nReg` a `i18nDemo`.
- `define`: tabuľka nahrádzania konštánt počas kompilácie.
- `disable_html`: po nastavení na `true` deaktivuje plugin HTML.
- `emit_manifest`: po nastavení na `true` vytvorí manifestový súbor Rsbuild.
- `onI18n`: spätné volanie pri aktualizácii slovníka `onI18n(comp_key)`; pri vynechaní sa obnovenie šíri cez SSE.
- `extra_plugins`: zoznam pluginov Rsbuild, ktoré sa pridajú po pluginoch WebC.
- `extra_alias`: cestné aliasy pridávané po aliasoch runtime, ktoré môžu prepísať vstavané mapovania.

Konfigurácia vždy používa prostredie `web`; pri sledovaní sa ignorujú adresáre `.git`, `node_modules` a `i18n` na ľubovoľnej úrovni.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` sa exportuje z predvoleného vstupu; všetky polia možno vynechať. `cwd` predvolene `process.cwd()`, `from_lang` predvolene `zh`, `is_prod` predvolene `false`, manifesty predvolene prázdne objekty.

Predpona vývojových požiadaviek `DEV_I18N_PREFIX` a cesta udalostného toku `I18N_WATCH_PATH` sa exportujú zo `@webc.site/rsbuild/const.js` a majú hodnoty `/_i18n/` a `/_i18n_watch`. Chovanie pluginu zahŕňa:

- Pred konverziou `.styl` spustí `stylCheck` a následne skompiluje pomocou `@1-/stylus`.
- Kompiluje šablóny `.pug` na modul aktualizácie DOM na strane prehliadača.
- Pomocou `i18nFile` z `@webc.site/compile` konvertuje moduly importujúce makro `$i18n`, vyhľadá najbližší súbor `i18n/<from_lang>/_.nt` a automaticky zastaví vyhľadávanie pri hranici adresára `demo/`, aby ukážkové súbory nemohli omylom použiť položky z hlavného komponentu.
- V produkčnom režime sa položky hlavného balíka prekladajú z `manifest` do `i18nReg` a položky ukážkového balíka z `demo_manifest` do `i18nDemo`.
- Vývojový server poskytuje rozhranie na kompiláciu na požiadanie `/_i18n/<comp_key>/<lang>.js` a SSE zasielanie `/_i18n_watch`. Po zmene súboru `.nt` zavolá `onI18n(comp_key)`; pri vynechaní odošle správu všetkým klientom SSE.

### boot a runtimeMapBuild

Importované z `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: rozlíši skutočné cesty `@webc.site/rsbuild/css.js` a `@webc.site/pugc/rt.js` a vráti `{ alias, dl_map }`. `alias` slúži Rsbuild na rozlíšenie importov runtime, `dl_map` mapuje názvy modulov do `[názov stiahnutého súboru, absolútna cesta]`.
- `i18nBootCode(opts)`: generuje reťazec spúšťacieho kódu pre jazyk. `opts` podporuje tieto polia:
  - `ui_root`: adresár komponentov, ktorý sa používa na vyhľadanie `ui/$i18n/_.js`.
  - `lang_li`: zoznam dostupných jazykov.
  - `from_lang`: zdrojový jazyk, predvolene prázdny reťazec.
  - `lang_expr`: reťazec výrazu odovzdávaný ako počiatočný jazyk; pri vynechaní ho zistí runtime.
  - `lang_hash_li`: zoznam hashov jazykových balíkov pre celý web; po odovzdaní vyvolá `setPacks(lang_base, lang_hash_li)`.
  - `lang_base`: predpona jazykových balíkov, predvolene `'/'`.
  - `dev_watch`: po nastavení na `true` importuje `devWatch` zo `$i18n/dev.js` a pripojí sa k toku udalostí horúcej aktualizácie.

### stylCheck a stylCompile

Importujte zo súboru `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: skontroluje všetky súbory končiace sa na `/_.styl`, či neobsahujú pravidlá `@import`. Ak nájde odkaz medzi komponentmi, vyvolá štruktúrovanú chybu `[10, message]` a upozorní, aby sa importoval do `_.js`.
- `stylCompile(code, file_path)`: najprv spustí `stylCheck` a potom skompiluje kód pomocou `@1-/stylus` na reťazec CSS so zachovaním pôvodného vnorenia. Tento vstup zdieľajú vývojová ukážka, zostavovanie stránok aj distribúcia komponentov.

### Vstrekovanie štýlov a tok udalostí

- `css(txt, root = globalThis.document)`：Importované z `@webc.site/rsbuild/css.js`. Vloží text štýlu do určeného dokumentu alebo Shadow Root, odstráni duplikáty podľa kontajnera a vráti vložený `CSSStyleSheet` alebo prvok `<style>`; v prípade duplikátu alebo neplatného vstupu vráti `null`.
- `cssLoad(url, doc = globalThis.document)`：Vloží do dokumentu odkaz na tabuľku štýlov uvedenú v `url`, odstráni duplikáty podľa adresy a vráti prvok `<link>` alebo `null`.
- `sseHub()`：Importované z `@webc.site/rsbuild/sse.js`, vráti `{ serve, broadcast, close }`. `serve(req, res)` prevezme SSE odpoveď, `broadcast(data = 'reload')` odošle správu všetkým klientom, `close()` ukončí a odpojí všetkých klientov.
