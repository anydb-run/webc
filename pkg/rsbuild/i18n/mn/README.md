# @webc.site/rsbuild

WebC-д зориулсан [Rsbuild](https://rsbuild.dev/) компиляцийн плагин, стилын шалгагч болон нийтлэг эхлүүлэгч код үүсгэгч.

Stylus компиляци болон бүрэлдэхүүн хоорондын стиль хязгаарлалтын шалгалтыг холбох, бүрэлдэхүүн/харуулалтын заагаар `$i18n` макрог хувиргах, хөгжүүлэлтийн үед шаардлага ёсоор хэлний багц болон SSE халуун шинэчлэлтийн интерфэйс хангах, мөн ажиллах үеийн замны зураглал болон эхлүүлэгч кодыг үүсгэх үүрэгтэй.

## Хэрэглэх

Демонстраци [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js)-ээс:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// WebC Stylus болон $i18n компиляцийн плагин бүхий тохиргоог үүсгэх
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Компонент хэв маягийн дүрмийг шалгах (_.styl дотор компонент хоорондын @import хориглох)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Интерфeйс

### rsbuildConf

`rsbuildConf(opts)` нь Rsbuild-ийн бүрэн тохиргооны объектыг үүсгэнэ:

- Нийтлэг сонголтууд: `cwd`, `entry`, `out_dir` (гадны утга `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Гаралт болон хуудасны сонголтууд: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`, Үйл явдлын урсгалын зам `I18N_WATCH_PATH` (`'/_i18n_watch'`) болон туслах функцүүд `compDirFind`, `devLangLoad` нь гадны эхлэл цэгээс гаргагдана:

- `.styl` хөрвүүлэхээ `stylCheck` гүйцэтгэнэ
- `$i18n` агуулсан `.js` модулиудыг хувиргах үед дээшээ хайж хамгийн ойрын `i18n/<from_lang>/_.nt` файлыг олно (мөн `demo/` директорийн заагаар автоматаар таслан, харуулалтын файл бүрэлдэхүүний үндсэн нөхцөлүүдийг буруу ашиглахаас сэргийлнэ)
- Үйлдвэрлэлийн горимд үндсэн багцын нөхцөлүүд `manifest`-ээр дамжин `i18nReg` болгон компиляцилагдана; харуулалтын багц `demo_manifest`-ээр дамжин `i18nComp` болгон компиляцилагдана; хөгжүүлэлтийн сервер дотор `/_i18n/<comp_key>/<lang>.js` шаардлага ёсны компиляцийн интерфэйс болон `.nt` файлын хяналтны SSE түлхэлт суурилсан байна

### boot болон runtimeMapBuild

`@webc.site/rsbuild/boot.js`-оос импортлоно:

- `runtimeMapBuild()`：`@webc.site/i18n` болон дотоод CSS шингэлэгчийн бодит замыг задлах, Rsbuild-ийн `alias` болон `dl` бүтээлэг хэрэгтэй `dl_map`-ыг синхрон буцаана
- `i18nBootCode(opts)`: хамтарсан `langConf` болон `/_i18n_watch` хөгжүүлэлтийн хяналтын эхлүүлэгч кодыг үүсгэнэ

### stylCheck ба stylCompile

`@webc.site/rsbuild/stylCheck.js`-аас импортод:

- `stylCheck(code, file_path)`: `/_.styl` төгсгөлт бүх файлуудад `@import` дүрмийн олдсоныг шалгаж, компонент хоорондын зааглалт олох үед бүтэцтэй алдаа гаргаж `_.js`-д импортохыг заана
- `stylCompile(code, file_path, compress = false)`: эхлээд `stylCheck` гүйцэтгэж, дараа нь [Stylus](https://stylus-lang.com/) хэрэглэн цэв CSS мөчлөг рүү компил болгоно
