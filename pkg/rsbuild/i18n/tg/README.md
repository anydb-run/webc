# @webc.site/rsbuild

Плагини компилатсия, санҷандаи услуб ва генератори роҳнамои умумӣ барои [Rsbuild](https://rsbuild.dev/) бо дастгирии webc.

Барои пайваст кардани компилатсияи Stylus ва санҷиши маҳдудиятҳои услуби байни ҷузъҳо, дигар кардани макрои `$i18n` мутобиқи ҳудуди ҷузъ/намуна, фароҳам овардани бастаҳои забонии тибқи талаб дар давраи таҳия ва интерфейси навсозии гарм тавассути SSE, инчунин тавлиди харитаи роҳҳои иҷроӣ ва коди роҳнамо масъул аст.

## Истифода

Намоиш аз [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Тавлиди конфигуратсия бо плагинҳои компилатсияи WebC Stylus ва $i18n
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Санҷиши қоидаҳои услуби компонентҳо (маманъи @import байни компонентҳо дар файлҳои _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## `# Интерфейс`

### rsbuildConf

`rsbuildConf(opts)` объекти пурраи танзимоти Rsbuild-ро месозад:

- Интихоботи умумӣ: `cwd`, `entry`, `out_dir` (пешфарз `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Интихоботи баромад ва саҳифа: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` ҳамроҳ бо роҳи ҷараёни ҳодисаҳо `I18N_WATCH_PATH` (`'/_i18n_watch'`) ва функсияҳои ёрирасони `compDirFind`, `devLangLoad` аз нуқтаи воридшавии пешфарз содир мешаванд:

- Пеш аз табдилдиҳии `.styl`, `stylCheck` иҷро карда мешавад
- Ҳангоми табдили модули `.js` дорои `$i18n`, наздиктарин файли `i18n/<from_lang>/_.nt`-ро ба самти боло меёбад (ва дар ҳудуди пахшаи `demo/` худкор қатъ мекунад, то файлҳои намуна нодуруст аз ибораҳои ҷузъи асосӣ истифода накард)
- Дар режими истеҳсолӣ ибораҳои бастаи асосӣ тавассути `manifest` ба `i18nReg` компилатсия мешаванд, ибораҳои бастаи намуна бошанд тавассути `demo_manifest` ба `i18nComp` компилатсия мешаванд; сервери таҳия интерфейси компилатсияи тибқи талаби `/_i18n/<comp_key>/<lang>.js` ва пахши SSE барои назорати файлҳои `.nt`-ро ба таври дохилӣ фароҳам меорад

### boot ва runtimeMapBuild

Аз `@webc.site/rsbuild/boot.js` ворид карда мешавад:

- runtimeMapBuild(): `@webc.site/i18n` ва роҳи воқеии воридкунандаи дохилии CSS-ро таҳлил карда, ҳамзамон `alias`-и Rsbuild ва `dl_map`-ро барои сохтмони `dl` бармегардонад
- `i18nBootCode(opts)`: коди роҳнамои муштараки `langConf` ва назорати таҳиявӣ-ро барои `/_i18n_watch` тавлид мекунад

### stylCheck ва stylCompile

Аз `@webc.site/rsbuild/stylCheck.js` ворид кардан:

- `stylCheck(code, file_path)`：тафтиш мекунад, ки оё дар ҳамаи файлҳои бо `/_.styl` анҷомёфта қоидаи `@import` вуҷуд дорад; ҳангоми ошкор кардани истинодҳои байни ҷузъҳо хатои сохторёфта меандозад ва дар `_.js` ворид карданро пешниҳод мекунад.
- `stylCompile(code, file_path, compress = false)`：аввал `stylCheck`-ро иҷро карда, баъд бо истифода аз [Stylus](https://stylus-lang.com/) онро ба сатри софи CSS тарҷума мекунад
