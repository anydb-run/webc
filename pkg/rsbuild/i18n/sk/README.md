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

`rsbuildConf(opts)` vytvorí kompletný objekt konfigurácie Rsbuild:

- Všeobecné možnosti: `cwd`, `entry`, `out_dir` (predvolené `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Možnosti výstupu a stránky: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`, cesta udalostného prúdu `I18N_WATCH_PATH` (`'/_i18n_watch'`) a pomocné funkcie `compDirFind`, `devLangLoad` sa exportujú z predvoleného vstupu:

- Pred konverziou súborov `.styl` sa vykoná `stylCheck`
- Pri transformácii `.js` modulov obsahujúcich `$i18n` sa smerom nahor hľadá najbližší `i18n/<from_lang>/_.nt` (a na hranici adresára `demo/` sa automaticky preruší, aby sa zabránilo chybnému použitiu záznamov komponentu v demonstračných súboroch prekročením hranice)
- V produkčnom režime sa záznamy hlavného balíka kompilujú cez `manifest` do `i18nReg`, záznamy demonstračného balíka cez `demo_manifest` do `i18nComp`; vývojový server obsahuje zabudované rozhranie on-demand kompilácie `/_i18n/<comp_key>/<lang>.js` a SSE push sledovania súborov `.nt`

### boot a runtimeMapBuild

Importované z `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: Rozrieši skutočné cesty `@webc.site/i18n` a vstavaného CSS injektora, synchronne vráti Rsbuild `alias` a `dl_map` pre build `dl`
- `i18nBootCode(opts)`: vygeneruje zdieľaný `langConf` a boot kód vývojového sledovania `/_i18n_watch`

### stylCheck a stylCompile

Importujte zo súboru `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: skontroluje, či všetky súbory končiace na `/_.styl` neobsahujú pravidlá `@import`; pri zistení odkazu medzi komponentmi vyvolá štruktúrovanú chybu a upozorní na import v súbore `_.js`
- `stylCompile(code, file_path, compress = false)`: najprv vykoná `stylCheck` a potom pomocou [Stylus](https://stylus-lang.com/) skompiluje kód na reťazec čisté CSS
