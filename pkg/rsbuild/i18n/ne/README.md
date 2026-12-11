# @webc.site/rsbuild

webc का लागि [Rsbuild](https://rsbuild.dev/) कम्पाइलेसन प्लगइन, स्टाइल चेकर र साझा बुटस्ट्र्याप जनरेटर।

Stylus कम्पाइलेसन माउन्ट गर्ने र कम्पोनेन्टहरूबीचको स्टाइल संकट जाँच गर्ने, कम्पोनेन्ट/डेमो सीमाअनुसार `$i18n` म्याक्रो पुनर्लेखन गर्ने, डेभलपमेन्ट अवस्थामा आवश्यकताअनुसार भाषा प्याकेज र SSE हट रिफ्रेस इन्टरफेस उपलब्ध गराउने, साथै रनटाइम पाथ म्यापिङ र बुटस्ट्राप कोड जनरेट गर्ने।

## प्रयोग

प्रदर्शन [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) बाट:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// WebC Stylus र `$i18n` कम्पाइलेसन प्लगइनसहितको कन्फिगरेसन जनरेट गर्ने
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// कम्पोनेन्ट स्टाइल नियमहरू प्रमाणित गर्दछ (_.styl मा क्रस-कम्पोनेन्ट @import निषेध)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## इन्टरफेस

### rsbuildConf

`rsbuildConf(opts)` ले पूर्ण Rsbuild कन्फिगरेसन आब्जेक्ट जनाउँछ:

- सामान्य विकल्पहरू: `cwd`, `entry`, `out_dir` (डिफल्ट `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- आउटपुट र पेज विकल्पहरू: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`, इभेन्ट-स्ट्रिम पाथ `I18N_WATCH_PATH` (`'/_i18n_watch'`) र सहायक फलनहरू `compDirFind`, `devLangLoad` डिफल्ट इन्ट्रीबाट एक्सपोर्ट गरिन्छन्:

- `.styl` रूपान्तरण गर्नुअघि `stylCheck` चलाउँछ
- `$i18n` समावेश भएका `.js` मोड्युलहरू रूपान्तरण गर्दा, माथितिर सबैभन्दा नजिकको `i18n/<from_lang>/_.nt` खोजिन्छ (र डेमो फाइलहरूले कम्पोनेन्टका मूल शब्दहरू अनधिकृत रूपमा प्रयोग नगर्न `demo/` डाइरेक्टरीको सीमामा स्वतः काटिन्छ)
- प्रोडक्सन मोडमा मुख्य प्याकेजका शब्दहरू `manifest` मार्फत `i18nReg` मा कम्पाइल हुन्छन्, जबकि डेमो प्याकेजका शब्दहरू `demo_manifest` मार्फत `i18nComp` मा कम्पाइल हुन्छन्; डेभलपमेन्ट सर्भरमा `/_i18n/<comp_key>/<lang>.js` आवश्यकताअनुसार कम्पाइलेसन इन्टरफेस र `.nt` फाइल निगरानीका लागि SSE पुस आन्तरिक रूपमा समावेश छ

### boot र runtimeMapBuild

`@webc.site/rsbuild/boot.js` बाट आयात गरिन्छ:

- `runtimeMapBuild()`：`@webc.site/i18n` र अन्तर्निहित CSS इन्जेक्टरको वास्तविक पथ विश्लेषण गर्छ, तथा Rsbuild को `alias` र `dl` बिल्डका लागि प्रयोग हुने `dl_map` सिंक्रोनस रूपमा फिर्ता गर्छ
- `i18nBootCode(opts)`: साझा `langConf` र `/_i18n_watch` डेभलपमेन्ट निगरानीको बुटस्ट्राप कोड जनरेट गर्छ

### stylCheck र stylCompile

`@webc.site/rsbuild/stylCheck.js` बाट आयात:

- `stylCheck(code, file_path)`: `/_.styl` समाप्त हुने सबै फाइलमा `@import` नियम देखिएकै जाँच गर्दछ, क्रस-कम्पोनेन्ट सन्दर्भ भेटिएमा संरचित त्रुटि फ्याक्छ र `_.js` मा import गर्न सल्लाह दिन्छ
- `stylCompile(code, file_path, compress = false)`: पहिले `stylCheck` चलाउँछ, त्यसपछि [Stylus](https://stylus-lang.com/) प्रयोग गरी शुद्ध CSS स्ट्रिङ मा संकलन गर्दछ
