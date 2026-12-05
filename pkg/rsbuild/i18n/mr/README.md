# @webc.site/rsbuild

Web आणि [Lynx](https://lynxjs.org/) या दोन्ही टार्गेटसाठी [Rsbuild](https://rsbuild.dev/) प्लगइन संच व डेव्हलपमेंट सर्व्हर मिडलवेअर एकत्रित करते.

याची जबाबदारी: Stylus संकलन व कंपोनेंट-व्यापी स्टाइल-संभावना तपासणी लावणे, रिअल-टाइम `$i18n` मॅक्रो रीवाइट करणे, डेव्हलपमेंट काळातील भाषा-पॅकेज रिक्वेस्ट इंटरफेस व फाइल-बदल हॉट-रिफ्रेश प्रदान करणे, तसेच कंपोनेंट डिस्प्ले-साइट रिसोर्स इंडेक्स इंटरफेस.

## वापर

डेमो [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) मधून:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// डिस्प्ले-साइट डेव्हलपमेंट मिडलवेअरसह Web Rsbuild कॉन्फिग तयार करा
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // SSE रीलोड चॅनेलसह Lynx Rsbuild कॉन्फिग तयार करा
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// कंपोनेंट स्टाइल नियम पडताळणी (_.styl मध्ये कंपोनेंट-व्यतिरिक्त @import मनाई)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## इंटरफेस

### rsbuildConf

`await rsbuildConf(opts)` पूर्ण Rsbuild कॉन्फिग ऑब्जेक्ट तयार करते:

- सामायिक पर्याय: `cwd`, `target` (`'web'` किंवा `'lynx'`), `entry`, `out_dir` (डीफॉल्ट `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Web-विशिष्ट पर्याय: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- `target: 'lynx'` निवडल्यास [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) लोड होते; `@webc.site/web`, `clip.js` व `scroll.js` स्वयंचलितपणे [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) च्या संबंधित इम्प्लिमेंटेशनकडे रीडायरेक्ट होतात व `all-in-one` बंडल-विभाजन धोरण कॉन्फिगर होते

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` व स्थायी इव्हेंट-स्ट्रीम पाथ `I18N_WATCH_PATH` (`'/_i18n_watch'`) डीफॉल्ट एंट्रीमधून एक्सपोर्ट होतात:

- `.styl` ट्रान्सफॉर्म करण्यापूर्वी `stylCheck` चालवते
- `$i18n` असलेल्या `.js` मॉड्यूल ट्रान्सफॉर्म करताना वरच्या कंपोनेंटचा `i18n/<from_lang>/_.nt` शोधून `i18nTransform` कॉल करते
- डेव्हलपमेंट सर्व्हरमध्ये `/_i18n/<comp_key>/<lang>.js` ऑन-डिमांड कम्पायलेशन इंटरफेस व `.nt` फाइल वॉचिंग SSE पुश इनबिल्ट आहे

### stylCheck व stylCompile

`@webc.site/rsbuild/stylCheck.js` मधून आयात करा:

- `stylCheck(code, file_path)`: `/_.styl` ने समाप्त होणाऱ्या सर्व फाइलमध्ये `@import` नियम आढळतो का ते तपासतो; कंपोनेंट-व्यतिरिक्त रेफरन्स आढळल्यास स्ट्रक्चर्ड एरर टासून `_.js` मध्ये इम्पोर्ट करण्याचा सुचवतो
- `stylCompile(code, file_path, compress = false)`: प्रथम `stylCheck` चालवते, नंतर [Stylus](https://stylus-lang.com/) ने शुद्ध CSS स्ट्रिंगमध्ये कम्पाइल करते

### pluginLynxReload व lanIpFind

`@webc.site/rsbuild/lynxReload.js` मधून आयात करा:

- `pluginLynxReload()`: `RELOAD_PATH` (`'/_webc_reload'`) SSE एंडपॉइंट नोंदवते; प्रत्येक Lynx इन्क्रिमेंटल त्रुटीरहित कम्पायलेशननंतर होस्ट क्लायंटकडे `data: reload` पुश करते
- `lanIpFind()`: स्थानिक यंत्रावरील पहिला नॉन-लूपबॅक IPv4 LAN पत्ता परतवतो; मोबाइल डिव्हाइसवर कोड स्कॅन किंवा डिबगिंग पत्ता टापायला वापरता

### डिस्प्ले-साइट टुल्स व प्लगइन्स

`@webc.site/rsbuild/site.js` मधून आयात करा:

- `pluginSite({ cwd, ui_dir, from_lang })`: डिस्प्ले-साइट डेव्हलपमेंट मोडमध्ये `/ls/<lang>.json` व `/doc/<Comp>/<lang>.md` इंटरसेप्ट करून कंपोनेंट लिस्ट व डॉक्युमेंटेशन डायनॅमिकली परतवतो
- सहाय्यक एक्सपोर्ट: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
