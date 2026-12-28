# @webc.site/compile

OXC kullanarak JS'i ayrıştırın, eslint-scope ile aktarılan bağlamaları tanımlayın, MagicString ile kaynak kodunu yeniden yazın ve kaynak eşlemeleri oluşturun.

Üç temel derleme görevini gerçekleştirir: bileşen içi `$i18n` çağrılarını yeniden yazma, `.nt` çeviri girdilerini doğrulayıp sıkı dil paketlerine paketleme, kaynak kodun göreli ve üçüncü taraf paket bağımlılıklarını tarama.

## Kullanım

Örnek [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js) dosyasından alınmıştır:

```js
import { mkdirSync, mkdtempDisposableSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nFile } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/dep_li.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-compile-'))
const cwd = tmp.path,
  dir = join(cwd, 'ui/Demo'),
  file = join(dir, '_.js'),
  src =
    "import { $i18n } from '../$i18n/_.js'\n" +
    'export default (el, name) => $i18n(hello => { el.textContent = hello(name) })'

for (const [lang, text] of [
  ['zh', 'Merhaba,'],
  ['en', 'Hello, ']
]) {
  const folder = join(dir, 'i18n', lang)
  mkdirSync(folder, { recursive: true })
  writeFileSync(join(folder, '_.nt'), 'hello: ' + text + '$[name]\n')
}

await checkNt(['ui'], cwd)
const { manifest, asset_li } = await compileNt(['ui'], { cwd }),
  { code } = await i18nFile(src, file, cwd, 'zh', { mode: 'prod', manifest })

console.log(code, importScan(code, file))
console.log(asset_li.map(({ filename }) => filename))
```

## Arayüz

### i18nFile

`@webc.site/compile` modülünden aktarılır. Derleyici, `$i18n/_.js` dosyasından göreceli olarak aktarılan `$i18n` bağlamasını tanır ve aktarım takma adlarını destekler. İç fonksiyonlarda aynı ada sahip parametreler veya yerel değişkenler orijinal haliyle korunur. Makrolar yalnızca doğrudan çağrılabilir ve bir ok fonksiyonu alır. Makroyu başka bir değişkene atamak, birden fazla argüman iletmek veya yapı sökme kullanmak `ERR_MACRO_ARG` hatasını tetikler. Parametre adları kaynak sözlükte bulunmalıdır.

- `i18nFile(code, file_path, root, from_lang, options)` fonksiyonunda `code` modülün kaynak kodu, `file_path` modülün mutlak yolu, `root` bileşenin kök dizini ve `from_lang` kaynak dildir. `options` nesnesi `mode`, `manifest` ve `demo_manifest` alanlarını içerir. `mode` değeri `dev`, `prod` veya `comp` olabilir; son iki alan `compileNt` tarafından oluşturulan listelerdir. Aktarılan makro bulunmazsa `undefined` döndürülür ve çağıran taraf orijinal metni korur. Makroya rastlandığında `{ code, map }` döndürülür. Bağımsız bileşen modu `comp` kaynak eşlemesi oluşturmadığı için `map` değeri `null` olur.
- Derleyici, kaynak sözlüğü bulmak için mevcut modülden yukarı doğru `demo/` dizinine veya proje köküne kadar arama yapar. Bileşen girişleri ve alt dizinlerdeki yardımcı modüller de aynı kuralı izler.
- Geliştirme modu `dev`, anahtar adlarını doğrulamak için doğrudan kaynak sözlüğü kullanır, anahtar adlarına göre yapı sökme yapar ve `$i18n/dev.js` dosyasından `i18nDev` otomatik olarak aktarılır. Sıcak güncelleme sırasında girdi sırası değiştirilebilir. `devLangCode` yalnızca istenen bileşeni ve dili derler.
- Üretim geri çağırmaları, kaynak sözlükteki sayısal alt indislere göre yapı sökme yapar. Örneğin `copy` alt indisi 0, `failed` alt indisi 2 ise `(failed, copy) => …` geri çağırması `({2:failed,0:copy}) => …` olarak derlenir.
- Üretim modu `prod`, `manifest` dosyasına göre `i18nReg` oluşturur ve `demo_manifest` dosyasına göre çevrimiçi demolar için `i18nDemo` oluşturur. Bağımsız bileşen modu `comp`, bileşenin kendi dil paketini konumlandırmak için `i18nComp(import.meta.url, …)` kullanır.

`@webc.site/compile/intl/compile.js` dosyasından içe aktarılan dil derleme yardımcı işlevi:

- `devLangCode(comp_dir, from_lang, lang)`: Bileşenin kaynak sözlüğünü ve belirtilen dildeki girdileri okuyarak geliştirme modu dil paketi modül kodunu döndürür. Hedef dil eksikse kaynak dil geri dönüş olarak kullanılır.
- `compRead(dir, from_lang)`: Bileşenin tüm dillerini okuyarak `{ keys, lang_li, fb_li, lang_map }` nesnesini döndürür. Kaynak sözlük yoksa `undefined` döndürür. `keys` anahtar adlarından sayısal alt indislerine eşlemeyi, `lang_map` ise dillerden sözlük nesnelerine eşlemeyi temsil eder.

### Bağımsız bileşen yayınlama

`webc dl` komutu, her bileşenin kendi sözlüğünü doğrudan okur ve `compAssets` modülünü yeniden kullanarak dil paketleri oluşturur. Bu sayede özyinelemeli tarama ve alt dizin girdilerinin karışması önlenir.

`@webc.site/compile/pub.js` modülünden `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])` fonksiyonu aktarılır. `code` yayınlanacak modülün kaynak kodu, `comp` bileşen adıdır (belirtilmezse paylaşılan blok olarak işlenir), `min_css` `cssLoad` çağırmasına satır içi eklenen stil metnidir ve `svg_hash_li` modül başlığında aktarılması gereken paylaşılan SVG karmaları listesidir. Fonksiyon, yeniden yazılmış kaynak kodu dizgisini döndürür; indirme sürümündeki göreceli yolları CDN yollarıyla değiştirir, CSS'i ve paylaşılan SVG'leri ekler ve aktarılan `i18nComp` çağrısını `./i18n/<comp>/` konumuna yönlendirir.

Bileşenin genel varsayılan yapılandırmaları aynı dizindeki `default.js` dosyasında bulunur. `webc dl` düzenlenebilir kaynak kodunu korur ve bağımlılıklarını toplar. `webc pub` ise giriş dosyasını `bileşen_adı.default.js` olarak yayınlar ve `./_.js` ile diğer bileşenlere yapılan göreceli aktarımları eş zamanlı olarak yeniden yazar.

### Dosya ve tür araçları

`@webc.site/compile/fs.js` modülünden içe aktarılır:

- `posNorm(path_str)`: Yolu standart POSIX eğik çizgili forma dönüştürür; boş dize `'.'` döndürür.
- `realDir(path_str)`: Sembolik bağlantıları çözdükten sonraki gerçek dizin yolunu standartlaştırır; yol mevcut değilse çözümlenmiş mutlak yolu döndürür.
- `isDir(path_str)`: Yolun mevcut olup olmadığını ve bir dizin olup olmadığını kontrol eder.
- `isPathIn(parent, child)`: `child` yolunun `parent` içinde olup olmadığını veya `parent` ile aynı olup olmadığını kontrol eder.
- `dirClean(dir)`: Dizini özyinelemeli olarak siler ve ardından boş bir dizin yeniden oluşturur.
- `fileCopy(src, dst)`: Hedefin üst dizinini oluşturur ve dosyayı kopyalar.
- `sha(input, len = 12, enc = 'base64url')`: Kısaltılmış SHA-256 özetini hesaplar.
- `csvSplit(li = [])`: Virgülle ayrılmış parametre listesini ayırır, yinelenen ve boş öğeleri kaldırır.
- `pkgVerRead(dir, fallback = '0.1.0')`: Belirtilen dizindeki `package.json` dosyasından sürüm numarasını okur.

`@webc.site/compile/escape.js` modülünden `attrEsc(val)`, `htmlEsc(val)` ve `xmlEsc(val)` fonksiyonları aktarılır. Bu fonksiyonlar sırasıyla öznitelik değerleri, HTML metinleri ve XML metinleri için kaçış karakteri ekleme işlemlerini yapar. Her üçü de `&`, `<`, `>` ve `"` karakterlerini kaçış karakteriyle ifade eder; son ikisi ayrıca tek tırnak karakterini sırasıyla `&#39;` ve `&apos;` olarak kaçış karakteriyle ifade eder.

`@webc.site/compile/type.js` dosyasından `isStr(val)`, `isArr(val)`, `isBuf(val)` ve `isObj(val)` tür denetim fonksiyonlarını içe aktarın. Bu fonksiyonlar temel türleri kurucu işlevlerine göre belirler; `typeof` veya farklı realm'ler arası denetim kullanmaz.

### Tarama ve AST araçları

`@webc.site/compile/scan.js` modülünden aktarılanlar:

- `dirSubList(dir)`: Dizin altındaki alt dizin adlarının isim sırasına göre sıralanmış ve nokta ile başlayan öğeler atılmış listesini döndürür.
- `walkFiles(dir, skip_name = '')`: Dizin altındaki tüm dosya yollarını özyinelemeli olarak döndürür; belirtilen adlı üst düzey öğeyi atlamak mümkündür.
- `compScan(ui_root)`: `_.js` veya `_.styl` içeren bileşen dizinlerini tarar ve `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }` listesini döndürür.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`: Bileşenler ve ek dizinlerdeki dil kodlarını birleştirir, sıralanmış ve yinelenenlerden arındırılmış listeyi döndürür. `comp_li` ile mevcut `compScan` sonuçları yeniden kullanılabilir.

`@webc.site/compile/ast.js` dosyasından içe aktarılır:

- `jsParse(code, file_path = 'input.js', range = false)`: oxc ile ESM ayrıştırılır ve program AST'si döndürülür; sözdizimi hatasında `[ERR_MACRO_ARG, file_path, message]` fırlatılır.
- `astVisit(program, handlers)`: oxc `Visitor` ile AST gezilir; `handlers` düğüm türü anahtarları kullanır.

### compileNt

`@webc.site/compile/nt.js` dosyasından `compileNt` ve `checkNt` içe aktarılır. Dizin listesi ilk parametre olarak verilir. Her çağrı yapılandırmayı bağımsız okur ve eşzamanlı derleme yapılabilir.

`await compileNt(dir_li, options)` belirtilen dizinler altındaki `i18n/<dil>/_.nt` girdilerini tarar ve [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) ile [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) aracılığıyla dil paketlerine derler:

- `options` isteğe bağlıdır. `cwd` varsayılan olarak mevcut çalışma dizinini alır, `from_lang` varsayılan olarak `zh`, `mode` varsayılan olarak `prod`, `suffix` varsayılan olarak `.js` olur.
- `accept(dir)`, bir dizine girmeden önce tarama yapılıp yapılmayacağına karar verir. `dict_map` aktarılırsa, aynı derleme işlemi içinde yeniden kullanılmak üzere dizin bazında ayrıştırılmış sözlükler saklanabilir. Site, kaynakları nihai bayt adlarına göre adlandırır; `suffix: null` ayarı ara dosya adlarının karma hesaplamasını atlar.
- Varsayılan olarak demolar atlanır. `include_demo: true` ile demolar dahil edilir, `demo_only: true` ile yalnızca demolar derlenir. Yalnızca demo derlenirken demo sözlüğünün bulunmamasına izin verilir; boş liste ve boş kaynak listesi döndürülür. Diğer modlarda kaynak sözlük bulunamazsa hata verilir.
- ESM modülleri olarak çıktı verir, gerektiğinde HTML kaçışını dahili uygular. Her `manifest` öğesi bileşen kimliği `id`, anahtardan indekse eşleme `keys` ve dil listesi `lang_li` içerir. Sözlük tüm kaynak dil anahtarlarını korur ve kaynak dosya sırasına göre düzenler.
- `dev`, bileşen bazında anahtar adı nesneleri olarak çıktı verir; sıcak güncelleme sırasında girdi ekleme ve yeniden sıralamayı destekler. `comp`, bağımsız bileşenler ve çevrimiçi demolar için alt indis üzerinden okunan bir dizi olarak çıktı verir. Her ikisinin dosya yolu da `<comp_key>/<lang>.js` şeklindedir.
- `prod`, ana bileşen dizisini dil bazında birleştirir ve SHA-256'nın ilk 12 hanesinin base64url kodlamasını dosya adı olarak kullanır; eksik girdiler otomatik olarak kaynak dil geri dönüşüyle doldurulur ve `diag_li` listesine kaydedilir.
- `{ manifest, asset_li, diag_li }` döndürür

### checkNt

`await checkNt(dir_li, cwd, from_lang)` bileşen ve demo sözlüklerini kontrol eder. Çalışma dizini belirtilmezse mevcut dizin kullanılır. Kaynak dil belirtilmezse tüm diller, belirtildiğinde ise yalnızca o dil kontrol edilir.

- Her dil dizini içinde en fazla tek bir `_.nt` dosyası olduğunu, anahtar adlarının kimlik adı normlarına uygun olduğunu ve değerlerin yalnızca dize veya dize dizisi olduğunu zorlar; [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) değişken yuvası geçerliliğini doğrular

### Bağımlılık tarama ve kontrolü

`@webc.site/compile/dep_li.js` içinden içe aktarılır:

- `specScan(code, file_path)`, göreceli yolu, tam modül adını, dışa aktarım olup olmadığını ve varsayılan dışa aktarım olup olmadığını döndürür; statik içe aktarımları, yeniden dışa aktarımları ve dize ya da interpolasyonsuz şablon kullanan dinamik içe aktarımları tanır.
- `importScan(code, file_path = 'input.js')`：Statik `import` ifadelerini ve sabit dizi dinamik `import()` çağrılarını ayrıştırarak `{ rel_li, pkg_li }` döndürür; yinelenenleri otomatik olarak temizler ve `node:` ile `bun:` dahili protokollerini filtreler

`@webc.site/compile/source.js` dosyasından `depGraph` ve `depWalk` içe aktarılır.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li`, yerel ve harici bileşen kök dizinlerini listeler. `alias_root`, `@webc.site/ui/` yolunun işaret ettiği dizindir. Simgesel bağlantılar, proje içindeki mantıksal yolları korur.
- `scan(file)`, her derlemede aynı dosyayı yalnızca bir kez ayrıştırır; referans ve dışa aktarma bilgilerini korur, sözdizimsel ağacı serbest bırakır. `expand(spec, follow)`, sanal modülleri ve çerçeve takma adlarına karşılık gelen dosyaları ekleyebilir.
- `dependencies(dir, demo = false, entry_li = [])`, dizini ve ek giriş noktalarını tarayarak bileşen dizinlerinden ara yollara eşlemeyi döndürür. Varsayılan olarak demo dizinleri atlanır; ancak açıkça içe aktarılan demo dosyaları yine denetime dahil edilir.
- `depWalk`, her yeni dizine ulaştığında `check(dir, chain)` çağırır. Sonuçlar, bağımlılıkların önce gelmesi sırasına göre düzenlenir. Tarama; statik içe aktarmaları, yeniden dışa aktarmaları, dinamik içe aktarmaları, kaynak adreslerini, stil ve şablon dahil etmelerini kapsar. Değişmez olmayan dinamik içe aktarmalar, çalışma zamanında yüklenecekleri şeklinde açıkça işaretlenmelidir.

### SVG Kaynak Araçları

- `@webc.site/compile/svgDataUrl.js` varsayılan olarak `svgDataUrl(source)` fonksiyonunu dışa aktarır: Basit SVG'lerdeki boşlukları ve tırnak işaretlerini sıkıştırarak doğrudan CSS'e yazılabilecek bir `data:image/svg+xml,` adresi döndürür. Metin, CDATA veya karışık tırnak işareti içeriyorsa orijinal yapı korunur.
- `@webc.site/compile/svgShare.js` varsayılan olarak `svgShare(css_map, share)` fonksiyonunu dışa aktarır: `css_map`, kaynak anahtarlarından CSS metinlerine eşleme yapar; `share(hash, definition, owner_set)`, paylaşılan SVG tanımının özetini, `--w_<hash>` değişken tanımını ve ait olduğu kaynak anahtarları kümesini alır. Tek bir kaynak tekrar kullanıldığında tanım kendi stil sayfasında kalır; birden fazla kaynak tarafından ortak kullanılan tanımlar geri çağırmaya devredilir. Fonksiyon `css_map` yapısını yerinde değiştirir.

### Hata kodları ve sabitler

`@webc.site/compile/const.js` modülünden içe aktarılır:

- Sayısal hata kodları: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Mod sabitleri: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`
