# @webc.site/rsbuild

webc-க்காக [Rsbuild](https://rsbuild.dev/) தொகுப்பு செருகுநிரல், பாணிச் சரிபார்ப்பி மற்றும் பொதுவான வழிகாட்டி உருவாக்கி.

Stylus தொகுப்பு மற்றும் கூறுகளுக்கு இடையிலான பாணி கட்டுப்பாட்டுச் சரிபார்ப்பை இணைப்பது, கூறு/காட்சிப்படுத்தல் எல்லைகளின் அடிப்படையில் `$i18n` மேக்ரோக்களை மாற்றியமைப்பது, உருவாக்கக் காலத்தில் தேவைக்கேற்ப மொழிப் பொட்டலங்களையும் SSE வெப்பப் புதுப்பிப்பு இடைமுகத்தையும் வழங்குவது, மேலும் இயங்குநேர வழிச்சுருக்கப் பட்டியலையும் வழிகாட்டி நிரலையும் உருவாக்குவது.

## பயன்பாடு

[basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) காட்டரி:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// WebC Stylus மற்றும் $i18n தொகுப்பு செருகுநிரல்களுடன் கூடிய அமைப்பை உருவாக்குதல்
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// கூறு பாங்கு விதிகளை சரிபார்க்க (_.styl இல் கூறுகளுக்கு இடையேயான @import தடை)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## இடைமுகம்

### rsbuildConf

`rsbuildConf(opts)` முழுமையான Rsbuild கான்பிகரேஷன் ஆப்ஜெக்ட்டை உருவாக்குகிறது:

- பொது விருப்பங்கள்: `cwd`, `entry`, `out_dir` (இயல்புநிலை `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- வெளியீடு மற்றும் பக்க விருப்பங்கள்: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` மற்றும் நிகழ்வுப் பாய்வு வழி `I18N_WATCH_PATH` (`'/_i18n_watch'`), அத்துடன் உதவிச் செயலிகளான `compDirFind`, `devLangLoad` ஆகியவை இயல்புநிலை நுழைவுப் புள்ளியிலிருந்து ஏற்றுமதி செய்யப்படுகின்றன:

- `.styl` மொழிபெயர்ப்புக்கு முன் `stylCheck` இயக்குகிறது
- `$i18n` உள்ளடக்கிய `.js` மாட்யூல்களை மாற்றும்போது, மேல்நோக்கி அண்மைய `i18n/<from_lang>/_.nt` கோப்பைக் கண்டறிதல் (மேலும், காட்சிப்படுத்தல் கோப்புகள் கூறின் அசல் உள்ளடக்கத்தை எல்லை தாண்டி தவறாகப் பயன்படுத்துவதைத் தடுக்க `demo/` கோப்புறை எல்லையில் தானாக நிறுத்துதல்)
- உற்பத்தி நிலையில், முதன்மைப் பொட்டலத்தின் உள்ளடக்கங்கள் `manifest` வழியாக `i18nReg` ஆகத் தொகுக்கப்படுகின்றன; காட்சிப்படுத்தல் பொட்டலத்தின் உள்ளடக்கங்கள் `demo_manifest` வழியாக `i18nComp` ஆகத் தொகுக்கப்படுகின்றன; உருவாக்கச் சேவையில் `/_i18n/<comp_key>/<lang>.js` தேவைக்கேற்பத் தொகுப்பு இடைமுகமும் `.nt` கோப்புகளைக் கண்காணிக்கும் SSE தள்ளுதலும் உள்ளமைக்கப்பட்டுள்ளன

### boot மற்றும் runtimeMapBuild

`@webc.site/rsbuild/boot.js` இலிருந்து இறக்குமதி செய்க:

- `runtimeMapBuild()`：`@webc.site/i18n` மற்றும் உள்ளமைக்கப்பட்ட CSS செலுத்தியின் உண்மையான வழியைப் பகுப்பாய்வு செய்து, ஒரே நேரத்தில் Rsbuild-க்கான `alias` மற்றும் `dl` கட்டமைப்புக்குத் தேவையான `dl_map`-ஐத் திருப்பி அளிக்கிறது
- `i18nBootCode(opts)`: பகிரப்பட்ட `langConf` மற்றும் `/_i18n_watch` உருவாக்கக் கண்காணிப்பு வழிகாட்டி நிரலை உருவாக்குகிறது

### stylCheck மற்றும் stylCompile

`@webc.site/rsbuild/stylCheck.js` இலிருந்து ஏற்றுக்கொள்ளப்படுகிறது:

- `stylCheck(code, file_path)`: `/_.styl` இறுதியுள்ள அனைத்து கோப்புகளிலும் `@import` விதி என்னிடையேயுள்ளது என்பதை சோதனைக்கிறது; கூறுகளுக்கு இடையேயான குறிப்புகள் கண்டறியப்படும்போது அமைப்புகள் பிழை உருவாக்கி `_.js` இல் இறக்குமதி செய்ய சொல்கிறது
- `stylCompile(code, file_path, compress = false)`: முதலில் `stylCheck` இயக்குகிறது, பின் [Stylus](https://stylus-lang.com/) பயன்படுத்தி தூய CSS சரமாக மொழிபெயர்க்கிறது
