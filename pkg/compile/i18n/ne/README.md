# @webc.site/compile

[oxc-parser](https://www.npmjs.com/package/oxc-parser) र [magic-string](https://www.npmjs.com/package/magic-string) मा आधारित फ्रन्टएन्ड कम्पाइल-टाइम टूल लाइब्रेरी।

तीनवटा मुख्य कम्पाइल कार्यहरू पूरा गर्छ: कम्पोनेन्टभित्रका `$i18n` कलहरू पुनर्लेखन गर्ने, `.nt` अनुवाद टर्महरूलाई सत्यापन गरी कसिलो भाषा प्याकेजमा प्याक गर्ने, र सोर्स कोडका सापेक्ष तथा तेस्रो-पक्ष प्याकेज निर्भरताहरू स्क्यान गर्ने।

## प्रयोग

डेमो [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js) बाट लिइएको हो:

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

// `$i18n` कलब्याकलाई प्रोडक्सन अवस्थाको ऐरे इन्डेक्स एक्सेसमा रूपान्तरण गरी सोर्स म्याप जनरेट गर्ने
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// सोर्स कोडका सापेक्ष मोड्यूल पाथहरू र तेस्रो-पक्ष npm प्याकेज नामहरू निकाल्ने
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// वेब ESM भाषा प्याकेजको सत्यापन र निर्माण गर्नुहोस्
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

## इन्टरफेस

### i18nTransform

`@webc.site/compile` को डिफल्ट इन्ट्रीबाट एक्सपोर्ट गरिएको, सिग्नेचर `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- `@webc.site/i18n` बाट आयात गरिएका `$i18n` इनपोर्ट र कलहरूलाई `i18nReg` (प्रोडक्सन मोड) वा `i18nDev` (डेभलपमेन्ट मोड) ले प्रतिस्थापन गर्छ
- कलब्याक अनिवार्य रूपमा आरो फङ्सन हुनुपर्छ र यसका प्यारामिटरहरू सबै शुद्ध आइडेन्टिफायर हुनुपर्छ भनी सत्यापन गर्छ; स्कोप चेनभितर शेड नभएका प्यारामिटर रेफरेन्सहरूलाई सुरक्षित रूपमा पुनर्लेखन गर्छ (`{ hello }` -> `{ hello: _l[0] }` जस्ता अब्जेक्ट शर्टह्यान्ड प्रोपर्टी एक्सप्यान्सन समर्थन गर्छ)
- `{ code, map, changed }` फर्काउँछ; `$i18n` समावेश नभएको अवस्थामा `changed: false` सहित मूल रूपमै फर्काउँछ

### स्वतन्त्र कम्पोनेन्ट प्याकेज रूपान्तरण

`@webc.site/compile` को डिफल्ट इन्ट्रीबाटै एक्सपोर्ट गरिएको:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: `$i18n(...)` लाई स्वतन्त्र ESM रनटाइम कल `i18nComp(import.meta.url, ...)` मा पुनर्लेखन गर्छ
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: पहिलो चरणको उत्पादनमा रहेका `cssLoad` र `../` सापेक्ष इनपोर्टहरूलाई पब्लिश रुट डाइरेक्टरी संरचनामा पुनर्लेखन गर्छ, कम्प्रेस्ड CSS र डुप्लिकेट हटाइएका `./svg/<hash>.js` रेफरेन्सहरू इन्जेक्ट गर्छ तथा `./i18n/<comp>/` लाई रिडाइरेक्ट गर्छ

### उपकरण र संस्करण पढ्ने

`@webc.site/compile/fs.js` बाट आयात गरिएका:

- `posNorm(path_str)`: सबैलाई POSIX प्लस स्ल्यास भएको पाथमा एकरूप रूपमा रूपान्तरण गर्छ
- `realDir(path_str)`: नोर्मलाइज गरी विश्लेषण गरिएका सिम्बोलिक लिङ्कपछिको वास्तविक डाइरेक्टरी पाथ फर्काउँछ
- `isDir(path_str)`: पाथ मौज्दात छ कि छैन र डाइरेक्टरी हो कि होइन भनी जाँच गर्छ
- `sha(input, len = 12, enc = 'base64url')`：काटिएको SHA-256 सारांश गणना गर्ने
- `csvSplit(li)`：अल्पविरामद्वारा छुट्टिएका, डुप्लिकेट र खाली मान हटाइएको प्यारामिटर सूची विभाजन गर्ने
- `pkgVerRead(dir, fallback = '0.1.0')`：लक्ष्य निर्देशिकाको `package.json` बाट संस्करण नम्बर पढ्ने

### compileNt

`@webc.site/compile/nt.js` बाट आयात गरिएको, निर्दिष्ट डाइरेक्टरीअन्तर्गतका `i18n/<भाषा>/_.nt` टर्महरू स्क्यान गरी [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) र [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) मार्फत भाषा प्याकेजमा कम्पाइल गर्छ:

- `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }` कन्फिगरेसन स्वीकार्ने
- डिफल्ट निर्यात ESM सरणी र एरो फलन मोड्युल; आवश्यकताअनुसार न्यूनतम HTML एस्केपिङ अन्तर्निहित; प्रत्येक `manifest` प्रविष्टिमा `lang_li` पनि दर्ज गर्ने
- विकास अवस्था वा `demo_only` मोडमा `<comp_key>/<lang>.js` अनुसार छुट्टाछुट्टै कम्पोनेन्ट/डेमो प्याकेज निर्यात गर्ने; उत्पादन अवस्थामा भाषाअनुसार मुख्य कम्पोनेन्ट सङ्कलन गरी SHA-256 का पहिलो 12 अक्षरको base64url लाई फाइल नामका रूपमा प्रयोग गर्ने; अनुपस्थित प्रविष्टि स्वतः स्रोत भाषाको फ्यालबेकले भर्न र `diag_li` मा दर्ज हुने
- `{ manifest, asset_li, diag_li }` फर्काउँछ

### checkNt

`@webc.site/compile/nt.js` बाट आयात गरिएको, स्थिर संरचना र सिन्ट्याक्सको पूर्व-जाँच गर्छ:

- कन्फिगरेसन `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }` स्वीकार गर्छ
- प्रत्येक भाषा डाइरेक्टरीमा बढीमा एउटा मात्र `_.nt` फाइल हुनुपर्ने, कुञ्जी नामहरू आइडेन्टिफायर मानकअनुसार हुनुपर्ने र मानहरू स्ट्रिङ वा स्ट्रिङ ऐरेमा मात्र सीमित हुनुपर्ने अनिवार्य गर्छ, साथै [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) भेरिएबल स्लटहरूको वैधता सत्यापन गर्छ

### निर्भरता स्क्यान र जाँच

`@webc.site/compile/deps.js` बाट आयात गर्ने:

- `importScan(code, file_path = 'input.js')`：स्थिर `import` र लिटरल डायनामिक `import()` विश्लेषण गरी `{ rel_li, pkg_li }` फिर्ता गर्ने; स्वतः डुप्लिकेट हटाउने र `node:` तथा `bun:` बिल्ट-इन प्रोटोकल फिल्टर गर्ने
- `bareImportFind(out_dir, skip_name = '')`：बिल्ड आउटपुटका `.js` फाइलहरू पुनरावर्ती रूपमा स्क्यान गरी नग्न npm प्याकेज आयात अझै रहेको पहिलो `[rel, pkg_li]` फिर्ता गर्ने (सबै हटेपछि `null` फिर्ता गर्ने)

### त्रुटि कोड र स्थिराङ्कहरू

`@webc.site/compile/const.js` बाट आयात गरिएका:

- सङ्ख्यात्मक त्रुटि कोडहरू: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- मोड स्थिराङ्क: `MODE_DEV`、`MODE_PROD`、`IDENT_RE`
