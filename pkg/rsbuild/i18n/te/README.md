# @webc.site/rsbuild

webc కోసం [Rsbuild](https://rsbuild.dev/) కంపైలేషన్ ప్లగిన్, స్టైల్ చెకర్ మరియు కామన్ బూట్‌స్ట్రాప్ జనరేటర్.

Stylus కంపైలేషన్‌ను మౌంట్ చేయడం, కాంపోనెంట్ల మధ్య స్టైల్ పరిమితులను తనిఖీ చేయడం, కాంపోనెంట్/డెమో సరిహద్దుల ప్రకారం `$i18n` మ్యాక్రోలను మార్చడం, డెవలప్‌మెంట్ సమయంలో అవసరానుసారం భాషా ప్యాకేజీలు మరియు SSE హాట్ రిఫ్రెష్ ఇంటర్‌ఫేస్‌ను అందించడం, అలాగే రన్‌టైమ్ పాత్ మ్యాపింగ్‌లు మరియు బూట్‌స్ట్రాప్ కోడ్‌ను రూపొందించడంలో బాధ్యత వహిస్తుంది.

## ఉపయోగం

డెమో [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) నుండి:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// WebC Stylus మరియు $i18n కంపైలేషన్ ప్లగిన్‌లతో కూడిన కాన్ఫిగరేషన్‌ను రూపొందించడం
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// కంపోనెంట్ శైలి నియమాలను ధ్రువీకరించండి (_.styl లో క్రాస్-కంపోనెంట్ @import అనుమతించబడదు)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## ఇంటర్‌ఫేస్

### rsbuildConf

`rsbuildConf(opts)` పూర్తి Rsbuild కాన్ఫిగరేషన్ ఆబ్జెక్ట్‌ను రూపొందిస్తుంది:

- సాధారణ ఎంపికలు: `cwd`, `entry`, `out_dir` (డీఫాల్ట్‌గా `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- అవుట్‌పుట్ మరియు పేజీ ఎంపికలు: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`, ఈవెంట్ ఫ్లో పాత్ `I18N_WATCH_PATH` (`'/_i18n_watch'`), అలాగే సహాయక ఫంక్షన్‌లు `compDirFind`, `devLangLoad` డీఫాల్ట్ ఎంట్రీ నుంచి ఎక్స్‌పోర్ట్ చేయబడతాయి:

- `.styl` మార్పిడికి ముందు `stylCheck`ను నిర్వహిస్తుంది
- `$i18n` కలిగిన `.js` మాడ్యూల్‌లను మార్చేటప్పుడు, పైకి వెళ్లి అత్యంత సమీపంలోని `i18n/<from_lang>/_.nt` ఫైల్‌ను గుర్తిస్తుంది (`demo/` డైరెక్టరీ సరిహద్దు వద్ద స్వయంచాలకంగా ఆపివేస్తుంది, డెమో ఫైల్‌లు కాంపోనెంట్‌కు చెందిన పదాలను తప్పుగా ఉపయోగించకుండా)
- ప్రొడక్షన్ మోడ్‌లో మెయిన్ బండిల్ పదాలు `manifest` ద్వారా `i18nReg`గా కంపైల్ అవుతాయి; డెమో బండిల్ పదాలు `demo_manifest` ద్వారా `i18nComp`గా కంపైల్ అవుతాయి; డెవలప్‌మెంట్ సర్వర్‌లో `/_i18n/<comp_key>/<lang>.js` అవసరానుసారం కంపైలేషన్ ఇంటర్‌ఫేస్ మరియు `.nt` ఫైల్‌లను పర్యవేక్షించే SSE పుష్ అంతర్నిర్మితంగా ఉంటుంది

### boot మరియు runtimeMapBuild

`@webc.site/rsbuild/boot.js` నుంచి ఇమ్‌పోర్ట్ చేయడం:

- `runtimeMapBuild()`：`@webc.site/i18n` మరియు అంతర్నిర్మిత CSS ఇంజెక్టర్ యొక్క వాస్తవ పథాలను విశ్లేషించి, Rsbuild `alias` మరియు `dl` నిర్మాణానికి అవసరమైన `dl_map`ను సమకాలికంగా తిరిగి ఇస్తుంది
- `i18nBootCode(opts)`: పంచుకునే `langConf` మరియు `/_i18n_watch` డెవలప్‌మెంట్ పర్యవేక్షణ బూట్‌స్ట్రాప్ కోడ్‌ను రూపొందిస్తుంది

### stylCheck మరియు stylCompile

`@webc.site/rsbuild/stylCheck.js` నుండి ఇమ్పోర్ట్ చేయండి:

- `stylCheck(code, file_path)`：`/_.styl`తో ముగిసే అన్ని ఫైల్‌లలో `@import` నియమాలు ఉన్నాయో లేదో తనిఖీ చేస్తుంది; క్రాస్-కంపోనెంట్ రిఫరెన్స్ కనిపిస్తే నిర్మితమైన తప్పును ప్రసారం చేసి, `_.js`లో ఇమ్పోర్ట్ చేయాలని సూచిస్తుంది
- `stylCompile(code, file_path, compress = false)`：ముందుగా `stylCheck`ను నిర్వహించి, ఆపై [Stylus](https://stylus-lang.com/) ఉపయోగించి శుద్ధ CSS స్ట్రింగ్‌గా కంపైల్ చేస్తుంది
