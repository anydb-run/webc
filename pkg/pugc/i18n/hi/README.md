# Pug समरूप संकलन और वृद्धिशील DOM अद्यतन

Pug टेम्पलेट को सर्वर-साइड HTML रेंडरिंग फ़ंक्शन और ब्राउज़र-साइड सूक्ष्म-स्तरीय DOM अद्यतन मॉड्यूल में संकलित किया जाता है। ब्राउज़र आउटपुट में Pug पार्सर शामिल नहीं होता, यह केवल हल्के रनटाइम पर निर्भर करता है।

## उपयोग

डेमो [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js) से लिया गया है:

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// एक ही Pug टेम्पलेट से सर्वर-साइड HTML और ब्राउज़र वृद्धिशील अद्यतन मॉड्यूल दोनों एक साथ उत्पन्न होते हैं
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['कंपोनेंट', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## इंटरफ़ेस

### ssrCompile

`@webc.site/pugc/ssr.js` से `ssrCompile`, `ssrCompileFile` इम्पोर्ट करें।

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` Pug सोर्स कोड को संकलित करता है और `(...args) => html` रेंडरिंग फ़ंक्शन लौटाता है। `filename` सापेक्ष `include` पार्स करने के लिए उपयोग किया जाता है, `basedir` कंटेनिंग पथ की आधार डायरेक्टरी है, और `param_li` रेंडरिंग फ़ंक्शन के पैरामीटर नाम निर्दिष्ट करता है।
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` सीधे टेम्पलेट फ़ाइल को पढ़कर संकलित करता है; जब `basedir` खाली होता है, तो टेम्पलेट की डायरेक्टरी का उपयोग किया जाता है।
- डिफ़ॉल्ट पैरामीटर `['p', 's', 'c', 'h']` हैं; टेम्पलेट में `- const [...] = p` का उपयोग करके पेज डेटा प्राप्त किया जा सकता है। डायनामिक टेक्स्ट और एट्रिब्यूट स्वत: एस्केप होते हैं, `!=` मूल HTML आउटपुट करता है। टैग, एट्रिब्यूट, कंडीशन, `each` और `include` का समर्थन है।
- उत्पन्न फ़ंक्शन केवल रनटाइम सहायक फ़ंक्शन पर निर्भर करता है, Pug मॉड्यूल लोड नहीं करता है। टेम्पलेट पार्सिंग विफल होने पर `ERR_PUGC_PARSE` थ्रो होता है, असमर्थित नोड प्रकार मिलने पर `ERR_PUGC_UNSUPPORTED` थ्रो होता है।

### domCompile

डिफ़ॉल्ट एंट्री पॉइंट `@webc.site/pugc` से `domCompile`, `domCompileFile` इम्पोर्ट करें।

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` को स्वतंत्र ESM मॉड्यूल स्ट्रिंग में संकलित करता है। `filename` और `basedir` का उपयोग `include` पार्स करने के लिए होता है, `rt_spec` रनटाइम मॉड्यूल स्पेसिफ़िकेशन निर्दिष्ट करता है, और `param_sig` मॉड्यूल के डिफ़ॉल्ट एक्सपोर्ट फ़ंक्शन का पैरामीटर सिग्नेचर निर्दिष्ट करता है।
- मॉड्यूल डिफ़ॉल्ट रूप से `(p, s, c, h) => [frag, node_li, patch, unmount]` एक्सपोर्ट करता है। `frag` डॉक्यूमेंट फ़्रैगमेंट है जिसे सीधे पेज में डाला जा सकता है, `node_li` स्थिर स्केलेटन नोड्स की ऐरे है, `patch(...args)` टेक्स्ट, एट्रिब्यूट, कंडीशन और सूचियों को इन-प्लेस अपडेट करता है, और `unmount()` सब-नोड्स को साफ़ करता है।
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` टेम्पलेट फ़ाइल को पढ़कर संकलित करता है; जब `basedir` खाली होता है, तो टेम्पलेट की डायरेक्टरी का उपयोग किया जाता है।
- सूचियों को संकलित करने के बाद नोड्स को की (key) के आधार पर पुनः उपयोग किया जाता है; वर्चुअल DOM नहीं है, रनटाइम केवल सहायक फ़ंक्शन इम्पोर्ट करता है।

### pugAstParse और pugFileParse

`@webc.site/pugc/parse.js` से `pugAstParse`, `pugFileParse` इम्पोर्ट करें।

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` सोर्स स्ट्रिंग को पार्स करता है और `pug-load` के माध्यम से `include` का विस्तार करता है, फ़्लैटन की गई Pug AST लौटाता है; पार्सिंग विफल होने पर `[ERR_PUGC_PARSE, filename, message]` थ्रो होता है।
- `pugFileParse(file_path, basedir = '')` टेम्पलेट फ़ाइल को पढ़कर पार्स करता है; जब `basedir` खाली होता है, तो `pug-load` टेम्पलेट की डायरेक्टरी का उपयोग करता है।

### एट्रिब्यूट और कंडीशन सहायक

`@webc.site/pugc/attr.js` से इम्पोर्ट करें:

- `htmlEsc(val)`: HTML टेक्स्ट और एट्रिब्यूट मानों को एस्केप करता है।
- `attrHtml(name, val)`: एकल HTML एट्रिब्यूट फ़्रैगमेंट उत्पन्न करता है। `null`, `undefined` और `false` खाली स्ट्रिंग लौटाते हैं, `true` केवल एट्रिब्यूट नाम आउटपुट करता है, अन्य मानों को एस्केप करके दूहे उद्धरण में लिखा जाता है।
- `attrParts(attr_li = [], strip_key = false)`: `{ name, val }` एट्रिब्यूट सूची को स्थिर फ़्रैगमेंट और डायनामिक एक्सप्रेशन में विभाजित करता है, `[parts, dynamic_class_li]` लौटाता है, एट्रिब्यूट क्रम बना रहता है। `strip_key` `key` एट्रिब्यूट को छोड़ देता है।

`@webc.site/pugc/analyze.js` से `condChain(node)` इम्पोर्ट करें: नेस्टेड Pug कंडीशन नोड्स को `[[test, block], ...]` में विस्तारित करता है, अंतिम `else` शाखा परीक्षण एक्सप्रेशन के रूप में खाली स्ट्रिंग का उपयोग करती है।

### रनटाइम और स्थिरांक

- `@webc.site/pugc/rt.js` संकलित आउटपुट द्वारा उपयोग किए जाने वाले `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` और `$rmBlock` प्रदान करता है।
- `$tpl(html)` फ़्रैगमेंट क्लोन फ़ंक्शन लौटाता है, कॉल करने पर `[frag, node_li]` प्राप्त होता है। `$f(node)` और `$n(node)` क्रमशः प्रथम सब-नोड और अगला सिबलिंग नोड पढ़ते हैं। `$t(node, val)` टेक्स्ट अपडेट करता है, `$a(el, key, val)` एट्रिब्यूट अपडेट करता है, `$cls(...parts)` क्लास नाम मर्ज करता है, `$c(el, val)` `className` सेट करता है, और `$h(el, html)` विश्वसनीय HTML सेट करता है।
- `$if(anchor, branch_li)` `[update, unmount]` लौटाता है, `update(index, arg_li)` मूल स्थान पर टॉगल करता है और कंडीशनल ब्रांच का पुन: उपयोग करता है, `branch_li` का प्रत्येक आइटम रेंडरिंग इंस्टेंस लौटाने वाला फ़ंक्शन है। `$each(anchor, itemMake, keyFn)` `[update, unmount]` लौटाता है, `update(list, outer_li)` key के आधार पर सूची आइटम का पुन: उपयोग करता है, `keyFn(item, index)` को छोड़ने पर इंडेक्स का उपयोग होता है। `$rmBlock(node_li, un_li)` क्रमशः क्लीनअप फ़ंक्शन निष्पादित करता है और नोड सूची को हटा देता है।
- `@webc.site/pugc/const.js` से `ERR_PUGC_UNSUPPORTED`（50）, `ERR_PUGC_PARSE`（51）, `DEFAULT_RT_SPEC` तथा `VOID_TAG_SET` export किए जाते हैं।
- कंपिलेशन इंस्ट्रक्शन कोड `OP_TEXT`（1）, `OP_ATTR`（2）, `OP_CLS`（3）, `OP_RAW`（4）, `OP_IF`（5） और `OP_EACH`（6） का उपयोग `analyze.js` तथा `dom.js` के बीच मध्यवर्ती निरूपण पास करने के लिए किया जाता है।
