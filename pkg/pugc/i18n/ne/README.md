# Pug को समरूप कम्पाइलिङ र क्रमिक DOM अपडेट

Pug टेम्प्लेटलाई सर्भर-साइड HTML रेन्डरिङ फङ्सन र ब्राउजर-साइड सूक्ष्म-स्तरीय DOM अपडेट मोड्युलमा कम्पाइल गरिन्छ। ब्राउजर उत्पादनमा Pug पार्सर समावेश हुँदैन, केवल हल्का रनटाइममा निर्भर हुन्छ।

## प्रयोग

प्रदर्शन [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js) बाट लिइएको हो:

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// एउटै Pug टेम्प्लेटबाट सर्भर-साइड HTML र ब्राउजर क्रमिक अपडेट मोड्युल दुवै उत्पन्न गरिन्छ
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['कम्पोनेन्ट', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## इन्टरफेस

### ssrCompile

`@webc.site/pugc/ssr.js` बाट `ssrCompile` र `ssrCompileFile` आयात गर्नुहोस्।

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` ले Pug सोर्स कोड कम्पाइल गरेर `(...args) => html` रेन्डरिङ फङ्सन फिर्ता गर्छ। `filename` लाई सापेक्ष `include` विश्लेषण गर्न प्रयोग गरिन्छ, `basedir` समावेश पथको आधार डाइरेक्टरी हो, र `param_li` ले रेन्डरिङ फङ्सनका प्यारामिटर नाम निर्दिष्ट गर्छ।
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` ले टेम्प्लेट फाइल सिधै पढेर कम्पाइल गर्छ; `basedir` खाली भएमा टेम्प्लेट रहेको डाइरेक्टरी प्रयोग गरिन्छ।
- डिफल्ट प्यारामिटर `['p', 's', 'c', 'h']` हो। टेम्प्लेटमा `- const [...] = p` प्रयोग गरेर पृष्ठको डेटा निकाल्न सकिन्छ। गतिशील टेक्स्ट र एट्रिब्युट स्वतः एस्केप हुन्छन्, र `!=` ले मूल HTML आउटपुट गर्छ। ट्याग, एट्रिब्युट, सर्त, `each` र `include` समर्थित छन्।
- उत्पन्न फङ्सनले केवल रनटाइम सहायक फङ्सनमा निर्भर हुन्छ, Pug मोड्युल लोड गर्दैन। टेम्प्लेट विश्लेषण असफल भएमा `ERR_PUGC_PARSE` र हाल समर्थित नभएको नोड प्रकार भेटिएमा `ERR_PUGC_UNSUPPORTED` पन्छाइन्छ।

### domCompile

डिफल्ट इन्ट्री पोइन्ट `@webc.site/pugc` बाट `domCompile` र `domCompileFile` आयात गर्नुहोस्।

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` ले स्वतन्त्र ESM मोड्युल स्ट्रिङमा कम्पाइल गर्छ। `filename` र `basedir` लाई `include` विश्लेषण गर्न प्रयोग गरिन्छ, `rt_spec` ले रनटाइम मोड्युल विनिर्देश निर्दिष्ट गर्छ, र `param_sig` ले मोड्युलको डिफल्ट एक्सपोर्टेड फङ्सनको प्यारामिटर सिग्नेचर निर्दिष्ट गर्छ।
- मोड्युलले डिफल्ट रूपमा `(p, s, c, h) => [frag, node_li, patch, unmount]` एक्सपोर्ट गर्छ। `frag` पृष्ठमा सिधै समावेश गर्न सकिने डकुमेन्ट फ्र्याग्मेन्ट हो, `node_li` स्थिर स्केलेटन नोड हो, `patch(...args)` ले टेक्स्ट, एट्रिब्युट, सर्त र सूचीहरू स्थानमै अपडेट गर्छ, र `unmount()` ले उपनोडहरू सफा गर्छ।
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` ले टेम्प्लेट फाइल पढेर कम्पाइल गर्छ; `basedir` खाली भएमा टेम्प्लेट रहेको डाइरेक्टरी प्रयोग गरिन्छ।
- सूची कम्पाइल भएपछि नोडहरू कुञ्जीका आधारमा पुनःप्रयोग गरिन्छन्; भर्चुअल DOM हुँदैन र रनटाइममा सहायक फङ्सनहरू मात्र आयात गरिन्छन्।

### pugAstParse र pugFileParse

`@webc.site/pugc/parse.js` बाट `pugAstParse` र `pugFileParse` आयात गर्नुहोस्।

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` ले सोर्स स्ट्रिङ पार्स गरेर `pug-load` मार्फत `include` विस्तार गर्छ र समतलीकृत Pug AST फिर्ता गर्छ। विश्लेषण असफल भएमा `[ERR_PUGC_PARSE, filename, message]` पन्छाइन्छ।
- `pugFileParse(file_path, basedir = '')` ले टेम्प्लेट फाइल पढेर पार्स गर्छ; `basedir` खाली भएमा `pug-load` ले टेम्प्लेट रहेको डाइरेक्टरी प्रयोग गर्छ।

### एट्रिब्युट र सर्त सहायक

`@webc.site/pugc/attr.js` बाट निम्नलाई आयात गर्नुहोस्:

- `htmlEsc(val)`: HTML टेक्स्ट र एट्रिब्युट मानलाई एस्केप गर्छ।
- `attrHtml(name, val)`: एउटा HTML एट्रिब्युट खण्ड उत्पन्न गर्छ। `null`, `undefined` र `false` ले खाली स्ट्रिङ फिर्ता गर्छन्, `true` ले केवल एट्रिब्युट नाम आउटपुट गर्छ, र अन्य मानहरू एस्केप गरेर दोहोरा उद्धरणभित्र लेखिन्छन्।
- `attrParts(attr_li = [], strip_key = false)`: `{ name, val }` एट्रिब्युट सूचीलाई स्थिर खण्ड र गतिशील अभिव्यक्तिमा विभाजन गरेर `[parts, dynamic_class_li]` फिर्ता गर्छ, जसले एट्रिब्युटको क्रम कायम राख्छ। `strip_key` ले `key` एट्रिब्युटलाई बाईपास गर्छ।

`@webc.site/pugc/analyze.js` बाट `condChain(node)` आयात गर्नुहोस्: यसले नेस्ट गरिएका Pug सर्त नोडहरूलाई `[[test, block], ...]` मा विस्तार गर्छ, र अन्तिम `else` शाखाका लागि परीक्षण अभिव्यक्तिका रूपमा खाली स्ट्रिङ प्रयोग गरिन्छ।

### रनटाइम र स्थिराङ्क

- `@webc.site/pugc/rt.js` ले कम्पाइल उत्पादनले प्रयोग गर्ने `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` र `$rmBlock` उपलब्ध गराउँछ।
- `$tpl(html)` ले फ्र्याग्मेन्ट क्लोन फङ्सन फिर्ता गर्छ, जसलाई कल गर्दा `[frag, node_li]` फिर्ता हुन्छ। `$f(node)` र `$n(node)` ले क्रमशः पहिलो उपनोड र अर्को भ्रातृ नोड पढ्छन्। `$t(node, val)` ले टेक्स्ट अपडेट गर्छ, `$a(el, key, val)` ले एट्रिब्युट अपडेट गर्छ, `$cls(...parts)` ले क्लास नामहरू मिलाउँछ, `$c(el, val)` ले `className` सेट गर्छ, र `$h(el, html)` ले विश्वसनीय HTML सेट गर्छ।
- `$if(anchor, branch_li)` ले `[update, unmount]` फिर्ता गर्छ, `update(index, arg_li)` ले मूल स्थानमै सर्तात्मक शाखा स्विच गरेर पुनःप्रयोग गर्छ, र `branch_li` को प्रत्येक आइटम रेन्डरिङ इन्स्ट्यान्स फिर्ता गर्ने फलन हो। `$each(anchor, itemMake, keyFn)` ले `[update, unmount]` फिर्ता गर्छ, `update(list, outer_li)` ले कुञ्जीका आधारमा सूचीका आइटम पुनःप्रयोग गर्छ, र `keyFn(item, index)` लाई बाहिर राख्दा इन्डेक्स प्रयोग गरिन्छ। `$rmBlock(node_li, un_li)` ले सफाइ फलनहरू क्रमशः कार्यान्वयन गरेर नोड सूची हटाउँछ।
- `@webc.site/pugc/const.js` ले `ERR_PUGC_UNSUPPORTED`（50）、`ERR_PUGC_PARSE`（51）、`DEFAULT_RT_SPEC` र `VOID_TAG_SET` निर्यात गर्छ।
- कम्पाइल निर्देश कोड `OP_TEXT`（1）、`OP_ATTR`（2）、`OP_CLS`（3）、`OP_RAW`（4）、`OP_IF`（5）र `OP_EACH`（6）लाई `analyze.js` र `dom.js` बीच मध्यवर्ती निरूपण पठाउन प्रयोग गरिन्छ।
