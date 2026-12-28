# Pug સમાંતર કમ્પાઇલેશન અને ઇન્ક્રિમેન્ટલ DOM અપડેટ

Pug ટેમ્પ્લેટને સર્વર-સાઇડ HTML રેન્ડરિંગ ફંક્શન અને બ્રાઉઝર-સાઇડ સૂક્ષ્મ-સ્તરીય DOM અપડેટ મોડ્યુલમાં કમ્પાઇલ કરો. બ્રાઉઝર આઉટપુટમાં Pug પાર્સર સામેલ નથી; તે માત્ર હળવા રનટાઇમ પર નિર્ભર છે.

## ઉપયોગ

પ્રદર્શન [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js)માંથી લેવામાં આવ્યું છે:

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// એક જ Pug ટેમ્પ્લેટમાંથી સર્વર-સાઇડ HTML અને બ્રાઉઝર ઇન્ક્રિમેન્ટલ અપડેટ મોડ્યુલ બંને બનાવો
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['કમ્પોનેન્ટ', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## ઇન્ટરફેસ

### ssrCompile

`@webc.site/pugc/ssr.js`માંથી `ssrCompile` અને `ssrCompileFile` ઇમ્પોર્ટ કરો.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` Pug સોર્સ કોડને કમ્પાઇલ કરે છે અને `(...args) => html` રેન્ડરિંગ ફંક્શન પાછું આપે છે. `filename` સાપેક્ષ `include`નું વિશ્લેષણ કરવા માટે ઉપયોગમાં લેવાય છે, `basedir` ઇન્ક્લુઝન પાથનું બેઝ ડિરેક્ટરી છે અને `param_li` રેન્ડરિંગ ફંક્શનનાં પેરામીટર નામ નક્કી કરે છે.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` સીધું ટેમ્પ્લેટ ફાઇલ વાંચીને કમ્પાઇલ કરે છે; `basedir` ખાલી હોય તો ટેમ્પ્લેટની ડિરેક્ટરીનો ઉપયોગ થાય છે.
- ડિફોલ્ટ પેરામીટર `['p', 's', 'c', 'h']` છે. ટેમ્પ્લેટમાં `- const [...] = p` વાપરીને પેજ ડેટા મેળવી શકાય છે. ડાયનામિક ટેક્સ્ટ અને એટ્રિબ્યુટ્સ સ્વચાલિત રીતે એસ્કેપ થાય છે, જ્યારે `!=` મૂળ HTML આઉટપુટ કરે છે. ટૅગ્સ, એટ્રિબ્યુટ્સ, શરતો, `each` અને `include`ને સપોર્ટ કરે છે.
- જનરેટ થયેલું ફંક્શન માત્ર રનટાઇમ સહાયક ફંક્શન પર નિર્ભર છે અને Pug મોડ્યુલ લોડ કરતું નથી. ટેમ્પ્લેટ પાર્સિંગ નિષ્ફળ જાય તો `ERR_PUGC_PARSE` ફેંકાય છે અને અસમર્થિત નોડ પ્રકાર મળે તો `ERR_PUGC_UNSUPPORTED` ફેંકાય છે.

### domCompile

ડિફોલ્ટ એન્ટ્રી પોઇન્ટ `@webc.site/pugc`માંથી `domCompile` અને `domCompileFile` ઇમ્પોર્ટ કરો.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` સ્વતંત્ર ESM મોડ્યુલ સ્ટ્રિંગમાં કમ્પાઇલ કરે છે. `filename` અને `basedir` `include`નું વિશ્લેષણ કરવા માટે ઉપયોગમાં લેવાય છે, `rt_spec` રનટાઇમ મોડ્યુલ સ્પેસિફાયર નક્કી કરે છે અને `param_sig` મોડ્યુલના ડિફોલ્ટ એક્સપોર્ટ ફંક્શનની પેરામીટર સિગ્નેચર નક્કી કરે છે.
- મોડ્યુલ ડિફોલ્ટ રીતે `(p, s, c, h) => [frag, node_li, patch, unmount]` એક્સપોર્ટ કરે છે. `frag` સીધું પેજમાં ઇન્સર્ટ કરી શકાય તેવો ડોક્યુમેન્ટ ફ્રેગમેન્ટ છે, `node_li` સ્થિર સ્કેલેટન નોડ્સ છે, `patch(...args)` ટેક્સ્ટ, એટ્રિબ્યુટ્સ, શરતો અને યાદીઓને ઇન-પ્લેસ અપડેટ કરે છે અને `unmount()` સબનોડ્સને સાફ કરે છે.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` ટેમ્પ્લેટ ફાઇલ વાંચીને કમ્પાઇલ કરે છે; `basedir` ખાલી હોય તો ટેમ્પ્લેટની ડિરેક્ટરીનો ઉપયોગ થાય છે.
- યાદીને કમ્પાઇલ કર્યા પછી નોડ્સ કીના આધારે પુનઃઉપયોગ થાય છે; વર્ચ્યુઅલ DOM નથી અને રનટાઇમ માત્ર સહાયક ફંક્શન ઇમ્પોર્ટ કરે છે.

### pugAstParse અને pugFileParse

`@webc.site/pugc/parse.js`માંથી `pugAstParse` અને `pugFileParse` ઇમ્પોર્ટ કરો.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` સોર્સ કોડ સ્ટ્રિંગને પાર્સ કરે છે અને `pug-load` દ્વારા `include`ને વિસ્તૃત કરે છે. તે ફ્લેટ કરેલું Pug AST પાછું આપે છે; પાર્સિંગ નિષ્ફળ જાય તો `[ERR_PUGC_PARSE, filename, message]` ફેંકાય છે.
- `pugFileParse(file_path, basedir = '')` ટેમ્પ્લેટ ફાઇલ વાંચીને પાર્સ કરે છે; `basedir` ખાલી હોય તો `pug-load` ટેમ્પ્લેટની ડિરેક્ટરીનો ઉપયોગ કરે છે.

### એટ્રિબ્યુટ અને શરત સહાયકો

`@webc.site/pugc/attr.js`માંથી ઇમ્પોર્ટ કરો:

- `htmlEsc(val)`: HTML ટેક્સ્ટ અને એટ્રિબ્યુટ મૂલ્યોને એસ્કેપ કરે છે.
- `attrHtml(name, val)`: એક HTML એટ્રિબ્યુટ ફ્રેગમેન્ટ બનાવે છે. `null`, `undefined` અને `false` ખાલી સ્ટ્રિંગ પાછા આપે છે, `true` માત્ર એટ્રિબ્યુટ નામ આઉટપુટ કરે છે અને અન્ય મૂલ્યોને એસ્કેપ કરીને ડબલ કોટમાં લખે છે.
- `attrParts(attr_li = [], strip_key = false)`: `{ name, val }` એટ્રિબ્યુટ્સની યાદીને સ્થિર ફ્રેગમેન્ટ્સ અને ડાયનામિક એક્સપ્રેશન્સમાં વિભાજિત કરે છે અને `[parts, dynamic_class_li]` પાછું આપે છે, જે એટ્રિબ્યુટ્સનો ક્રમ જાળવે છે. `strip_key` `key` એટ્રિબ્યુટને અવગણે છે.

`@webc.site/pugc/analyze.js`માંથી `condChain(node)` ઇમ્પોર્ટ કરો: તે નેસ્ટેડ Pug શરત નોડ્સને `[[test, block], ...]`માં વિસ્તૃત કરે છે; અંતિમ `else` બ્રાન્ચ માટે પરીક્ષણ એક્સપ્રેશન તરીકે ખાલી સ્ટ્રિંગનો ઉપયોગ થાય છે.

### રનટાઇમ અને કોન્સ્ટન્ટ્સ

- `@webc.site/pugc/rt.js` કમ્પાઇલ્ડ આઉટપુટમાં ઉપયોગમાં લેવાતા `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` અને `$rmBlock` પૂરા પાડે છે.
- `$tpl(html)` ફ્રેગમેન્ટ ક્લોન ફંક્શન પાછું આપે છે, જેને કૉલ કરતાં `[frag, node_li]` મળે છે. `$f(node)` અને `$n(node)` અનુક્રમે પહેલા સબનોડ અને આગલા સિબલિંગ નોડ વાંચે છે. `$t(node, val)` ટેક્સ્ટ અપડેટ કરે છે, `$a(el, key, val)` એટ્રિબ્યુટ અપડેટ કરે છે, `$cls(...parts)` ક્લાસ નામોને એકત્રિત કરે છે, `$c(el, val)` `className` સેટ કરે છે અને `$h(el, html)` વિશ્વસનીય HTML સેટ કરે છે.
- `$if(anchor, branch_li)` `[update, unmount]` પરત કરે છે, `update(index, arg_li)` મૂળ સ્થાને ટૉગલ કરીને શરતી શાખાનું પુનઃઉપયોગ કરે છે, `branch_li` ની દરેક આઇટમ રેન્ડરિંગ ઇન્સ્ટન્સ પરત કરતું ફંક્શન છે. `$each(anchor, itemMake, keyFn)` `[update, unmount]` પરત કરે છે, `update(list, outer_li)` કી મુજબ યાદીની આઇટમનું પુનઃઉપયોગ કરે છે, `keyFn(item, index)` વારિપ્રત્યક્ષ રીતે છોડવામાં આવે ત્યારે ઇન્ડેક્સ વાપરવામાં આવે છે. `$rmBlock(node_li, un_li)` ક્રમશઃ ક્લિનિંગ ફંક્શન ચલાવીને નોડ યાદી દૂર કરે છે.
- `@webc.site/pugc/const.js` માંથી `ERR_PUGC_UNSUPPORTED`（50）、`ERR_PUGC_PARSE`（51）、`DEFAULT_RT_SPEC` અને `VOID_TAG_SET` નિકાસ થાય છે.
- કમ્પાઇલ ઇન્સ્ટ્રક્શન કોડ `OP_TEXT`（1）、`OP_ATTR`（2）、`OP_CLS`（3）、`OP_RAW`（4）、`OP_IF`（5） અને `OP_EACH`（6） નો ઉપયોગ `analyze.js` અને `dom.js` વચ્ચે મધ્યવર્તી રજૂઆત પાસ કરવા માટે થાય છે.
