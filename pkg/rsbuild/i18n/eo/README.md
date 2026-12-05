# @webc.site/rsbuild

Unuigita kromprogramaro kaj intermeziloj de la disvolva servilo de [Rsbuild](https://rsbuild.dev/) por la duobla-cela konstruado de Web kaj [Lynx](https://lynxjs.org/).

Taskas je la alŝuto de Stylus-kompilado kaj interkompona stila restrikt-ekzameno, realtempa reskribado de la `$i18n`-makro, provado de la pet-interface por lingvaj pakoj kaj varma reŝarĝo de dosieraj ŝanĝoj dum la disvolva periodo, kaj la interface por la resursa indekso de la komponenta montradostacio.

## Uzado

Ekzemplo el [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Generu la Web Rsbuild-konfiguraĵon kun la montradostacia disvolva intermezilo
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Generu la Lynx Rsbuild-konfiguraĵon kun SSE-reŝarĝa kanalo
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Kontrolu la komponentajn stilarolegojn (interkompona @import en _.styl estas malpermesita)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Interface

### rsbuildConf

`await rsbuildConf(opts)` generas plenan Rsbuild-konfiguraĵan objekton:

- Komunalaj opcioj: `cwd`, `target` (`'web'` aŭ `'lynx'`), `entry`, `out_dir` (normale `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Web-specifaj opcioj: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Kiam `target: 'lynx'` estas elektita, oni ŝargas [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin), aŭtomate redirektas `@webc.site/web`, `clip.js` kaj `scroll.js` al la korespondaj implementoj de [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) kaj enkonfigurumas la `all-in-one` ŝir-politikon

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` kaj la daŭra eventflua vojo `I18N_WATCH_PATH` (`'/_i18n_watch'`) estas eksportitaj de la defaŭta enirejo:

- Antaŭ la konverso de `.styl`, ekzecu `stylCheck`
- Kiam konverti `.js`-modulon enhavantan `$i18n`, supren lokalizu la komponentan `i18n/<from_lang>/_.nt` kaj voku `i18nTransform`
- La developa servilo enhavas integritan interfacon por postula kompilado ĉe `/_i18n/<comp_key>/<lang>.js` kaj SSE-pushtenion pro `.nt`-dosieroj

### stylCheck kaj stylCompile

Enportita el `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: kontrolu ĉu iu ajn dosiero, kiu finiĝas per `/_.styl`, enhavas `@import`-regulon; se troviĝas interkomponenta referenco, lanĉu strukturan eraron kaj sugestu enporti en `_.js`
- `stylCompile(code, file_path, compress = false)`: unue ekzeku `stylCheck`, poste uzante [Stylus](https://stylus-lang.com/) kompilu al pura CSS-ĉeno

### pluginLynxReload kaj lanIpFind

Enportita el `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: registras `RELOAD_PATH` (`'/_webc_reload'`) SSE-punkton; post ĉiu senerara inkrementa Lynx-kompilado ĝi sendas `data: reload` al la gastiga kliento
- `lanIpFind()`: donas la unuan ne-cirklan IPv4-retaadreson de la loka maŝino, por ke movaj aparatoj skanu la QR-kodon aŭ eniru la debugadreson

### Iloj kaj plugiloj de la montra retejo

Enportataj de `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: en la evolua reĝimo de la montra retejo, interceptas `/ls/<lang>.json` kaj `/doc/<Comp>/<lang>.md` por dinamike provizi la komponentliston kaj dokumentaron
- Aŭdataj eksportoj: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
