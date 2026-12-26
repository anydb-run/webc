# Pug समरूप संकलन आणि वर्धित DOM अद्यतन

Pug टेम्प्लेटला सर्व्हर-साइड HTML रेंडरिंग फंक्शन आणि ब्राउझर-साइड सूक्ष्म-स्तरीय DOM अद्यतन मॉड्यूलमध्ये संकलित करा. ब्राउझर आउटपुटमध्ये Pug पार्सर समाविष्ट नसतो; तो केवळ हलक्या रनटाइमवर अवलंबून असतो.

## वापर

[basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js) मधील प्रदर्शन:

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// एकच Pug टेम्प्लेटमधून सर्व्हर-साइड HTML आणि ब्राउझर-साइड वर्धित अद्यतन मॉड्यूल दोन्ही तयार होतात
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['घटक', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## इंटरफेस

### ssrCompile

`@webc.site/pugc/ssr.js` मधून `ssrCompile`, `ssrCompileFile` आयात करा.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` Pug सोर्स कोड संकलित करून `(...args) => html` रेंडरिंग फंक्शन परत करते. `filename`
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` थेट टेम्प्लेट फाइल वाचून संकलित करते; `basedir` रिकामे असल्यास टेम्प्लेटच्या डायरेक्टरीचा वापर होतो.
- डीफॉल्ट पॅरामीटर `['p', 's', 'c', 'h']` आहे. टेम्प्लेटमध्ये `- const [...] = p` वापरून पृष्ठ डेटा काढता येतो. डायनॅमिक मजकूर व गुणधर्म स्वयंचलितपणे escape केले जातात; `!=` कच्चा HTML output करते. टॅग, गुणधर्म, अटी, `each` व `include` समर्थित आहेत.
- जनरेट केलेली फंक्शन फक्त runtime helper फंक्शन्सवर अवलंबून असते; Pug module load करत नाही. टेम्प्लेट parse अपयशी झाल्यास `ERR_PUGC_PARSE` throw होते; सध्या समर्थित नसलेला node type आल्यास `ERR_PUGC_UNSUPPORTED` throw होते.

### domCompile

डीफॉल्ट entry `@webc.site/pugc` मधून `domCompile` व `domCompileFile` import करा.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` स्वतंत्र ESM module string मध्ये compile करते. `filename` व `basedir` हे `include` resolve करण्यासाठी वापरले जातात; `rt_spec` runtime module specifier निश्चित करते; `param_sig` module च्या default export फंक्शनचा parameter signature निश्चित करते.
- module default export `(p, s, c, h) => [frag, node_li, patch, unmount]` आहे. `frag` हा page मध्ये थेट insert करता येणारा document fragment आहे; `node_li` हे static skeleton nodes आहेत; `patch(...args)` text, गुणधर्म, अटी व lists in-place update करते; `unmount()` child nodes clear करते.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` टेम्प्लेट फाइल वाचून compile करते; `basedir` रिकामे असल्यास टेम्प्लेटच्या डायरेक्टरीचा वापर होतो.
- lists compile झाल्यावर key नुसार nodes re-use होतात; virtual DOM नसल्याने runtime मध्ये फक्त helper फंक्शन्स import होतात.

### pugAstParse व pugFileParse

`@webc.site/pugc/parse.js` मधून `pugAstParse` व `pugFileParse` import करा.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` source code string parse करते व `pug-load` वापरून `include` expand करते; flattened Pug AST return करते. parse अपयशी झाल्यास `[ERR_PUGC_PARSE, filename, message]` throw होते.
- `pugFileParse(file_path, basedir = '')` टेम्प्लेट फाइल वाचून parse करते; `basedir` रिकामे असल्यास `pug-load` टेम्प्लेटच्या डायरेक्टरी वापरते.

### गुणधर्म व अट helpers

`@webc.site/pugc/attr.js` मधून import करा:

- `htmlEsc(val)`: HTML text व attribute values escape करते.
- `attrHtml(name, val)`: एक HTML attribute fragment generate करते. `null`, `undefined` व `false` empty string return करतात; `true` फक्त attribute name output करते; इतर values escape करून double quotes मध्ये write होतात.
- `attrParts(attr_li = [], strip_key = false)`: `{ name, val }` गुणधर्मसूची स्थिर खंडांमध्ये आणि गतिशील अभिव्यक्तींमध्ये विभागते, `[parts, dynamic_class_li]` परत करते, गुणधर्मांचा क्रम जतन राखतो. `strip_key` असल्यास `key` गुणधर्म वगळला जातो.

`@webc.site/pugc/analyze.js` मधून `condChain(node)` आयात केले जाते: अंतःस्थित Pug अटीच्या नोड्स `[[test, block], ...]` स्वरूपात विस्तारित केले जातात; शेवटच्या `else` शाखेसाठी रिकामी स्ट्रिंग ही चाचणी अभिव्यक्ती म्हणून वापरली जाते.

### रनटाइम आणि स्थिरांक

- `@webc.site/pugc/rt.js` संकलित उत्पादनांसाठी `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` आणि `$rmBlock` उपलब्ध करून देते.
- `$tpl(html)` खंडाचे क्लोन करणारे फंक्शन परत करते; कॉल केल्यावर `[frag, node_li]` मिळते. `$f(node)` आणि `$n(node)` अनुक्रमे पहिला उपनोड आणि पुढचा भाऊ नोड वाचतात. `$t(node, val)` मजकूर अद्ययावत करते, `$a(el, key, val)` गुणधर्म अद्ययावत करते, `$cls(...parts)` वर्गनावे एकत्रित करते, `$c(el, val)` `className` सेट करते, `$h(el, html)` विश्वासार्ह HTML सेट करते.
- `$if(anchor, branch_li)` हे `[update, unmount]` परत करते; `update(index, arg_li)` मूळ स्थानावर स्विच करून अटीयुक्त शाखा पुनर्वापरते; `branch_li` मधील प्रत्येक घटक हा रेंडरिंग इन्स्टन्स परत करणारा फंक्शन आहे. `$each(anchor, itemMake, keyFn)` हे `[update, unmount]` परत करते; `update(list, outer_li)` की वापरून यादीतील घटक पुनर्वापरते; `keyFn(item, index)` विनिम्वित असल्यास इंडेक्स वापरला जातो. `$rmBlock(node_li, un_li)` स्वच्छता फंक्शन्स क्रमाने चालवून नोड्सची यादी हटवते.
- `@webc.site/pugc/const.js` मधून `ERR_PUGC_UNSUPPORTED` (50), `ERR_PUGC_PARSE` (51), `DEFAULT_RT_SPEC` आणि `VOID_TAG_SET` एक्सपोर्ट केले जातात.
- कंपाइलेशन इंस्ट्रक्शन कोड `OP_TEXT` (1), `OP_ATTR` (2), `OP_CLS` (3), `OP_RAW` (4), `OP_IF` (5) आणि `OP_EACH` (6) हे `analyze.js` आणि `dom.js` यांच्यात मध्यवर्ती निरूपण पाठवण्यासाठी वापरले जातात.
