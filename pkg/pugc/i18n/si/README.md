# Pug සමාන්තර පරිවර්තනය සහ වර්ධිත DOM යාවත්කාලීන කිරීම

Pug ටෙම්ප්ලේට් සේවාදායක පැත්තේ HTML රෙන්ඩර් ශ්‍රිතයක් සහ බ්‍රවුසර පැත්තේ සියුම්-පරිමාණ DOM යාවත්කාලීන මොඩියුලයක් බවට පරිවර්තනය කරයි. බ්‍රවුසර නිෂ්පාදනයේ Pug විශ්ලේෂකය ඇතුළත් නොවන අතර, එය සැහැල්ලු රන්ටයිම් එකක් මත පම

## භාවිතය

[basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js) වෙතින් ගත් ප්‍රදර්ශනයක්:

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// එකම Pug ටෙම්ප්ලේටයක් භාවිතයෙන් සේවාදායක පැත්තේ HTML සහ බ්‍රවුසරයේ ක්‍රමානුකූල යාවත්කාලීන මොඩියුලය යන දෙකම නිර්මාණය කෙරේ
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['සංරචකය', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## අතුරුමුහුණත

### ssrCompile

`@webc.site/pugc/ssr.js` වෙතින් `ssrCompile` සහ `ssrCompileFile` ආයාත් කරන්න.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` මඟින් Pug මූලාශ්‍රය සංකේතනය කර, `(...args) => html` රැන්ඩරින් ශ්‍රිතයක් ආපසු ලබා දෙයි. `filename` භාවිතයෙන් සාපේක්ෂ `include` විශ්ලේෂණය කෙරෙන අතර, `basedir` යනු ඇතුළත් කිරීම්වල මූලික නිර්දේශිකයයි; `param_li` මඟින් රැන්ඩරින් ශ්‍රිතයේ පරාමිති නම් නියත කරයි.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` ටෙම්ප්ලේට් ගොනුව සෘජුවම කියවා සම්පාදනය කරයි; `basedir` හිස් නම් ටෙම්ප්ලේට් එක පිහිටි නාමාවලිය භාවිත කරයි.
- පෙරනිමි පරාමිතීන් `['p', 's', 'c', 'h']` වේ; ටෙම්ප්ලේට් එකේ `- const [...] = p` භාවිතයෙන් පිටු දත්ත ලබා ගත හැක. ගතික පෙළ සහ ගුණාංග ස්වයංක්‍රීයව එස්කේප් වේ; `!=` අමු HTML ප්‍රතිදානය කරයි. ටැග්, ගුණාංග, කොන්දේසි, `each` සහ `include` සඳහා සහාය දක්වයි.
- ජනිත ශ්‍රිතය රන්ටයිම් සහායක ශ්‍රිත මත පමණක් රඳා පවතී; Pug මොඩියුලය පූරණය නොකරයි. ටෙම්ප්ලේට් විග්‍රහ කිරීම අසාර්ථක වූ විට `ERR_PUGC_PARSE` විසි කරයි; තවමත් සහාය නොදක්වන නෝඩ් වර්ග හමු වූ විට `ERR_PUGC_UNSUPPORTED` විසි කරයි.

### domCompile

පෙරනිමි ප්‍රවේශය `@webc.site/pugc` වෙතින් `domCompile`, `domCompileFile` ආයාත කරන්න.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` ස්වාධීන ESM මොඩියුල තන්තුවකට සම්පාදනය කරයි. `filename` සහ `basedir` `include` විසඳීමට භාවිත වේ; `rt_spec` රන්ටයිම් මොඩියුල නිර්දේශකය නියම කරයි; `param_sig` මොඩියුලයේ පෙරනිමි අපනයන ශ්‍රිතයේ පරාමිති අත්සන නියම කරයි.
- මොඩියුලය පෙරනිමියෙන් `(p, s, c, h) => [frag, node_li, patch, unmount]` අපනයනය කරයි. `frag` යනු පිටුවට සෘජුවම ඇතුළු කළ හැකි ලේඛන කොටසකි; `node_li` ස්ථිතික ඇටසැකිලි නෝඩ වේ; `patch(...args)` පෙළ, ගුණාංග, කොන්දේසි සහ ලැයිස්තු එතැනම යාවත්කාලීන කරයි; `unmount()` උප නෝඩ පිරිසිදු කරයි.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` ටෙම්ප්ලේට් ගොනුව කියවා සම්පාදනය කරයි; `basedir` හිස් නම් ටෙම්ප්ලේට් එක පිහිටි නාමාවලිය භාවිත කරයි.
- තරුණ සංයෝජනයෙන් පසු යතුරු අනුව සරා නැවත භාවිතා වේ; ආකෘතික DOM නැත, ක්‍රියාකාරී කාලයේදී උපකාරී ශ්‍රිත පමණක් ඇද ගනී.

### pugAstParse සහ pugFileParse

`@webc.site/pugc/parse.js` වෙතින් `pugAstParse`, `pugFileParse` ඇද ගනී.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` මූල කේත පාට විචාරණය කර `pug-load` මඟින් `include` පුළුල් කර, සමාකරණය කළ Pug AST පණවයි; විචාරණය අසාර්ථක වූ විට `[ERR_PUGC_PARSE, filename, message]` ආදාය.
- `pugFileParse(file_path, basedir = '')` ආකෘති ගොනුව කියවා විචාරණය කරයි; `basedir` ඒකාබද්ධ නම් `pug-load` ආකෘති පිහිටි ඔත්තුව භාවිතා කරයි.

### ගුණාංග සහ කොන්දේසි උපකාරක

`@webc.site/pugc/attr.js` වෙතින් ඇද ගනී:

- `htmlEsc(val)`: HTML පෙළ සහ ගුණාංග අගය මුදාංශනය.
- `attrHtml(name, val)`: තනි HTML ගුණාංග අංශ එකක් ජනනය කරයි. `null`, `undefined` සහ `false` හිස් පාට පණවයි, `true` ගුණාංග නාමය පමණක් ප්‍රදානය කරයි, වෙනත් අගයන් මුදාංශනයෙන් පසු ද්විත්ව උරුම ඉදිරිපිටතට ලියයි.
- `attrParts(attr_li = [], strip_key = false)`: `{ name, val }` ගුණාංග තරුණය ස්ථාවර අංශ සහ චලිත ප්‍රකාශන බවට බෙදයි, `[parts, dynamic_class_li]` පණවයි, ගුණාංග අනුපිළිවෙල රැකී. `strip_key` `key` ගුණාංග ඉවත් කරයි.

`@webc.site/pugc/analyze.js` වෙතින් `condChain(node)` ඇද ගනී: බහුස්ථර Pug කොන්දේසි සරා `[[test, block], ...]` බවට පුළුල් කරයි, අවසාන `else` අතුරු මාර්ගය හිස් පාට පරීක්ෂණ ප්‍රකාශනයක් ලෙස භාවිතා කරයි.

### ක්‍රියාකාරී කාලය සහ නියත

- `@webc.site/pugc/rt.js` සංයෝජන ප්‍රතිඵල භාවිතා කරන `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` සහ `$rmBlock` සපයයි.
- `$tpl(html)` අංශ පිටපත් ශ්‍රිතයක් පණවයි, භාවිතා කළ විට `[frag, node_li]` පණවයි. `$f(node)` සහ `$n(node)` පළමු දරණ සරා සහ ඊළඟ සහෝදර සරා කියවයි. `$t(node, val)` පෙළ යාවත්කාලීන කරයි, `$a(el, key, val)` ගුණාංග යාවත්කාලීන කරයි, `$cls(...parts)` වර්ග නාම එකලස් කරයි, `$c(el, val)` `className` ස්ථාපනය කරයි, `$h(el, html)` විශ්වාසාත්මක HTML ස්ථාපනය කරයි.
- `$if(anchor, branch_li)` මඟින් `[update, unmount]` ආපසු ලබා දේ; `update(index, arg_li)` මඟින් මුල් ස්ථානයේම ස්විච් කර කොන්දේසිමය ශාඛා නැවත ප්‍රයෝජනයට ගනී; `branch_li` හි සෑම අයකම රෙන්ඩර් ඉන්ස්ටන්සයක් ආපසු ලබා දෙන ශ්‍රිතයකි. `$each(anchor, itemMake, keyFn)` මඟින් `[update, unmount]` ආපසු ලබා දේ; `update(list, outer_li)` මඟින් යතුර භාවිතයෙන් ලැයිස්තු අය නැවත ප්‍රයෝජනයට ගනී; `keyFn(item, index)` නොදක්වන්නේ නම් දර්ශකය භාවිත කෙරේ. `$rmBlock(node_li, un_li)` මඟින් පිරිසිදු කිරීමේ ශ්‍රිත පිළිවෙළින් ක්‍රියාත්මක කර නෝඩ් ලැයිස්තුව ඉවත් කරයි.
- `@webc.site/pugc/const.js` මඟින් `ERR_PUGC_UNSUPPORTED`（50）、`ERR_PUGC_PARSE`（51）、`DEFAULT_RT_SPEC` සහ `VOID_TAG_SET` අපනයනය කරයි.
- සංකේතන අධ්‍යේෂ කෝඩ් `OP_TEXT`（1）、`OP_ATTR`（2）、`OP_CLS`（3）、`OP_RAW`（4）、`OP_IF`（5） සහ `OP_EACH`（6） යනු `analyze.js` සහ `dom.js` අතර මධ්‍යන්‍ය නිරූපණය ධාවනය කිරීම සඳහා භාවිතා වේ.
