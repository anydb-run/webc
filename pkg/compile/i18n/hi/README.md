# @webc.site/compile

[oxc-parser](https://www.npmjs.com/package/oxc-parser) और [magic-string](https://www.npmjs.com/package/magic-string) पर आधारित फ्रंट-एंड कंपाइल-टाइम टूल लाइब्रेरी।

तीन कोर कंपाइलेशन कार्य पूरे करता है: कंपोनेंट के अंदर `$i18n` कॉल को रीराइट करना, `.nt` अनुवाद एंट्री को वैलिडेट करके कॉम्पैक्ट लैंग्वेज पैकेज में पैक करना, और सोर्स कोड की रिलेटिव व थर्ड-पार्टी पैकेज डिपेंडेंसी को स्कैन करना।

## उपयोग

डेमो [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js) से:

```js
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nTransform } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/deps.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

const SRC =
  "import { $i18n } from '@webc.site/i18n'\n" +
  "import { $txt } from '../dom/_.js'\n" +
  "import helper from './helper.js'\n\n" +
  'export default (el, name) =>\n' +
  '  $i18n((hello) => {\n' +
  '    $txt(el, hello(name) + helper())\n' +
  '  })\n'

// `$i18n` कॉलबैक फ़ंक्शन को प्रोडक्शन-स्टेट ऐरे इंडेक्स एक्सेस में बदलें और सोर्स मैप जनरेट करें
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// सोर्स कोड के रिलेटिव मॉड्यूल पाथ और थर्ड-पार्टी npm पैकेज नाम निकालें
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// वेब ESM भाषा पैकेज को सत्यापित और निर्माण करें
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: नमस्ते, $[name]\n'
  )
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/en/_.nt'),
    'hello: Hello, $[name]\n'
  )

  await checkNt({ dir_li: ['ui'], cwd: work_dir, from_lang: 'zh' })
  const web_res = await compileNt({
    dir_li: ['ui'],
    cwd: work_dir,
    from_lang: 'zh'
  })

  console.log(
    'web assets:',
    web_res.asset_li.map((a) => a.filename)
  )
} finally {
  rmSync(work_dir, { recursive: true, force: true })
}
```

## इंटरफ़ेस

### i18nTransform

`@webc.site/compile` के डिफ़ॉल्ट एंट्री पॉइंट से एक्सपोर्ट, सिग्नेचर `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- `@webc.site/i18n` से आया `$i18n` इम्पोर्ट व कॉल को `i18nReg` (प्रोडक्शन मोड) या `i18nDev` (डेवलपमेंट मोड) से रिप्लेस करता है
- वैलिडेट करता है कि कॉलबैक ऐरो फ़ंक्शन होना चाहिए और सभी पैरामीटर प्योर आइडेंटिफ़ायर हों; स्कोप चेन के अंदर बिना शैडो किए गए पैरामीटर रेफ़रेंस को सुरक्षित रूप से रीराइट करता है (ऑब्जेक्ट शॉर्टहैंड प्रॉपर्टी एक्सपेंशन जैसे `{ hello }` -> `{ hello: _l[0] }` सपोर्ट करता है)
- `{ code, map, changed }` रिटर्न करता है; `$i18n` शामिल न होने पर अपरिवर्तित रूप में `changed: false` रिटर्न करता है

### स्टैंड-अलोन कंपोनेंट पैकेजिंग ट्रांसफ़ॉर्मेशन

`@webc.site/compile` के डिफ़ॉल्ट एंट्री पॉइंट से ही एक्सपोर्ट:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: `$i18n(...)` को स्टैंड-अलोन ESM रनटाइम कॉल `i18nComp(import.meta.url, ...)` में रीराइट करता है
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: पहले चरण के आउटपुट में `cssLoad` और `../` रिलेटिव इम्पोर्ट को पब्लिश रूट डायरेक्टरी स्ट्रक्चर में रीराइट करता है, कंप्रेस्ड CSS व डी-डुप्लिकेटेड `./svg/<hash>.js` रेफ़रेंस इंजेक्ट करता है और `./i18n/<comp>/` को रीडायरेक्ट करता है

### टूल और संस्करण पठन

`@webc.site/compile/fs.js` से इम्पोर्ट:

- `posNorm(path_str)`: पाथ को यूनिफ़ॉर्म्ड POSIX फॉरवर्ड-स्लैश पाथ में बदलता है
- `realDir(path_str)`: सिंबोलिक लिंक रिसॉल्व करके नॉर्मलाइज़्ड रियल डायरेक्टरी पाथ लौटाता है
- `isDir(path_str)`: जाँचता है कि पाथ मौजूद है और डायरेक्टरी है या नहीं
- `sha(input, len = 12, enc = 'base64url')` : अनुकूलित SHA-256 सारांश की गणना
- `csvSplit(li)` : अल्पविराम-विभाजित, अनुकूलित एवं रिक्त-विरहित पैरामीटर सूची का विभाजन
- `pkgVerRead(dir, fallback = '0.1.0')` : लक्षित निर्देशिका में `package.json` संस्करण संख्या पठन

### compileNt

`@webc.site/compile/nt.js` से इम्पोर्ट, निर्दिष्ट डायरेक्टरी में `i18n/<भाषा>/_.nt` एंट्री को स्कैन करके [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) व [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) के माध्यम से लैंग्वेज पैकेज में कंपाइल करता है:

- संचालन मानक `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }` स्वीकृत
- डिफ़ॉल्ट निर्यात ESM ऐरे और ऐरो-फ़ंक्शन मॉड्यूल आउटपुट; आवश्यकतानुसार न्यूनतम HTML इस्केपिंग अंतर्निहित; प्रत्येक `manifest` प्रविष्टि में समानांतर रूप से `lang_li` दर्ज
- विकास-अवस्था या `demo_only` मोड में `<comp_key>/<lang>.js` के अनुसार स्वतंत्र कंपोनेंट/डेमो पैकेज आउटपुट; उत्पादन-अवस्था में भाषा-प्रति मुख्य कंपोनेंट सारांशित एवं SHA-256 के प्रथम 12 स्थानों का base64url फ़ाइल-नाम के रूप में प्रयुक्त, अनुपलब्ध शब्दावली स्वतः स्रोत-भाषा फ़ॉलबैक से पूर्ण कर `diag_li` में दर्ज
- `{ manifest, asset_li, diag_li }` रिटर्न करता है

### checkNt

`@webc.site/compile/nt.js` से इम्पोर्ट, स्टैटिक स्ट्रक्चर व सिंटैक्स प्री-चेक निष्पादित करता है:

- कॉन्फ़िगरेशन `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }` स्वीकार करता है
- फ़ोर्स करता है कि प्रत्येक भाषा डायरेक्टरी में अधिकतम एक `_.nt` फ़ाइल हो, की-नाम आइडेंटिफ़ायर स्पेक्सिफ़िकेशन के अनुकूल हों और मान केवल स्ट्रिंग या स्ट्रिंग ऐरे हों, साथ ही [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) वैरिएबल स्लॉट की वैधता का सत्यापन करता है

### निर्भरता स्कैन और जाँच

`@webc.site/compile/deps.js` से आयात:

- `importScan(code, file_path = 'input.js')` : स्थिर `import` एवं वर्णांक गतिशील `import()` का विश्लेषण; `{ rel_li, pkg_li }` प्रतिलिखित, स्वतः अनुकूलन एवं `node:` व `bun:` बिल्ट-इन प्रोटोकॉल की छाननी
- `bareImportFind(out_dir, skip_name = '')` : निर्माण-उत्पाद `.js` का पुनरावृत्ति स्कैन; प्रथम `[rel, pkg_li]` प्रतिलिखित जिसमें अभी बेर npm पैकेज-आयात विद्यमान (समस्त निरस्तीकरण पर `null` प्रतिलिखित)

### त्रुटि कोड व कॉन्स्टेंट

`@webc.site/compile/const.js` से इम्पोर्ट:

- न्यूमरिक त्रुटि कोड: `ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- मोड कॉन्स्टेंट: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`
