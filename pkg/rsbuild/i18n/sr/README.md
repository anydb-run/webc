# @webc.site/rsbuild

Компилациони плагин за [Rsbuild](https://rsbuild.dev/), проверилач стилова и заједнички генератор boot кода за webc.

Задужен за прикључивање Stylus компилације и провере стиловских ограничења између компоненти, трансформацију `$i18n` макроа по границима компоненте/демонстрације, испоруку језичких паковања по потреби и SSE интерфејса за топло освежавање у фази развоја, те генерацију runtime мапе путања и boot кода.

## Korišćenje

Demonstracija iz [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Генерисање конфигурације са WebC Stylus и $i18n компилационим плагинима
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Validira pravila stilova komponenti (zabranjen @import između komponenti u _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Interfejsi

### rsbuildConf

`rsbuildConf(opts)` generiše kompletan objekat konfiguracije za Rsbuild:

- Опште опције: `cwd`, `entry`, `out_dir` (подразумевано `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Опције излаза и страница: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`, SSE путања `I18N_WATCH_PATH` (`'/_i18n_watch'`) и помоћне функције `compDirFind`, `devLangLoad` извезени су из подразумеваног улаза:

- Pre konverzije `.styl` datoteka izvršava se `stylCheck`
- При трансформацији `.js` модула који садржи `$i18n`, према горе се локуира најближе `i18n/<from_lang>/_.nt` (са аутоматским пресјецањем на граници директоријума `demo/`, да се спречи да демо фајлони грешком користе терм
- У производном режиму ставки главног пакета прате `manifest` и компилују се у `i18nReg`, док демонстрациони пакет прати `demo_manifest` и компилује се у `i18nComp`; развојни сервер укључује интерфејс `/_i18n/<comp_key>/<lang>.js` за компилацију по потреби и праћење `.nt` датотека са SSE обавештавањем

### boot и runtimeMapBuild

Увођење из `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: Резолвира стварне путање `@webc.site/i18n` и уграђеног CSS инжектора, синхронски враћа Rsbuild `alias` и `dl_map` за `dl` компилацију
- `i18nBootCode(opts)`: генерише заједнички `langConf` и почетни код за развојно праћење `/_i18n_watch`

### stylCheck i stylCompile

Uvoz iz `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Proverava da li se u svim datotekama koje se završavaju na `/_.styl` pojavljuju pravila `@import`; pri otkrivanju reference između komponenti baca strukturiranu grešku i upućuje na uvoz u `_.js`
- `stylCompile(code, file_path, compress = false)`: Prvo izvršava `stylCheck`, zatim koristi [Stylus](https://stylus-lang.com/) za kompilaciju u čist CSS niz
