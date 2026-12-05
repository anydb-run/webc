# @webc.site/rsbuild

Zjednotenie súbora pluginov a middleware vývojového servera pre [Rsbuild](https://rsbuild.dev/), ktoré podporuje tvorbu aplikácií pre webovú platformu aj [Lynx](https://lynxjs.org/).

Zodpovedá za montáž kompilácie Stylus a kontroly obmedzení štýlov medzi komponentmi, reálne prepisovanie makier `$i18n`, poskytovanie rozhraní na požiadavky jazykových balíkov počas vývoja a horúce načítavanie zmien súborov, ako aj rozhrania na indexovanie zdrojov komponentov v demonstračnej lokalite.

## Použitie

Demonštrácia pochádza zo súboru [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Vytvorí konfiguráciu Rsbuild pre web s middleware vývojového servera demonstračnej lokality
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Vytvorí konfiguráciu Rsbuild pre Lynx s kanálom pre načítavanie SSE
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Overí pravidlá štýlov komponentov (zakazuje @import medzi komponentmi v súboroch _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Rozhrania

### rsbuildConf

`await rsbuildConf(opts)` vytvorí kompletný objekt konfigurácie Rsbuild:

- Univerzálne možnosti: `cwd`, `target` (`'web'` alebo `'lynx'`), `entry`, `out_dir` (predvolene `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Možnosti špecifické pre web: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Pri výbere `target: 'lynx'` sa načíta [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin), pričom sa `@webc.site/web`, `clip.js` a `scroll.js` automaticky presmerujú na zodpovedajúce implementácie v [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) a nastaví sa stratégia rozdelenia balíkov `all-in-one`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` a trvalá cesta toku udalostí `I18N_WATCH_PATH` (`'/_i18n_watch'`) sa exportujú z predvoleného vstupného bodu:

- Pred konverziou súborov `.styl` sa vykoná `stylCheck`
- Pri konverzii modulov `.js` obsahujúcich `$i18n` sa nahor vyhľadá komponentný súbor `i18n/<from_lang>/_.nt` a vyvolá sa `i18nTransform`
- Vstavaný vývojový server poskytuje rozhranie `/_i18n/<comp_key>/<lang>.js` na kompiláciu podľa potreby a SSE zasielanie upozornení pri sledovaní zmien súborov `.nt`

### stylCheck a stylCompile

Importujte zo súboru `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: skontroluje, či všetky súbory končiace na `/_.styl` neobsahujú pravidlá `@import`; pri zistení odkazu medzi komponentmi vyvolá štruktúrovanú chybu a upozorní na import v súbore `_.js`
- `stylCompile(code, file_path, compress = false)`: najprv vykoná `stylCheck` a potom pomocou [Stylus](https://stylus-lang.com/) skompiluje kód na reťazec čisté CSS

### pluginLynxReload a lanIpFind

Importujte zo súboru `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: zaregistruje SSE koncový bod `RELOAD_PATH` (`'/_webc_reload'`), ktorý po každej inkrementálnej kompilácii Lynxu bez chýb odošle hostiteľskému klientovi správu `data: reload`
- `lanIpFind()`: vráti prvú lokálnu IPv4 adresu počítača, ktorá nie je slučkou, aby ju bolo možné použiť na skenovanie QR kódu alebo zadanie adresy na ladenie z mobilných zariadení

### Nástroje a pluginy demonstračnej lokality

Importujte zo súboru `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: v režime vývoja demonstračnej lokality zachytí cesty `/ls/<lang>.json` a `/doc/<Comp>/<lang>.md` a dynamicky vráti zoznam komponentov a dokumentáciu
- Pomocné exporty: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
