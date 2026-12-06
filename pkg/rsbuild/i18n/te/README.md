# @webc.site/rsbuild

వెబ్ మరియు [Lynx](https://lynxjs.org/) రెండు ప్లాట్‌ఫారమ్‌ల నిర్మాణాలను ఏకీకృతం చేసే [Rsbuild](https://rsbuild.dev/) ప్లగిన్ సమూహం మరియు డెవలప్‌మెంట్ సర్వర్ మిడిల్‌వేర్.

Stylus కంపైలేషన్‌ను మౌంట్ చేయడం, క్రాస్-కంపోనెంట్ శైలి నియంత్రణలను తనిఖీ చేయడం, `$i18n` మ్యాక్రోలను రియల్‌టైమ్‌లో మార్చడం, డెవలప్‌మెంట్ సమయంలో భాషా ప్యాకేజీల కోసం రిక్వెస్ట్ ఇంటర్‌ఫేస్‌ను అందించడం, ఫైల్ మార్పుల హాట్ రిఫ్రెష్‌ను అందించడం, అలాగే కంపోనెంట్ డిస్‌ప్లే సైట్ వనరుల ఇండెక్స్ ఇంటర్‌ఫేస్‌ను అందించడం.

## ఉపయోగం

డెమో [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) నుండి:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// డిస్‌ప్లే సైట్ డెవలప్‌మెంట్ మిడిల్‌వేర్‌తో కూడిన వెబ్ Rsbuild కాన్ఫిగరేషన్‌ను రూపొందించండి
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // SSE రీలోడ్ చానెల్‌తో కూడిన Lynx Rsbuild కాన్ఫిగరేషన్‌ను రూపొందించండి
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// కంపోనెంట్ శైలి నియమాలను ధ్రువీకరించండి (_.styl లో క్రాస్-కంపోనెంట్ @import అనుమతించబడదు)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## ఇంటర్‌ఫేస్

### rsbuildConf

`await rsbuildConf(opts)` పూర్తి Rsbuild కాన్ఫిగరేషన్ ఆబ్జెక్ట్‌ను రూపొందిస్తుంది:

- సాధారణ ఎంపికలు: `cwd`, `target` (`'web'` లేదా `'lynx'`), `entry`, `out_dir` (డిఫాల్ట్‌గా `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- వెబ్ ప్రత్యేక ఎంపికలు: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- `target: 'lynx'` ఎంచుకున్నప్పుడు [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin)ను లోడ్ చేసి, `@webc.site/web`, `clip.js` మరియు `scroll.js`లను [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx)లోని సంబంధిత అమలులకు స్వయంచాలకంగా రీడైరెక్ట్ చేసి, `all-in-one` ప్యాకేజింగ్ వ్యూహాన్ని కాన్ఫిగర్ చేస్తుంది

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` మరియు స్థిర ఈవెంట్ ఫ్లో పాత్ `I18N_WATCH_PATH` (`'/_i18n_watch'`) డిఫాల్ట్ ఎంట్రీ నుండి ఎగుమతి చేయబడతాయి:

- `.styl` మార్పిడికి ముందు `stylCheck`ను నిర్వహిస్తుంది
- `$i18n` కలిగిన `.js` మాడ్యూల్‌లను మార్చేటప్పుడు, పైకి వెళ్లి కంపోనెంట్ `i18n/<from_lang>/_.nt`ను గుర్తించి `i18nTransform`ను పిలుస్తుంది
- డెవలప్‌మెంట్ సర్వర్‌లో `/_i18n/<comp_key>/<lang>.js` అవసరానుసారం కంపైలేషన్ ఇంటర్‌ఫేస్ మరియు `.nt` ఫైల్‌లను గమనించే SSE పుష్ అంతర్నిర్మితంగా ఉంటుంది

### stylCheck మరియు stylCompile

`@webc.site/rsbuild/stylCheck.js` నుండి ఇమ్పోర్ట్ చేయండి:

- `stylCheck(code, file_path)`：`/_.styl`తో ముగిసే అన్ని ఫైల్‌లలో `@import` నియమాలు ఉన్నాయో లేదో తనిఖీ చేస్తుంది; క్రాస్-కంపోనెంట్ రిఫరెన్స్ కనిపిస్తే నిర్మితమైన తప్పును ప్రసారం చేసి, `_.js`లో ఇమ్పోర్ట్ చేయాలని సూచిస్తుంది
- `stylCompile(code, file_path, compress = false)`：ముందుగా `stylCheck`ను నిర్వహించి, ఆపై [Stylus](https://stylus-lang.com/) ఉపయోగించి శుద్ధ CSS స్ట్రింగ్‌గా కంపైల్ చేస్తుంది

### pluginLynxReload మరియు lanIpFind

`@webc.site/rsbuild/lynxReload.js` నుండి ఇమ్పోర్ట్ చేయండి:

- `pluginLynxReload()`：`RELOAD_PATH` (`'/_webc_reload'`) SSE ఎండ్‌పాయింట్‌ను నమోదు చేసి, Lynx ఇన్‌క్రిమెంటల్ కంపైలేషన్ ప్రతిసారీ తప్పులు లేకుండా పూర్తయినప్పుడు హోస్ట్ క్లయింట్‌కు `data: reload`ను పుష్ చేస్తుంది
- `lanIpFind()`：స్థానిక యంత్రంలోని మొదటి నాన్-లూప్‌బ్యాక్ IPv4 లోకల్ నెట్‌వర్క్ చిరునామాను తిరిగి ఇస్తుంది; మొబైల్ పరికరాలు QR కోడ్ స్కాన్ చేయడానికి లేదా డీబగ్ చిరునామాను నమోదు చేయడానికి ఉపయోగించవచ్చు

### డిస్‌ప్లే సైట్ సాధనాలు మరియు ప్లగిన్‌లు

`@webc.site/rsbuild/site.js` నుండి ఇమ్పోర్ట్ చేయండి:

- `pluginSite({ cwd, ui_dir, from_lang })`：డిస్‌ప్లే సైట్ డెవలప్‌మెంట్ మోడ్‌లో `/ls/<lang>.json` మరియు `/doc/<Comp>/<lang>.md` రిక్వెస్ట్‌లను ఇంటర్‌సెప్ట్ చేసి, కంపోనెంట్ లిస్ట్ మరియు డాక్యుమెంటేషన్‌ను డైనమిక్‌గా తిరిగి ఇస్తుంది
- సహాయక ఎగుమతులు: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
