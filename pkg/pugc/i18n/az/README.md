# Pug üçün izomorfik kompilyasiya və artımlı DOM yeniləməsi

Pug şablonlarını server tərəfi HTML render funksiyalarına və brauzer tərəfi incə dənəli DOM yeniləmə modullarına kompilyasiya edin. Brauzer məhsulu Pug analizatorunu ehtiva etmir, yalnız yüngül işləmə mühitinə asılıdır.

## İstifadə

Nümunə [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js) faylından götürülüb:

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Eyni Pug şablonu həm server tərəfi HTML, həm də brauzer üçün artımlı yeniləmə modulu yaradır
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['komponent', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## API

### ssrCompile

`@webc.site/pugc/ssr.js` modulundan `ssrCompile` və `ssrCompileFile` funksiyalarını idxal edin.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` Pug mənbə kodunu kompilyasiya edir və `(...args) => html` render funksiyasını qaytarır. `filename` nisbi `include` ifadələrinin həll edilməsi üçün istifadə olunur, `basedir` daxil etmə yollarının baza kataloqudur, `param_li` isə render funksiyasının parametr adlarını müəyyən edir.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` şablon faylını birbaşa oxuyub kompilyasiya edir, `basedir` boş olduqda şablonun yerləşdiyi kataloqdan istifadə olunur.
- Standart parametrlər `['p', 's', 'c', 'h']`-dir, şablonda `- const [...] = p` ilə səhifə məlumatlarını çıxarmaq olar. Dinamik mətnlər və atributlar avtomatik olaraq HTML-əskeyp edilir, `!=` isə xam HTML çıxarır. Teqlər, atributlar, şərtlər, `each` və `include` dəstəklənir.
- Yaradılan funksiya yalnız işləmə mühiti köməkçi funksiyalarından asılıdır, Pug modulunu yükləmir. Şablonun analizi uğursuz olarsa `ERR_PUGC_PARSE`, hələ dəstəklənməyən düyün növləri ilə qarşılaşarsa `ERR_PUGC_UNSUPPORTED` xətası atılır.

### domCompile

Standart giriş nöqtəsi olan `@webc.site/pugc` modulundan `domCompile` və `domCompileFile` funksiyalarını idxal edin.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` şablonu müstəqil ESM modulu sətri kimi kompilyasiya edir. `filename` və `basedir` `include` ifadələrinin həll edilməsi üçün istifadə olunur, `rt_spec` işləmə mühiti modulunun spesifikatorunu, `param_sig` isə modulun standart ixrac funksiyasının parametr imzasını müəyyən edir.
- Modul standart olaraq `(p, s, c, h) => [frag, node_li, patch, unmount]` funksiyasını ixrac edir. `frag` səhifəyə birbaşa daxil edilə bilən sənəd fraqmentidir, `node_li` statik skelet düyünləridir, `patch(...args)` mətni, atributları, şərtləri və siyahıları yerində yeniləyir, `unmount()` isə alt düyünləri təmizləyir.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` şablon faylını oxuyub kompilyasiya edir, `basedir` boş olduqda şablonun yerləşdiyi kataloqdan istifadə olunur.
- Siyahılar kompilyasiyadan sonra açar üzrə düyünləri yenidən istifadə edir; virtual DOM yoxdur, işləmə mühiti yalnız köməkçi funksiyaları idxal edir.

### pugAstParse və pugFileParse

`@webc.site/pugc/parse.js` modulundan `pugAstParse` və `pugFileParse` funksiyalarını idxal edin.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` mənbə sətrini analiz edir və `pug-load` vasitəsilə `include` ifadələrini açır, yastılaşdırılmış Pug AST qaytarır, analiz uğursuz olduqda `[ERR_PUGC_PARSE, filename, message]` atılır.
- `pugFileParse(file_path, basedir = '')` şablon faylını oxuyub analiz edir, `basedir` boş olduqda `pug-load` şablonun yerləşdiyi kataloqdan istifadə edir.

### Atribut və şərt köməkçiləri

`@webc.site/pugc/attr.js` modulundan idxal edin:

- `htmlEsc(val)`: HTML mətnini və atribut dəyərlərini HTML-əskeyp edir.
- `attrHtml(name, val)`: tək HTML atribut fraqmenti yaradır. `null`, `undefined` və `false` boş sətir qaytarır, `true` yalnız atribut adını çıxarır, digər dəyərlər isə əskeyp edilib ikiqat dırnaq içində yazılır.
- `attrParts(attr_li = [], strip_key = false)`: `{ name, val }` atribut siyahısını statik fraqmentlərə və dinamik ifadələrə bölür, `[parts, dynamic_class_li]` qaytarır və atribut sırasını qoruyur. `strip_key` `key` atributunu ötürür.

`@webc.site/pugc/analyze.js` modulundan `condChain(node)` funksiyasını idxal edin: yerləşdirilmiş Pug şərt düyünlərini `[[test, block], ...]` formasına açır, son `else` budağı test ifadəsi kimi boş sətirdən istifadə edir.

### İşləmə mühiti və sabitlər

- `@webc.site/pugc/rt.js` kompilyasiya məhsulunun istifadə etdiyi `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` və `$rmBlock` funksiyalarını təqdim edir.
- `$tpl(html)` fraqment klonlama funksiyasını qaytarır, çağırıldıqda `[frag, node_li]` qaytarır. `$f(node)` və `$n(node)` ilk alt düyünü və növbəti qardaş düyünü oxuyur. `$t(node, val)` mətni yeniləyir, `$a(el, key, val)` atributu yeniləyir, `$cls(...parts)` sinif adlarını birləşdirir, `$c(el, val)` `className`-i təyin edir, `$h(el, html)` isə etibarlı HTML-i təyin edir.
- `$if(anchor, branch_li)` `[update, unmount]` qaytarır; `update(index, arg_li)` orijinal mövqedə keçir və şərti budağı yenidən istifadə edir; `branch_li`-nin hər elementi render nümunəsi qaytaran funksiyadır. `$each(anchor, itemMake, keyFn)` `[update, unmount]` qaytarır; `update(list, outer_li)` açar əsasında siyahı elementlərini yenidən istifadə edir; `keyFn(item, index)` nəzərdə tutulmasa, indeksdən istifadə olunur. `$rmBlock(node_li, un_li)` təmizləmə funksiyalarını ardıcıl icra edir və düyün siyahısını silir.
- `@webc.site/pugc/const.js` `ERR_PUGC_UNSUPPORTED`（50）、`ERR_PUGC_PARSE`（51）、`DEFAULT_RT_SPEC` və `VOID_TAG_SET` dəyərlərini ixrac edir.
- Kompilyasiya əmr kodları `OP_TEXT`（1）、`OP_ATTR`（2）、`OP_CLS`（3）、`OP_RAW`（4）、`OP_IF`（5）və `OP_EACH`（6）`analyze.js` ilə `dom.js` arasında aralıq təmsilin ötürülməsi üçün istifadə olunur.
