# @webc.site/rsbuild

Web र [Lynx](https://lynxjs.org/) दुवै प्लेटफर्मको निर्माणका लागि एकतृत [Rsbuild](https://rsbuild.dev/) प्लगइन संकलन र डेभ सेर्भर मिडियुअर।

Stylus संकलन र क्रस-कम्पोनेन्ट स्टाइल प्रतिबन्ध जाँच, रियलटाइम `$i18n` माक्रो लेखन, डेभ मोडमा भाषा-पैकेट अनुरोध इन्टरफेस र फाइल-परिवर्तन हट रिफ्रश, तथा कम्पोनेन्ट शोकेस साइट स्रोत इन्डेक्स इन्टरफेस प्रदान गर्दछ।

## प्रयोग

प्रदर्शन [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) बाट:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// शोकेस साइट डेभ मिडियुअरसहितको Web Rsbuild कन्फिग जनरेट गर्दछ
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // SSE रिलोड च्यानलसहितको Lynx Rsbuild कन्फिग जनरेट गर्दछ
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// कम्पोनेन्ट स्टाइल नियमहरू प्रमाणित गर्दछ (_.styl मा क्रस-कम्पोनेन्ट @import निषेध)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## इन्टरफेस

### rsbuildConf

`await rsbuildConf(opts)` ले पूरक Rsbuild कन्फिग आब्जেক्ट उम्झान्छ:

- साझा विकल्पहरू: `cwd`, `target` (`'web'` वा `'lynx'`), `entry`, `out_dir` (पूर्वधारण `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Web विशेष विकल्पहरू: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- `target: 'lynx'` छान्दा [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) लोड हुन्छ, `@webc.site/web`, `clip.js` र `scroll.js` लाई स्वतः [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) का सम्बन्धित कार्यान्वयनमा पुनर्निर्देशित गर्दछ र `all-in-one` स्प्लिटिङ stratregy सेट गर्दछ

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` र स्थायी इभेन्ट-स्ट्रिम पाथ `I18N_WATCH_PATH` (`'/_i18n_watch'`) डिफол्ट इनपुटबाट निर्यात हुन्छ:

- `.styl` रूपान्तरण गर्नुअघि `stylCheck` चलाउँछ
- `$i18n` भएका `.js` मोड्यूल रूपान्तरण गर्दा, माथिबाट कम्पोनेन्ट `i18n/<from_lang>/_.nt` खोजेर `i18nTransform` कल गर्दछ
- डेभ सेर्भरभित्र `/_i18n/<comp_key>/<lang>.js` अन-डिमान्ड कम्पाइल इन्टरफेस र `.nt` फाइल निरीक्षण SSE पुश बनिर्चित छ

### stylCheck र stylCompile

`@webc.site/rsbuild/stylCheck.js` बाट आयात:

- `stylCheck(code, file_path)`: `/_.styl` समाप्त हुने सबै फाइलमा `@import` नियम देखिएकै जाँच गर्दछ, क्रस-कम्पोनेन्ट सन्दर्भ भेटिएमा संरचित त्रुटि फ्याक्छ र `_.js` मा import गर्न सल्लाह दिन्छ
- `stylCompile(code, file_path, compress = false)`: पहिले `stylCheck` चलाउँछ, त्यसपछि [Stylus](https://stylus-lang.com/) प्रयोग गरी शुद्ध CSS स्ट्रिङ मा संकलन गर्दछ

### pluginLynxReload र lanIpFind

`@webc.site/rsbuild/lynxReload.js` बाट आयात:

- `pluginLynxReload()`: `RELOAD_PATH` (`'/_webc_reload'`) SSE एन्डपॉइन्ट दर्ता गर्दछ, प्रत्येक Lynx इन्क्रिमेन्टल त्रुटिरहित कम्पाइल पछि होस्ट क्लाइन्टमा `data: reload` पुश गर्दछ
- `lanIpFind()`: यो मेसिनको पहिलो नॉन-लुपब्याक IPv4 LAN इप्याड्रेस फिर्ता गर्दछ, मोबाइल डिभाइसले QR स्क्यान वा डिबग एड्रेस टाइप गर्नका लागि

### शोकेस साइट उपकरण र प्लगइन

`@webc.site/rsbuild/site.js` बाट आयात:

- `pluginSite({ cwd, ui_dir, from_lang })`: शोकेस साइट डेभ मोडमा `/ls/<lang>.json` र `/doc/<Comp>/<lang>.md` रोक्दै कम्पोनेन्ट सूची र दस्तावेजहरू गतिशील रूपमा फिर्ता गर्दछ
- सहायक निर्यातहरू: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
