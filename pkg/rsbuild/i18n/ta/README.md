# @webc.site/rsbuild

Web மற்றும் [Lynx](https://lynxjs.org/) இருநிலை கட்டமைப்புகளுக்கான [Rsbuild](https://rsbuild.dev/) பிளக்-இன் தொகுப்பும் வளர்ச்சி சேவையக இடைநிலை நெறிமுறையும்.

Stylus மொழிபெயர்ப்பு மற்றும் கூறுகளுக்கு இடையேயான பாங்குக் கட்டுப்பாடு சோதனைகளை இணைத்து, `$i18n` மகரோவை நேரடியாக மறுஎழுத, வளர்ச்சி காலத்தில் மொழி தொகுப்பு கோரிக்கை இடைமுகமும் கோப்பு மாற்ற நேரடி புதுப்பிப்பும், கூறு வெளியீட்டு இணையதள வளச் சொற்பொருள் இடைமுகமும் வழங்குகிறது.

## பயன்பாடு

[basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) காட்டரி:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// வெளியீட்டு இணையதள வளர்ச்சி இடைநிலையுடன் Web Rsbuild உள்ளமைப்பை உருவாக்கு
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // SSE மறுபதிவு சேனலுடன் Lynx Rsbuild உள்ளமைப்பை உருவாக்கு
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// கூறு பாங்கு விதிகளை சரிபார்க்க (_.styl இல் கூறுகளுக்கு இடையேயான @import தடை)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## இடைமுகம்

### rsbuildConf

`await rsbuildConf(opts)` முழு Rsbuild உள்ளமைப்பு பொருளை உருவாக்குகிறது:

- பொது விருப்பங்கள்: `cwd`, `target` (`'web'` அல்லது `'lynx'`), `entry`, `out_dir` (இயல்பு `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Web தனி விருப்பங்கள்: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- `target: 'lynx'` தேர்ந்தெடுக்கப்படும்போது [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) ஏற்றப்படுகிறது; `@webc.site/web`, `clip.js` மற்றும் `scroll.js` ஆகியவை [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) தொடர்புடைய முடிவமைப்புகளுக்கு தானாக முழுவதும் மீறுவனவாக மாற்றப்படுகின்றன; `all-in-one` பிரிப்பு விதிக் கோவை நிறுவுகிறது

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` மற்றும் நிரந்தர நிகழ்வு ஓட்டப் பாதை `I18N_WATCH_PATH` (`'/_i18n_watch'`) இயல்பு புகைமுகத்தில் ஏற்றுக்கொள்ளப்படுகிறது:

- `.styl` மொழிபெயர்ப்புக்கு முன் `stylCheck` இயக்குகிறது
- `$i18n` கொண்ட `.js` மடல்களை மொழிபெயர்த்தபோது, கூறு `i18n/<from_lang>/_.nt` இல் மேல்நோக்கி அமைப்பை அணுகி `i18nTransform` ஐ அழைக்கிறது
- வளர்ச்சி சேவையகம் `/_i18n/<comp_key>/<lang>.js` தேவைப்படி மொழிபெயர்ப்பு இடைமுகமும் `.nt` கோப்பு பின்பேற்பு SSE தள்ளல்களும் உள்நீக்கம் செய்கிறது

### stylCheck மற்றும் stylCompile

`@webc.site/rsbuild/stylCheck.js` இலிருந்து ஏற்றுக்கொள்ளப்படுகிறது:

- `stylCheck(code, file_path)`: `/_.styl` இறுதியுள்ள அனைத்து கோப்புகளிலும் `@import` விதி என்னிடையேயுள்ளது என்பதை சோதனைக்கிறது; கூறுகளுக்கு இடையேயான குறிப்புகள் கண்டறியப்படும்போது அமைப்புகள் பிழை உருவாக்கி `_.js` இல் இறக்குமதி செய்ய சொல்கிறது
- `stylCompile(code, file_path, compress = false)`: முதலில் `stylCheck` இயக்குகிறது, பின் [Stylus](https://stylus-lang.com/) பயன்படுத்தி தூய CSS சரமாக மொழிபெயர்க்கிறது

### pluginLynxReload மற்றும் lanIpFind

`@webc.site/rsbuild/lynxReload.js` இலிருந்து ஏற்றுக்கொள்ளப்படுகிறது:

- `pluginLynxReload()`: `RELOAD_PATH` (`'/_webc_reload'`) SSE முனையத்தை பதிவு செய்க; ஒவ்வொரு Lynx தீர்மானமான தவறற்ற மொழிபெயர்ப்புக்குப் பிறகும் உயர்ந்த வாடிக்கையாளருக்கு `data: reload` தள்ளுகிறது
- `lanIpFind()`: இயந்திரத்தின் முதல் அகலாக்கப்படாத IPv4 உள்ளிணைய முகவரியை திருப்புகிறது, மொபைல் சாதனங்கள் QR ஸ்கேன் அல்லது சோதனை முகவரி உள்ளிட பயன்படுகிறது

### வெளியீட்டு இணையதள கருவிகள் மற்றும் பிளக்-இன்

`@webc.site/rsbuild/site.js` இலிருந்து ஏற்றுக்கொள்ளப்படுகிறது:

- `pluginSite({ cwd, ui_dir, from_lang })`: வெளியீட்டு இணையதள வளர்ச்சி முறையில் `/ls/<lang>.json` மற்றும் `/doc/<Comp>/<lang>.md` கோரிக்கைகளை பிடித்து, கூறு பட்டியலையும் ஆவணங்களையும் தானியங்கிய முறையில் திருப்புகிறது
- உதவி ஏற்றுகள்: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
