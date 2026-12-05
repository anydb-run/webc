# @webc.site/rsbuild

Web пен [Lynx](https://lynxjs.org/) екі платформасының құруын біріктіретін [Rsbuild](https://rsbuild.dev/) плагиндер жиыны мен даму серверінің middleware-тері.

Stylus компиляциясын және компоненттер арасындағы стиль шектеулерін тексеруді орналастыруға, `$i18n` макросын нақты уақытта қайта жазуға, даму кезеңінде тіл пакеттері сұранысы интерфейсін және файл өзгерістерін жапырық жаңартуды қамтамасыз етуге, сонымен қатар компонент көрсету сайтының ресурс индексі интерфейсін ұсынуға жауапты.

## Қолдану

[basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) мысалы:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Көрсету сайтының даму middleware-тері бар Web Rsbuild конфигурациясын генерлеу
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // SSE қайта жүктеу арнасы бар Lynx Rsbuild конфигурациясын генерлеу
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Компонент стиль ережелерін тексеру (_.styl файлында компоненттер арасындағы @import тыйым)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Интерфейс

### rsbuildConf

`await rsbuildConf(opts)` толық Rsbuild конфигурация объектісін генерлейді:

- Жалпы опциялар: `cwd`, `target` (`'web'` немесе `'lynx'`), `entry`, `out_dir` (болжас `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Web-ке арналған опциялар: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- `target: 'lynx'` таңдалғанда [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) жүктеледі, `@webc.site/web`, `clip.js` және `scroll.js` автоматты түрде [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) сәйкес реализацияларына қайта бағытталып, `all-in-one` бөлу стратегиясы бапталады

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` және тұрақты оқиға ағыны жолы `I18N_WATCH_PATH` (`'/_i18n_watch'`) негізгі кірістен экспортталады:

- `.styl` конвертацияланбас бұрын `stylCheck` орындалады
- `$i18n` бар `.js` модулі конвертацияланғанда, компоненттің `i18n/<from_lang>/_.nt` файлын жоғары қарай анықтап, `i18nTransform` шақырылады
- Даму сервері ішінде `/_i18n/<comp_key>/<lang>.js` талап бойынша компиляция интерфейсі мен `.nt` файлдарын бақылау арқылы SSE жіберу бар

### stylCheck пен stylCompile

`@webc.site/rsbuild/stylCheck.js` модулінен импортталады:

- `stylCheck(code, file_path)`: `/_.styl` жалғауымен аяқталатын барлық файлдарда `@import` ережесінің бар-жоғын тексереді, компоненттер арасындағы сілтеме табылса құрылымдалған қателікті тастап, `_.js` файлында импорттауды ұсынады
- `stylCompile(code, file_path, compress = false)`: алдымен `stylCheck` орындалады, содан кейін [Stylus](https://stylus-lang.com/) арқылы таза CSS тізбегіне компиляцияланады

### pluginLynxReload пен lanIpFind

`@webc.site/rsbuild/lynxReload.js` модулінен импортталады:

- `pluginLynxReload()`: `RELOAD_PATH` (`'/_webc_reload'`) SSE нүктесін тіркеп, Lynx инкрементті қатесіз компиляциядан кейін қожайын клиентке `data: reload` жібереді
- `lanIpFind()`: осы құрылғыдағы алғашқы loopback емес IPv4 жергілікті желі адресін қайтарады, мобильді құрылғыларда QR сканерлеу немесе реттеу адресін енгізу үшін

### Көрсету сайты құралдары мен плагиндері

`@webc.site/rsbuild/site.js` модулінен импортталады:

- `pluginSite({ cwd, ui_dir, from_lang })`: көрсету сайтының даму режимінде `/ls/<lang>.json` және `/doc/<Comp>/<lang>.md` сұраныстарын қосып алып, компонент тізімі мен құжаттаманы динамикалық түрде қайтарады
- Көмекші экспорттар: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
