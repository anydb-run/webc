# @webc.site/compile

[oxc-parser](https://www.npmjs.com/package/oxc-parser) व [magic-string](https://www.npmjs.com/package/magic-string) यांवर आधारित फ्रंटएंड संकलन-कालीन टूल लायब्ररी.

तीन मूल संकलन कार्ये पूर्ण करते: घटकांमधील `$i18n` कॉल पुनर्लिहित करणे, `.nt` अनुवाद प्रविष्टींची तपासणी करून संकुचित भाषा-पॅक म्हणून पॅकेज करणे, आणि स्रोत कोडमधील सापेक्ष व तृतीय-पक्ष पॅकेज अवलंबित्वे स्कॅन करणे.

## वापर

प्रदर्शन [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js) मधून घेतले आहे:

```js
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nTransform } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/deps.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

const SRC =
  "import { $i18n } from '@webc.site/i18n'\n" +
  "import { $txt } from '@webc.site/web'\n" +
  "import helper from './helper.js'\n\n" +
  'export default (el, name) =>\n' +
  '  $i18n((hello) => {\n' +
  '    $txt(el, hello(name) + helper())\n' +
  '  })\n'

// `$i18n` कॉलबॅक फंक्शनला उत्पादन-स्थितीतील अॅरे-इंडेक्स एक्सेसमध्ये रूपांतरित करून source map तयार करणे
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// स्रोत कोडमधील सापेक्ष मॉड्यूल पथे व तृतीय-पक्ष npm पॅकेज नावे काढून घेणे
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Web ESM व Lynx JSON भाषा-पॅक स्वतंत्रपणे तपासून बांधणी करणे
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: नमस्कार, $[name]\n'
  )
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/en/_.nt'),
    'hello: Hello, $[name]\n'
  )

  await checkNt({ dir_li: ['ui'], cwd: work_dir, from_lang: 'zh' })
  const web_res = await compileNt({
      dir_li: ['ui'],
      cwd: work_dir,
      from_lang: 'zh',
      target: 'web'
    }),
    lynx_res = await compileNt({
      dir_li: ['ui'],
      cwd: work_dir,
      from_lang: 'zh',
      target: 'lynx'
    })

  console.log(
    'web assets:',
    web_res.asset_li.map((a) => a.filename)
  )
  console.log(
    'lynx assets:',
    lynx_res.asset_li.map((a) => a.filename)
  )
} finally {
  rmSync(work_dir, { recursive: true, force: true })
}
```

## इंटरफेस

### i18nTransform

`@webc.site/compile` च्या डिफॉल्ट एंट्रीपॉइंटमधून एक्सपोर्ट केले जाते; सिग्नेचर `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- `@webc.site/i18n` मधून आयात केलेले `$i18n` इम्पोर्ट व कॉल `i18nReg` (उत्पादन मोड) किंवा `i18nDev` (विकास मोड) ने बदलतो
- कॉलबॅक अॅरो फंक्शन असणे व त्याचे सर्व पॅरामीटर शुद्ध अॅडेन्टिफायर असणे अनिवार्य; स्कोप-शेनमध्ये shade न केलेले पॅरामीटर रेफरन्स सुरक्षितपणे पुनर्लिहित करतो (उदा. `{ hello }` -> `{ hello: _l[0] }` यासारखे ऑब्जेक्ट शॉर्टहँड प्रॉपर्टी एक्सपॅन्शन समर्थित)
- `{ code, map, changed }` परत करते; `$i18n` संदर्भित नसल्यास `changed: false` सह मूळ स्वरूपात परत करते

### स्वतंत्र घटक पॅकेज रूपांतरण

`@webc.site/compile` च्या डिफॉल्ट एंट्रीपॉइंटमधूनच एक्सपोर्ट केले जाते:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: `$i18n(...)` ची पुनर्लिखिती स्वतंत्र ESM रनटाइम कॉल `i18nComp(import.meta.url, ...)` म्हणून
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: पहिल्या टप्प्यातील आउटपुटमधील `cssLoad` व `../` सापेक्ष इम्पोर्ट्स प्रकाशन-रूट संरचनेनुसार पुनर्लिहित करतो; संकुचित CSS व डुप्लिकेट-निवारित `./svg/<hash>.js` रेफरन्स इन्जेक्ट करून `./i18n/<comp>/` ला रीडायरेक्ट करतो

### फाइल-पथ साधने

`@webc.site/compile/fs.js` मधून आयात करा:

- `posNorm(path_str)`: पथ एकसमान POSIX पॉझिटिव्ह-स्लॅश स्वरूपात रूपांतरित करते
- `realDir(path_str)`: सिम्बॉलिक लिंक्सचे नॉर्मलाइजेशन व रिझॉल्व्हिंग केल्यानंतरचे वास्तविक डायरेक्टरी पथ देते
- `isDir(path_str)`: पथ अस्तित्वात आहे का व तो डायरेक्टरी आहे का ते तपासते

### compileNt

`@webc.site/compile/nt.js` मधून आयात करा; निर्दिष्ट डायरेक्टरीमधील `i18n/<भाषा>/_.nt` प्रविष्टी स्कॅन करून [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) व [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) वापरून भाषा-पॅकमध्ये संकलन करते:

- कॉन्फिगरेशन `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }` स्वीकारते
- `target: 'web'` (डिफॉल्ट एक्सपोर्ट ESM अॅरे व अॅरो-फंक्शन मॉड्यूल आउटपुट; आवश्यकतेनुसार अत्यल्प HTML एस्केपिंग आंतरभूत) व `target: 'lynx'` (संकुचित JSON फ्रॅगमेंट अॅरे आउटपुट) समर्थित
- विकास-स्थितीत `<comp_key>/<lang>.js` प्रमाणे प्रत्येक घटकाचे स्वतंत्र पॅकेज आउटपुट करते; उत्पादन-स्थितीत सर्व घटकांचे भाषानिहाय सारणीबद्ध करून SHA-256 चे पहिले 12 char base64url म्हणून फाइलनाव वापरतो; अनुपस्थित प्रविष्टींसाठी स्वयंचलितपणे मूळ भाषेचा फॉलबॅक वापरून भरतो व `diag_li` मध्ये नोंदवतो
- `{ manifest, asset_li, diag_li }` परत करते

### checkNt

`@webc.site/compile/nt.js` मधून आयात करा; स्थिर संरचना व सिंटॅक्स पूर्वतपासणी चालवते:

- कॉन्फिगरेशन `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }` स्वीकारते
- प्रत्येक भाषा-डायरेक्टरीमध्ये जास्तीत जास्त एक `_.nt` फाइल असणे, की-नावे अॅडेन्टिफायर नियमांनुसार असणे व मूल्ये केवळ स्ट्रिंग किंवा स्ट्रिंग अॅरे असणे अनिवार्य; तसेच [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) व्हेरिएबल स्लॉट्सची वैधता तपासते

### importScan

`@webc.site/compile/deps.js` मधून आयात करा; `importScan(code, file_path = 'input.js')` स्थिर `import` व लिटरल डायनॅमिक `import()` विश्लेषण करते:

- `{ rel_li, pkg_li }` परत करते; स्वयंचलित डुप्लिकेट-निवारण करून `node:` व `bun:` बिल्ट-इन प्रोटोकॉल फिल्टर करते; `webc add` द्वारे घटक-अवलंबित्वे पुनरावृत्तीने विश्लेषण व पॅकेज-नाव संग्रहणासाठी वापरले जाते

### त्रुटी-कोड व स्थिरांक

`@webc.site/compile/const.js` मधून आयात करा:

- संख्यात्मक त्रुटी-कोड: `ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- मोड व टार्गेट स्थिरांक: `MODE_DEV`、`MODE_PROD`、`TARGET_WEB`、`TARGET_LYNX`、`IDENT_RE`
