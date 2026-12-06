# @webc.site/rsbuild

Web və [Lynx](https://lynxjs.org/) iki platforma üçün vahid [Rsbuild](https://rsbuild.dev/) plugin toplusu və inkişat serveri vasitəçiləri.

Stylus kompilyasiyası və komponentlərarası stil məhdudiyyət yoxlamasının quraşdırılmasından, `$i18n` makrosunun reallıq zamanında yenidən yazılmasından, inkişat dövründə dil paketi sorğu interfeysi və fayl dəyişikliyi isti yeniləməsindən, eləcə də komponent vitrina saytı resurs indeks interfeysindən məsuldur.

## İstifadə

Demo [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) faylından:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Vitrina saytı inkişat vasitəçiləri ilə Web Rsbuild konfiqurasiyası yaratmaq
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // SSE yenidən yükləmə kanalı ilə Lynx Rsbuild konfiqurasiyası yaratmaq
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Komponent stil qaydalarını yoxlama (_.styl-də komponentlərarası @import qadağandır)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## İnterfeys

### rsbuildConf

`await rsbuildConf(opts)` tam Rsbuild konfiqurasiya obyekti yaradır:

- Ümumi parametrlər: `cwd`, `target` (`'web'` və ya `'lynx'`), `entry`, `out_dir` (standart `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Web-ə xas parametrlər: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- `target: 'lynx'` seçildikdə [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) yüklənir, `@webc.site/web`, `clip.js` və `scroll.js` avtomatik olaraq [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx)-in müvafiq tətbiqinə yönləndirilir və `all-in-one` paket bölmə strategiyası qurulur

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` və daimi hadisə axını yolu `I18N_WATCH_PATH` (`'/_i18n_watch'`) varsayılan giriştən eksport olunur:

- `.styl` çevrilməzdən əvvəl `stylCheck` icra olunur
- `$i18n` ehtiva edən `.js` modulu çevrilərkən yuxarıdan komponentin `i18n/<from_lang>/_.nt` faylı müəyyən edilərək `i18nTransform` çağırılır
- İnkişat serveri daxili `/_i18n/<comp_key>/<lang>.js` tələbə əsasən kompilyasiya interfeysi və `.nt` fayl gözləmə SSE push-dan ibarətdir

### stylCheck və stylCompile

`@webc.site/rsbuild/stylCheck.js`-dən import olunur:

- `stylCheck(code, file_path)`: Bütün `/_.styl` ilə bitən fayllarda `@import` qaydalarının olub-olmadığını yoxlayır; komponentlərarası istinad aşkarlandıqda strukturlaşdırılmış xəta atır və `_.js`-də import etməyi təklif edir
- `stylCompile(code, file_path, compress = false)`: Əvvəl `stylCheck` icra olunur, sonra [Stylus](https://stylus-lang.com/) ilə saf CSS ədədiyyatına kompilyasiya edilir

### pluginLynxReload və lanIpFind

`@webc.site/rsbuild/lynxReload.js`-dən import olunur:

- `pluginLynxReload()`: `RELOAD_PATH` (`'/_webc_reload'`) SSE nöqtəsini qeydə alır, hər Lynx inkremental səhvəsiz kompilyasiyadan sonra müstəqli müştəriyə `data: reload` push edir
- `lanIpFind()`: Bu maşındakı ilk qeyd-loopback IPv4 lokal şəbəkə ünvanını qaytarır; mobil qurğuların QR kod skanetməsi və ya debaq ünvanının daxil edilməsi üçün

### Vitrina saytı alətləri və pluginləri

`@webc.site/rsbuild/site.js`-dən import olunur:

- `pluginSite({ cwd, ui_dir, from_lang })`: Vitrina saytı inkişat rejimində `/ls/<lang>.json` və `/doc/<Comp>/<lang>.md` sorğularını keşidə saxlayaraq komponent siyahısını və sənədləri dinamik qaytarır
- Köməkçi eksportlar: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
