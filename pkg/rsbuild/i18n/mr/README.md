# @webc.site/rsbuild

webc साठी [Rsbuild](https://rsbuild.dev/) संकलन प्लगइन, शैली तपासणीकारक व सामान्य बूटस्ट्रॅप जनरेटर.

Stylus संकलन व क्रॉस-कंपोनेंट शैली-बंधन तपासणी माउंट करते, कंपोनेंट/डेमो सीमांनुसार `$i18n` मॅक्रो पुनर्लिखित करते, विकास-अवस्थेत आवश्यकतानुसार भाषा-पॅकेज व SSE हॉट-रिफ्रेश इंटरफेस प्रदान करते, तसेच रनटाइम पथ-मॅपिंग व बूटस्ट्रॅप कोड तयार करते.

## वापर

डेमो [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) मधून:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// WebC Stylus व `$i18n` संकलन प्लगइनसह कॉन्फिगरेशन तयार करा
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// कंपोनेंट स्टाइल नियम पडताळणी (_.styl मध्ये कंपोनेंट-व्यतिरिक्त @import मनाई)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## इंटरफेस

### rsbuildConf

`rsbuildConf(opts)` हे पूर्ण Rsbuild कॉन्फिगरेशन ऑब्जेक्ट तयार करते:

- सामान्य पर्याय: `cwd`, `entry`, `out_dir` (डीफॉल्ट `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- आउटपुट व पृष्ठ पर्याय: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`, इव्हेंट-स्ट्रीम पथ `I18N_WATCH_PATH` (`'/_i18n_watch'`) व साहाय्यक फंक्शन्स `compDirFind`, `devLangLoad` हे डीफॉल्ट एंट्रीमधून एक्सपोर्ट केले जातात:

- `.styl` ट्रान्सफॉर्म करण्यापूर्वी `stylCheck` चालवते
- `$i18n` असलेले `.js` मॉड्यूल रूपांतरित करताना, वरच्या दिशेने सर्वात जवळचा `i18n/<from_lang>/_.nt` शोधला जातो (`demo/` डायरेक्टरीच्या सीमेवर स्वयंचलितपणे तोडला जातो, ज्यामुळे डेमो फाइल्स कंपोनेंटच्या मूळ शब्दांचा चुकीचा वापर होऊ न शकतो).
- उत्पादन मोडमध्ये मुख्य पॅकेजचे शब्द `manifest` वापरून `i18nReg` मध्ये संकलित होतात, डेमो पॅकेजचे शब्द `demo_manifest` वापरून `i18nComp` मध्ये संकलित होतात; विकास सर्व्हरमध्ये `/_i18n/<comp_key>/<lang>.js` आवश्यकतानुसार संकलन इंटरफेस व `.nt` फाइल लिसनिंग SSE पुश अंतर्भुक्त आहे.

### boot व runtimeMapBuild

`@webc.site/rsbuild/boot.js` मधून आयात करा:

- `runtimeMapBuild()`：`@webc.site/i18n` आणि अंतर्निहित CSS इनजेक्टरच्या वास्तविक पथांचे विश्लेषण करून, Rsbuild `alias` आणि `dl` बिल्डसाठी वापरले जाणारे `dl_map` समकालिकपणे परत करते
- `i18nBootCode(opts)`: सामायिक `langConf` व `/_i18n_watch` विकास-लिसनिंग बूटस्ट्रॅप कोड तयार करते.

### stylCheck व stylCompile

`@webc.site/rsbuild/stylCheck.js` मधून आयात करा:

- `stylCheck(code, file_path)`: `/_.styl` ने समाप्त होणाऱ्या सर्व फाइलमध्ये `@import` नियम आढळतो का ते तपासतो; कंपोनेंट-व्यतिरिक्त रेफरन्स आढळल्यास स्ट्रक्चर्ड एरर टासून `_.js` मध्ये इम्पोर्ट करण्याचा सुचवतो
- `stylCompile(code, file_path, compress = false)`: प्रथम `stylCheck` चालवते, नंतर [Stylus](https://stylus-lang.com/) ने शुद्ध CSS स्ट्रिंगमध्ये कम्पाइल करते
