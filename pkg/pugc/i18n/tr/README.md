# Pug için izomorfik derleme ve artımlı DOM güncellemeleri

Pug şablonlarını sunucu tarafında HTML oluşturma işlevlerine ve tarayıcı tarafında ayrıntılı DOM güncelleme modüllerine derler. Tarayıcı çıktısı Pug ayrıştırıcısını içermez, yalnızca hafif bir çalışma zamanına bağımlıdır.

## Kullanım

Örnek [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js) dosyasından alınmıştır:

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Aynı Pug şablonu hem sunucu tarafı HTML hem de tarayıcı artımlı güncelleme modülü oluşturur
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['bileşen', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## Arayüz

### ssrCompile

`@webc.site/pugc/ssr.js` modülünden `ssrCompile` ve `ssrCompileFile` işlevlerini içe aktarın.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` işlevi Pug kaynak kodunu derler ve `(...args) => html` oluşturma işlevini döndürür. `filename` göreceli `include` ifadelerini çözmek için kullanılır, `basedir` içeren yolların temel dizinidir ve `param_li` oluşturma işlevinin parametre adlarını belirtir.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` işlevi şablon dosyasını doğrudan okuyup derler; `basedir` boşsa şablonun bulunduğu dizin kullanılır.
- Varsayılan parametre `['p', 's', 'c', 'h']` olup, sayfa verilerini almak için şablonda `- const [...] = p` kullanılabilir. Dinamik metinler ve öznitelikler otomatik olarak HTML'ye kaçış karakteriyle dönüştürülür; `!=` ise ham HTML'yi çıktı olarak verir. Etiketleri, öznitelikleri, koşulları, `each` ve `include` ifadelerini destekler.
- Oluşturulan işlev yalnızca çalışma zamanı yardımcı işlevlerine bağımlıdır ve Pug modülünü yüklemez. Şablon ayrıştırma hatası `ERR_PUGC_PARSE` hatasını, desteklenmeyen bir düğüm türüne rastlanması ise `ERR_PUGC_UNSUPPORTED` hatasını tetikler.

### domCompile

Varsayılan giriş noktası olan `@webc.site/pugc` modülünden `domCompile` ve `domCompileFile` işlevlerini içe aktarın.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` işlevi bağımsız bir ESM modül dizesi olarak derler. `filename` ve `basedir` `include` ifadelerini çözmek için kullanılır, `rt_spec` çalışma zamanı modülünün tanımını belirtir ve `param_sig` modülün varsayılan dışa aktarılan işlevinin parametre imzasını tanımlar.
- Modül varsayılan olarak `(p, s, c, h) => [frag, node_li, patch, unmount]` işlevini dışa aktarır. `frag` sayfaya doğrudan eklenebilecek bir belge parçasıdır, `node_li` statik iskelet düğümlerini içerir, `patch(...args)` metinleri, öznitelikleri, koşulları ve listeleri yerinde günceller, `unmount()` ise alt düğümleri temizler.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` işlevi şablon dosyasını okuyup derler; `basedir` boşsa şablonun bulunduğu dizin kullanılır.
- Listeler derlendikten sonra düğümler anahtara göre yeniden kullanılır; sanal DOM kullanılmaz ve çalışma zamanı yalnızca yardımcı işlevleri içe aktarır.

### pugAstParse ve pugFileParse

`@webc.site/pugc/parse.js` modülünden `pugAstParse` ve `pugFileParse` işlevlerini içe aktarın.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` işlevi kaynak kodu dizesini ayrıştırır, `pug-load` aracılığıyla `include` ifadelerini genişletir ve düzleştirilmiş Pug AST'sini döndürür. Ayrıştırma hatası durumunda `[ERR_PUGC_PARSE, filename, message]` hatası fırlatılır.
- `pugFileParse(file_path, basedir = '')` işlevi şablon dosyasını okuyup ayrıştırır; `basedir` boşsa `pug-load` tarafından şablonun bulunduğu dizin kullanılır.

### Öznitelik ve koşul yardımcıları

`@webc.site/pugc/attr.js` modülünden aşağıdakileri içe aktarın:

- `htmlEsc(val)`: HTML metinlerini ve öznitelik değerlerini HTML'ye kaçış karakteriyle dönüştürür.
- `attrHtml(name, val)`: Tek bir HTML öznitelik parçası oluşturur. `null`, `undefined` ve `false` boş dize döndürür, `true` yalnızca öznitelik adını yazdırır, diğer değerler ise kaçış karakteriyle dönüştürülüp tırnak içine alınır.
- `attrParts(attr_li = [], strip_key = false)`: `{ name, val }` öznitelik listesini statik parçalara ve dinamik ifadelere ayırarak `[parts, dynamic_class_li]` döndürür ve öznitelik sırasını korur. `strip_key` ise `key` özniteliğini atlar.

`@webc.site/pugc/analyze.js` modülünden `condChain(node)` işlevini içe aktarın: İç içe geçmiş Pug koşul düğümlerini `[[test, block], ...]` formatına genişletir; son `else` dalı için test ifadesi olarak boş dize kullanılır.

### Çalışma zamanı ve sabitler

- `@webc.site/pugc/rt.js` modülü, derlenmiş çıktının kullandığı `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` ve `$rmBlock` işlevlerini sağlar.
- `$tpl(html)` bir parça klonlama işlevi döndürür; çağrıldığında `[frag, node_li]` verir. `$f(node)` ve `$n(node)` sırasıyla ilk alt düğümü ve bir sonraki kardeş düğümü okur. `$t(node, val)` metni günceller, `$a(el, key, val)` özniteliği günceller, `$cls(...parts)` sınıf adlarını birleştirir, `$c(el, val)` `className` özelliğini ayarlar ve `$h(el, html)` güvenilir HTML'yi ayarlar.
- `$if(anchor, branch_li)` `[update, unmount]` döndürür; `update(index, arg_li)` mevcut konumda koşullu dallar arasında geçiş yapıp onları yeniden kullanır, `branch_li`'nin her öğesi bir render örneği döndüren bir işlevdir. `$each(anchor, itemMake, keyFn)` `[update, unmount]` döndürür; `update(list, outer_li)` anahtara göre liste öğelerini yeniden kullanır, `keyFn(item, index)` atlandığında alt indeks kullanılır. `$rmBlock(node_li, un_li)` temizleme işlevlerini sırayla çalıştırır ve düğüm listesini kaldırır.
- `@webc.site/pugc/const.js` `ERR_PUGC_UNSUPPORTED`（50）、`ERR_PUGC_PARSE`（51）、`DEFAULT_RT_SPEC` ve `VOID_TAG_SET` değerlerini dışa aktarır.
- Derleme komut kodları `OP_TEXT`（1）、`OP_ATTR`（2）、`OP_CLS`（3）、`OP_RAW`（4）、`OP_IF`（5） ve `OP_EACH`（6）, `analyze.js` ile `dom.js` arasında ara gösterimin aktarılması için kullanılır.
