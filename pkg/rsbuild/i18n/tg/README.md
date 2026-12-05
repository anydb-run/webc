# @webc.site/rsbuild

Маҷмӯи плагинҳо ва миёнаравии сервери таҳияи [Rsbuild](https://rsbuild.dev/)-ро, ки сохтмони дуҷонибаи Web ва [Lynx](https://lynxjs.org/)-ро муттаҳид мекунад.

Барои пайваст кардани компилятсияи Stylus ва санҷиши маҳдудиятҳои услуб байни ҷузъҳо, тағйир додани реалӣ-вақти макронҳои `$i18n`, таъмин кардани интерфейси дархостҳои бастаҳои забонӣ дар давраи таҳия ва навсозии гарми тағйироти файлҳо, инчунин интерфейси индексатсияи захираҳои пойгоҳи намоиши ҷузъҳо масъул аст.

## Истифода

Намоиш аз [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Ҳосил кардани конфигуратсияи Web Rsbuild бо миёнаравии тараққии сайтҳои намоишӣ
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Ҳосил кардани конфигуратсияи Lynx Rsbuild бо канали боркунии дубораи SSE
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Санҷиши қоидаҳои услуби компонентҳо (маманъи @import байни компонентҳо дар файлҳои _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## `# Интерфейс`

### rsbuildConf

`await rsbuildConf(opts)` объект пурраи конфигуратсияи Rsbuild-ро мекунад:

- Имтиҳототи умумӣ: `cwd`, `target` (`'web'` ё `'lynx'`), `entry`, `out_dir` (пешфарз `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Имтиҳототи махсуси Web: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Ҳангоми интихоби `target: 'lynx'`, [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) бор карда мешавад, `@webc.site/web`, `clip.js` ва `scroll.js` ба таври худкор ба амаликунандаи мувофиқи [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) равонакунӣ мешаванд ва стратегияи ҷудокунии `all-in-one` танзим карда мешавад

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` ва роҳи ҷараёни ҳодисаҳои доимӣ `I18N_WATCH_PATH` (`'/_i18n_watch'`) аз нуқтаи пешфарзи воридот содир карда мешавад:

- Пеш аз табдилдиҳии `.styl`, `stylCheck` иҷро карда мешавад
- Ҳангоми табдил додани модули `.js`-и дорои `$i18n`, ба боло ба ҷузъи `i18n/<from_lang>/_.nt` рафта, `i18nTransform`-ро иҷро кунед
- Сервери таҳияшаванда интерфейси компилятсияи талабӣ ва мониторинги файлҳои `.nt` барои пахши SSE-ро бо `/_i18n/<comp_key>/<lang>.js` ба таври сохташуда дохил мекунад

### stylCheck ва stylCompile

Аз `@webc.site/rsbuild/stylCheck.js` ворид кардан:

- `stylCheck(code, file_path)`：тафтиш мекунад, ки оё дар ҳамаи файлҳои бо `/_.styl` анҷомёфта қоидаи `@import` вуҷуд дорад; ҳангоми ошкор кардани истинодҳои байни ҷузъҳо хатои сохторёфта меандозад ва дар `_.js` ворид карданро пешниҳод мекунад.
- `stylCompile(code, file_path, compress = false)`：аввал `stylCheck`-ро иҷро карда, баъд бо истифода аз [Stylus](https://stylus-lang.com/) онро ба сатри софи CSS тарҷума мекунад

### pluginLynxReload ва lanIpFind

Аз `@webc.site/rsbuild/lynxReload.js` ворид кардан:

- `pluginLynxReload()`：`RELOAD_PATH`-ро (`'/_webc_reload'`) ҳамчун нуқтаи SSE сабт мекунад ва ҳар бор пас аз компилятсияи иловагии бе хатои Lynx ба муштарии мизбон `data: reload`-ро мефиристад
- `lanIpFind()`：адреси якуми IPv4-и шабакаи маҳаллии компютери ҷойгиршударо, ки адреси loopback нест, бармегардонад ва барои скан кардани QR-код ё ворид кардани адреси тасҳеҳӣ аз ҷониби дастгоҳҳои мобилӣ пешбинӣ шудааст

### Асбобҳо ва плагинҳои сомонаи намоишӣ

Аз `@webc.site/rsbuild/site.js` ворид кардан:

- `pluginSite({ cwd, ui_dir, from_lang })`：Дар реҷаи таҳияи сомонаи намоишӣ дархостҳои `/ls/<lang>.json` ва `/doc/<Comp>/<lang>.md`-ро идора карда, рӯйхати ҷузъҳо ва ҳуҷҷатҳоро ба таври динамикӣ бармегардонад
- Экспортҳои ёрирасон: `DEFAULT_SITE`、`siteCompScan`、`siteLangScan`、`docRead`、`briefFromMd`、`lsBuild`、`catalogCodeGen`
