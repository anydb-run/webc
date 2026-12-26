# @webc.site/rsbuild

WebC için [Rsbuild](https://rsbuild.dev/) derleme eklentisi, stil denetleyicisi ve ortak başlatma kodu oluşturucu.

Stylus derlemesi ile bileşenler arası stil kısıtlama denetimini yükler, bileşen/demo sınırlarına göre `$i18n` makrolarını yeniden yazar, geliştirme ortamında isteğe bağlı dil paketleri ve SSE sıcak yenileme arayüzü sağlar, ayrıca çalışma zamanı yol eşlemeleri ile başlatma kodu oluşturur.

## Kullanım

Örnek [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) dosyasından alınmıştır:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// WebC Stylus ve $i18n derleme eklentileriyle yapılandırma oluştur
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Bileşen stil kurallarını doğrular (_.styl dosyalarında bileşenler arası @import yasaktır)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Arayüzler

### rsbuildConf

`rsbuildConf(opts = {})` tam bir Rsbuild yapılandırma nesnesi üretir:

- `cwd`: Proje kök dizini, varsayılan `process.cwd()`'dir.
- `entry`: Rsbuild giriş nesnesi, örneğin `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: Çıktı dizini, `cwd`'ye göre görecelidir, varsayılan `'dist'`'dir.
- `html_template`: Sayfa şablonu yolu, yalnızca HTML eklentisi devre dışı bırakılmamışsa geçerlidir.
- `asset_prefix`: Kaynak adresi ön eki, atlandığında Rsbuild varsayılanı kullanılır.
- `clean_dist`: Derlemeden önce çıktı dizininin temizlenip temizlenmeyeceği, varsayılan olarak üretim modunda etkinleştirilir.
- `flat_hash`: `true` olarak ayarlandığında kaynakları çıktı kök dizinine yayar, 12 haneli içerik hash'i ve `flat_ext_li` ile belirlenen uzantıyı kullanır. Demo önizlemesi ve site derlemesi bu modu kullanır.
- `single_bundle`: `true` olarak ayarlandığında asenkron kod bloklarını kapatır, stilleri satır içine alır ve resim gibi kaynakları Data URL'ye dönüştürerek tek bir çevrimdışı paket üretir.
- `imports`: Harici bağımlılık eşlemesi; anahtarlar modül adı veya sonda `/` içeren önektir. Eşleşen içe aktarmalar, yerel ESM harici içe aktarma olarak korunur.
- `flat_ext_li`: `flat_hash` modundaki `[js, css, font, svg, png]` son ek listesi, varsayılan `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang`: Kaynak dil, varsayılan `zh`.
- `is_prod`: Üretim modunun etkin olup olmadığı, varsayılan `false`. Etkinleştirildiğinde `mode: 'production'` ayarlanır ve eklentiye iletilir.
- `manifest` ve `demo_manifest`: Üretim modu dil paketi listesi, `i18nReg` ve `i18nDemo` üretmek için kullanılır.
- `define`: Derleme zamanı sabit değiştirme tablosu.
- `disable_html`: `true` olarak ayarlandığında HTML eklentisini devre dışı bırakır.
- `emit_manifest`: `true` olarak ayarlandığında Rsbuild gösterge dosyası oluşturur.
- `onI18n`: Sözlük güncelleme geri çağırma `onI18n(comp_key)`, atlandığında SSE ile yenileme yayını yapılır.
- `extra_plugins`: WebC eklentilerinin ardına eklenen Rsbuild eklentileri listesi.
- `extra_alias`: Çalışma zamanı takma adlarının ardına eklenen ve yerleşik eşlemelerin üzerine yazılabilen yol takma adları.

Yapılandırma sabit olarak `web` ortamını kullanır; dinleme sırasında `.git`, `node_modules` ve herhangi bir seviyedeki `i18n` dizinleri yoksayılır.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` varsayılan giriş noktasından dışa aktarılır; tüm alanlar isteğe bağlıdır. `cwd` varsayılan olarak `process.cwd()`, `from_lang` varsayılan olarak `zh`, `is_prod` varsayılan olarak `false`, manifest varsayılan olarak boş nesnedir.

Geliştirme istek öneki `DEV_I18N_PREFIX` ve olay akışı yolu `I18N_WATCH_PATH`, `@webc.site/rsbuild/const.js` üzerinden dışa aktarılır; sırasıyla `/_i18n/` ve `/_i18n_watch` değerlerine sahiptir. Eklenti davranışları şunları içerir:

- `.styl` dönüştürülmeden önce `stylCheck` çalıştırılır, ardından `@1-/stylus` ile derlenir.
- `.pug` şablonlarını tarayıcı tarafında DOM güncelleme modülüne derler.
- `@webc.site/compile` modülündeki `i18nFile` ile `$i18n` makrosu içe aktaran modüller dönüştürülür; en yakın `i18n/<from_lang>/_.nt` yukarı doğru konumlandırılır ve `demo/` dizin sınırı otomatik olarak kesilerek demo dosyalarının bileşen metinlerini yanlışlıkla kullanması önlenir.
- Üretim modunda ana paket metinleri `manifest` üzerinden `i18nReg` olarak derlenir; demo paket metinleri `demo_manifest` üzerinden `i18nDemo` olarak derlenir.
- Geliştirme sunucusu, `/_i18n/<comp_key>/<lang>.js` yolunda talep üzerine derleme arayüzünü ve `/_i18n_watch` üzerinden SSE yayını sağlar. `.nt` dosyalarındaki değişiklikler izlendikten sonra `onI18n(comp_key)` çağrılır; çağrı belirtilmediğinde SSE istemcilerine yayın yapılır.

### boot ve runtimeMapBuild

`@webc.site/rsbuild/boot.js` içinden içe aktarılır:

- `runtimeMapBuild()`: `@webc.site/rsbuild/css.js` ve `@webc.site/pugc/rt.js` dosyalarının gerçek yollarını ayrıştırır ve `{ alias, dl_map }` döndürür. `alias`, Rsbuild'ın çalışma zamanı içe aktarmalarını çözmek için kullanılır; `dl_map` ise modül adlarını `[indirme dosya adı, mutlak yol]` biçiminde eşler.
- `i18nBootCode(opts)`: Dil yönlendirme kodu dizesi üretir. `opts` aşağıdaki alanları destekler:
  - `ui_root`: Bileşen dizini; `ui/$i18n/_.js` dosyasının konumunu belirlemek için kullanılır.
  - `lang_li`: Kullanılabilir dillerin listesi.
  - `from_lang`: Kaynak dil; varsayılan olarak boş dize.
  - `lang_expr`: Başlangıç dili olarak geçirilen ifade dizesi; belirtilmediğinde çalışma zamanı tarafından algılanır.
  - `lang_hash_li`: Tüm site dil paketi karma listesi; aktarıldığında `setPacks(lang_base, lang_hash_li)` üretilir.
  - `lang_base`: Dil paketi öneki; varsayılan olarak `'/'`.
  - `dev_watch`: `true` olarak ayarlandığında `$i18n/dev.js` dosyasından `devWatch` içe aktarılır ve sıcak yenileme olay akışına bağlanır.

### stylCheck ve stylCompile

`@webc.site/rsbuild/stylCheck.js` dosyasından içe aktarılır:

- `stylCheck(code, file_path)`: `/_.styl` ile biten tüm dosyalarda `@import` kuralı olup olmadığını denetler; bileşenler arası bir referans tespit edilirse `[10, message]` yapısal hatasını fırlatır ve `_.js` içinde içe aktarma yapılması gerektiğini bildirir.
- `stylCompile(code, file_path)`: Önce `stylCheck` işlemini çalıştırır, ardından `@1-/stylus` ile yerel iç içe yapıyı koruyan bir CSS dizesine derler. Geliştirme önizlemesi, site derlemesi ve bileşen dağıtımı bu ortak giriş noktasını kullanır.

### Stil enjeksiyonu ve olay akışı

- `css(txt, root = globalThis.document)`：`@webc.site/rsbuild/css.js` modülünden içe aktarılır. Stil metnini belirtilen belgeye veya Shadow Root'a enjekte eder, kapsayıcı bazında yinelenenleri ayıklar; enjekte edilen `CSSStyleSheet` veya `<style>` öğesini döndürür, yinelenen veya geçersiz durumlarda `null` döndürür.
- `cssLoad(url, doc = globalThis.document)`：Belgeye `url` adresine işaret eden bir stil sayfası bağlantısı enjekte eder, adres bazında yinelenenleri ayıklar; `<link>` öğesini veya `null` döndürür.
- `sseHub()`：`@webc.site/rsbuild/sse.js` modülünden içe aktarılır ve `{ serve, broadcast, close }` nesnesini döndürür. `serve(req, res)` SSE yanıtını devralır, `broadcast(data = 'reload')` bir mesaj yayınlar, `close()` tüm istemci bağlantılarını sonlandırır ve temizler.
