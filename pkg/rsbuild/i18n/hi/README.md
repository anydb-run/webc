# @webc.site/rsbuild

webc के लिए [Rsbuild](https://rsbuild.dev/) कंपाइलेशन प्लगइन, स्टाइल चेकर और कॉमन बूटस्ट्रैप जनरेटर।

स्टाइलस (Stylus) कंपाइलेशन और क्रॉस-कंपोनेंट स्टाइल कंस्ट्रेंट चेकिंग को माउंट करने, कंपोनेंट/डेमो सीमा के अनुसार `$i18n` मैक्रो को रीराइट करने, डेवलपमेंट के दौरान ऑन-डिमांड लैंग्वेज पैकेज और SSE हॉट रिफ्रेश इंटरफ़ेस प्रदान करने, और रनटाइम पाथ मैपिंग व बूटस्ट्रैप कोड जनरेट करने की जिम्मेदारी निभाता है।

## उपयोग

डेमो [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) से:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// WebC Stylus और $i18n कंपाइलेशन प्लगइन्स के साथ कॉन्फ़िगरेशन जनरेट करें
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// कंपोनेंट स्टाइल नियम सत्यापित करें (_.styl में क्रॉस-कंपोनेंट @import प्रतिबंधित है)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## इंटरफ़ेस

### rsbuildConf

`rsbuildConf(opts)` एक पूर्ण Rsbuild कॉन्फ़िगरेशन ऑब्जेक्ट बनाता है:

- सामान्य विकल्प: `cwd`, `entry`, `out_dir` (डिफ़ॉल्ट `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- आउटपुट और पेज विकल्प: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`, इवेंट-स्ट्रीम पाथ `I18N_WATCH_PATH` (`'/_i18n_watch'`), और सहायक फ़ंक्शन `compDirFind`, `devLangLoad` डिफ़ॉल्ट एंट्री से एक्सपोर्ट किए जाते हैं:

- `.styl` रूपांतरण से पहले `stylCheck` चलाया जाता है
- `$i18n` वाले `.js` मॉड्यूल को कन्वर्ट करते समय, ऊपर की ओर सबसे निकट का `i18n/<from_lang>/_.nt` खोजा जाता है (`demo/` डायरेक्टरी सीमा पर स्वचालित रूप से काट दिया जाता है, ताकि डेमो फ़ाइलें कंपोनेंट की मूल शब्दावली का ग़लत इस्तेमाल न कर सकें)
- प्रोडक्शन मोड में मुख्य बंडल की शब्दावली `manifest` के ज़रिए `i18nReg` में कंपाइल होती है, और डेमो बंडल की शब्दावली `demo_manifest` के ज़रिए `i18nComp` में कंपाइल होती है; डेवलपमेंट सर्वर में `/_i18n/<comp_key>/<lang>.js` ऑन-डिमांड कंपाइलेशन इंटरफ़ेस और `.nt` फ़ाइल लिसनिंग के लिए SSE पुश अंतर्निहित है

### बूट और runtimeMapBuild

`@webc.site/rsbuild/boot.js` से इम्पोर्ट करें:

- `runtimeMapBuild()`：`@webc.site/i18n` और अंतर्निहित CSS इंजेक्टर के वास्तविक पथ को पार्स करें, और सिंक्रोनस रूप से Rsbuild `alias` तथा `dl` बिल्ड के लिए `dl_map` लौटाएँ
- `i18nBootCode(opts)`: साझा `langConf` और `/_i18n_watch` डेवलपमेंट लिसनिंग बूटस्ट्रैप कोड जनरेट करता है

### stylCheck और stylCompile

`@webc.site/rsbuild/stylCheck.js` से आयात करें:

- `stylCheck(code, file_path)`: सभी फ़ाइलों की जाँच करता है जो `/_.styl` पर समाप्त होती हैं, कि क्या उनमें `@import` नियम उपस्थित है; क्रॉस-कंपोनेंट संदर्भ पाए जाने पर स्ट्रक्चर्ड एरर फेंका जाता है और संकेत दिया जाता है कि `_.js` में इम्पोर्ट करें
- `stylCompile(code, file_path, compress = false)`: पहले `stylCheck` चलाया जाता है, फिर [Stylus](https://stylus-lang.com/) का उपयोग करके शुद्ध CSS स्ट्रिंग में कम्पाइल किया जाता है
