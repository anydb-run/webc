# @webc.site/rsbuild

Нэгтгэсэн Web ба [Lynx](https://lynxjs.org/) хоёр платформын бүтээлийн [Rsbuild](https://rsbuild.dev/) plugin-үүдийн цуглуулга болон хөгжүүлэлтийн серверын middleware.

Stylus компиляци болон компонент хоорондын хэв маягийн хязгаарлалт шалгах, $i18n макрог үүрэгтэй хөрвүүлэх, хөгжүүлэлтийн үеийн хэлний багын хүсэлт интерфeйс болон файл өөрчлөлтийн хурдан шинэчлэл, мөн компонент тайлбар сайтын эх сурвалж индекс интерфeйс өгдөг.

## Хэрэглэх

Демонстраци [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js)-ээс:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Тайлбар сайтын хөгжүүлэлтийн middleware-тэй Web Rsbuild тохиргоог үүсгэх
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // SSE дахин ачаалалын сувагтай Lynx Rsbuild тохиргоог үүсгэх
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Компонент хэв маягийн дүрмийг шалгах (_.styl дотор компонент хоорондын @import хориглох)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Интерфeйс

### rsbuildConf

`await rsbuildConf(opts)` бүтэн Rsbuild тохиргооны объект үүсгэнэ:

- Нийтлэг сонголт: `cwd`, `target` (`'web'` эсвэл `'lynx'`), `entry`, `out_dir` (гарц `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Web зоригийн сонголт: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- `target: 'lynx'` сонголтод [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) ачааж, `@webc.site/web`, `clip.js` болон `scroll.js`-ийг [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx)-ийн харгалзах хэрэгжүүлэлт рүү автоматаар чиглүүлж `all-in-one` хуваах стратеги тохиргоно

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` болон байнгын үйл явдлын урсгалын зам `I18N_WATCH_PATH` (`'/_i18n_watch'`) өгөгдлийн эхлэлээс гаргадаг:

- `.styl` хөрвүүлэхээ `stylCheck` гүйцэтгэнэ
- `$i18n` агуулсан `.js` модулийг хөрвүүлэхэд дээшээ компонентийн `i18n/<from_lang>/_.nt`-ийг олж `i18nTransform`-ыг дуудана
- Хөгжүүлэлтийн сервер дотор `/_i18n/<comp_key>/<lang>.js` хэрэгтэйгээ компиляци интерфeйс болон `.nt` файл хяналтын SSE түвшлэлэлт агуулна

### stylCheck ба stylCompile

`@webc.site/rsbuild/stylCheck.js`-аас импортод:

- `stylCheck(code, file_path)`: `/_.styl` төгсгөлт бүх файлуудад `@import` дүрмийн олдсоныг шалгаж, компонент хоорондын зааглалт олох үед бүтэцтэй алдаа гаргаж `_.js`-д импортохыг заана
- `stylCompile(code, file_path, compress = false)`: эхлээд `stylCheck` гүйцэтгэж, дараа нь [Stylus](https://stylus-lang.com/) хэрэглэн цэв CSS мөчлөг рүү компил болгоно

### pluginLynxReload ба lanIpFind

`@webc.site/rsbuild/lynxReload.js`-аас импортод:

- `pluginLynxReload()`: `RELOAD_PATH` (`'/_webc_reload'`) SSE төвийг бүртгэж, Lynx нэмэгдэл алдаатайгүй компиляци бүрд эзэн үйлчлэгчид `data: reload` илгээнэ
- `lanIpFind()`: эхний нийлэг бүлэг биш IPv4 LAN хаягийг буцааж, утасны төхөөрөмжөөр QR код уншуулах эсвэл хяналтын хаяг оруулахад ашиглах

### Тайлбар сайтын хэрэгслүүд ба plugin-үүд

`@webc.site/rsbuild/site.js`-аас импортод:

- `pluginSite({ cwd, ui_dir, from_lang })`: тайлбар сайтын хөгжүүлэлтийн горвод `/ls/<lang>.json` ба `/doc/<Comp>/<lang>.md`-ийг барьж компонентийн жагсаалт ба бичлэгийг динамик хураална
- Тусламжтай эхлэлтүүд: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
