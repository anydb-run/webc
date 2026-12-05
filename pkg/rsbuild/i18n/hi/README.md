# @webc.site/rsbuild

Web और [Lynx](https://lynxjs.org/) — दोनों प्लेटफॉर्म की बिल्ड के लिए एकीकृत [Rsbuild](https://rsbuild.dev/) प्लगइन सेट और डेवलपमेंट सर्वर मीडियम।

Stylus कम्पाइलेशन और क्रॉस-कम्पोनेंट स्टाइल प्रतिबंध जाँच माउंट करना, `$i18n` मैक्रो का रीयल-टाइम रीराइटिंग, डेवलपमेंट अवधि में भाषा पैक रिक्वेस्ट इंटरफ़ेस और फ़ाइल परिवर्तन हीट रीफ्रेश प्रदान करना, तथा कंपोनेंट शोकेस साइट रिसोर्स इंडेक्स इंटरफ़ेस।

## उपयोग

डेमो [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) से:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// शोकेस साइट डेव मीडियम के साथ Web Rsbuild कॉन्फ़िगेशन जनरेट करें
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // SSE रीलोड चैनल के साथ Lynx Rsbuild कॉन्फ़िगेशन जनरेट करें
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// कंपोनेंट स्टाइल नियम सत्यापित करें (_.styl में क्रॉस-कंपोनेंट @import प्रतिबंधित है)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## इंटरफ़ेस

### rsbuildConf

`await rsbuildConf(opts)` पूर्ण Rsbuild कॉन्फ़िग ऑब्जेक्ट जनरेट करता है:

- सामान्य विकल्प: `cwd`, `target` (`'web'` या `'lynx'`), `entry`, `out_dir` (डिफ़ॉल्ट `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Web-विशिष्ट विकल्प: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- जब `target: 'lynx'` चुना जाता है तो [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) लोड होता है, `@webc.site/web`, `clip.js` और `scroll.js` को स्वतः [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) की संगत क्रियाशीलता पर रीडायरेक्ट किया जाता है और `all-in-one` चंक-ब्रेकिंग रणनीति कॉन्फ़िगर की जाती है

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` और स्थायी इवेंट-स्ट्रीम पथ `I18N_WATCH_PATH` (`'/_i18n_watch'`) डिफ़ॉल्ट एंट्री से निर्यातित होते हैं:

- `.styl` रूपांतरण से पहले `stylCheck` चलाया जाता है
- जिस `.js` मॉड्यूल में `$i18n` शामिल है, उसे रूपांतरित करते समय ऊपर की ओर कंपोनेंट `i18n/<from_lang>/_.nt` का पता लगाया जाता है और `i18nTransform` की पुनरावसां होती है
- डेव सर्वर में `/_i18n/<comp_key>/<lang>.js` ऑन-डिमांड कम्पाइल इंटरफ़ेस और `.nt` फ़ाइल वॉचिंग SSE पुश built-in हैं

### stylCheck और stylCompile

`@webc.site/rsbuild/stylCheck.js` से आयात करें:

- `stylCheck(code, file_path)`: सभी फ़ाइलों की जाँच करता है जो `/_.styl` पर समाप्त होती हैं, कि क्या उनमें `@import` नियम उपस्थित है; क्रॉस-कंपोनेंट संदर्भ पाए जाने पर स्ट्रक्चर्ड एरर फेंका जाता है और संकेत दिया जाता है कि `_.js` में इम्पोर्ट करें
- `stylCompile(code, file_path, compress = false)`: पहले `stylCheck` चलाया जाता है, फिर [Stylus](https://stylus-lang.com/) का उपयोग करके शुद्ध CSS स्ट्रिंग में कम्पाइल किया जाता है

### pluginLynxReload और lanIpFind

`@webc.site/rsbuild/lynxReload.js` से आयात करें:

- `pluginLynxReload()`: `RELOAD_PATH` (`'/_webc_reload'`) SSE एंडपॉइंट पंजीकृत करता है, प्रत्येक Lynx इंक्रीमेंटल त्रुटि-रहित कम्पाइलेशन के बाद होस्ट क्लाइंट को `data: reload` पुश किया जाता है
- `lanIpFind()`: इसी मशीन का पहला नॉन-लूपबैक IPv4 लैन एड्रेस लौटाता है, ताकि मोबाइल डिवाइस पर स्कैन या डिबग एड्रेस इन्पुट किया जा सके

### शोकेस साइट टूल्स और प्लगइन्स

`@webc.site/rsbuild/site.js` से आयात करें:

- `pluginSite({ cwd, ui_dir, from_lang })`: शोकेस साइट डेव मोड में `/ls/<lang>.json` और `/doc/<Comp>/<lang>.md` को इंटरसेप्ट करके कंपोनेंट सूची और दस्तावेज़ गतिशील रूप से लौटाने पर प्रतिबंधित करता है
- सहायक निर्यात: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
