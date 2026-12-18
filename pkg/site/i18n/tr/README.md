# Site Oluşturma Arayüzü

Site yapılandırmalarını, Markdown belgelerini, bileşen gösterimlerini ve genel kaynakları dağıtılabilir statik bir siteye dönüştürür; aynı zamanda isteğe bağlı yüklenen etkileşimli adaları, dil paketlerini, site haritalarını ve simgeleri de oluşturur. `page`, `app` ve `s3` olmak üzere üç modu destekler.

`@webc.site/site` modülünden `init` fonksiyonunu içe aktarın ve proje kök dizinini parametre olarak iletin. Her `init(cwd)` çağrısı bağımsız bir görev oluşturur. İsteğe bağlı olarak `setXxx` fonksiyonlarını çağırdıktan sonra `await job.build()` komutunu çalıştırın. Varsayılan olarak `site/site.nt` dosyasını okur ve oluşturma modu `page` olarak ayarlanır. Tüm ayar yöntemleri mevcut görevi döndürür, bu da zincirleme çağrı yapılmasına olanak tanır.

## Kullanım

Örnek, [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js) dosyasından alınmıştır:

```js
import { init } from '@webc.site/site'

// Statik sayfa çıktısı oluşturur; çeviri ve geçmiş yazma işlemi gerçekleştirilmez
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Görev Yöntemleri

### Girdi ve Derleme Modları

- `init(cwd = process.cwd())` bağımsız bir derleme görevi oluşturur.
- `setConf(path)` site yapılandırma dosyasını belirtir; belirtilmezse `site/site.nt` okunur.
- `setSiteDir(dir)` site dizinini belirtir, varsayılan `site`.
- `setUiDir(dir)` bileşen dizinini belirtir; belirtilmezse yapılandırmadaki `ui_dir` veya `ui` kullanılır.
- `setFromLang(lang)` kaynak dili belirtir; belirtilmezse yapılandırmadaki `from` veya `zh` kullanılır.
- `setMode(mode)` `page`, `app` veya `s3` modundan birini seçer, varsayılan `page`.
- `setOut(dir)` çıktı kök dizinini belirtir; belirtilmezse yapılandırmadaki `out` kullanılır. Gerçek çıktı `<out>/<mode>` konumundadır, `s3` modunda ayrıca altındaki `www` dizinine de yazılır. Derleme, mevcut modun çıktı dizinini temizler.
- `setCacheDir(dir)` önbellek kök dizinini belirtir, varsayılan `.cache/webc-site`.
- `setExt(ext)` sayfa yönlendirme uzantısını ayarlar, varsayılan boş dize; `app` modunda hiçbir zaman uzantı eklenmez.
- `setImportmap(enable = true)` Yapılandırmadaki içe aktarma eşlemesinin kullanılıp kullanılmayacağını kontrol eder; varsayılan olarak etkindir.
- `setExtensionless(enable)` Statik kaynak uzantılarının atlanıp atlanmayacağını kontrol eder; atlandığında yapılandırmadaki değer kullanılır, `s3` varsayılan olarak atlar.
- `setTran(enable)` Derlemeden önce çeviri geri çağrılmasının yapılıp yapılmayacağını kontrol eder; atlandığında yapılandırmadaki `tran` kullanılır.
- `setWriteHistory(enable = true)` Sayfa geçmişinin yazılıp yazılmayacağını kontrol eder; kapatıldığında yalnızca mevcut geçmiş okunur.

### Statik kaynaklar

- `setCdnOut(dir)` Kaynak çıktı dizinini ayarlar.
- `setCdnPrefix(prefix)` Kaynak adresi ön ekini ayarlar; sonda eğik çizgi eksikse tamamlanır.
- `setSuffix(suffix)` Ortak bir uzantı belirtir; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` ve `setBinSuffix` ilgili kaynak türlerini ayrı ayrı geçersiz kılar.
- `setEmit(emit)` Kaynak yazma işlemini özelleştirir. `emit(buf, kind, ext, hash)` kaynak içeriğini, tür numarasını, uzantısını ve içerik karma değerini alır, kaynak anahtarını döndürür. Atlandığında kaynak dizinine yazar; `s3` modu ayrıca `upload(key, buf, mime)` işlevini çağırır.
- `setConcurrency(n = 16)` Kaynak eşzamanlı yazma sayısını ayarlar.

### Önizleme ve geri çağırmalar

- `setPreview(enable)` Derlemeden sonra yerel bir önizleme hizmeti başlatır.
- `setHost(host)` ve `setPort(port)` önizlemenin dinleme adresini ve portunu belirtir; atlandığında yapılandırmadaki `preview.host` ve `preview.port` kullanılır.
- `setTranslate(translate)` Çeviri işlevini kaydeder. Çeviri etkinleştirildiğinde derlemeden önce `translate(conf)` çağrılır.
- `setPublish(publish)` Bileşen yayınlama işlevini kaydeder. `page` modunda `publish(conf, cacheDir, version)` çağrılır.

## Derleme sonuçları

`await job.build()` bu derlemenin özetini döndürür:

- `mode`: Mevcut derleme modu.
- `out_dir` ve `cdn_out_dir`: Site kök dizini ile statik kaynak dizininin mutlak yolları.
- `comp_li`: Derlemeye katılan bileşen adlarının listesi.
- `lang_li`: Derlenen dillerin listesi.
- `route_li`: Dil ön eki atılmış sayfa çıktı yollarının listesi.
- `lang_hash_li`: Her dil için `[i18n_hash, data_hash]` kaynak karma değerleri listesi.
- `pfx_li`: `[asset, data, i18n, font]` dört kaynak türünün ön ekleri.
- `font_math_key`: Matematiksel formül içeren sayfaların kullandığı matematik yazı tipi adresi; formül yoksa boş dize.
- `emit_cnt` ve `dedup_cnt`: Yazılan ve gereksiz kopyaları temizlendikten sonraki kaynak sayıları.
- `page_count`: Dil kopyaları ve yönlendirme sayfaları hariç standart sayfa sayısı.
- `any_math`: Matematik yazı tipi yüklemesi gerektiren sayfa olup olmadığı.
- `favicon_generated`: Site simgesinin bu çalıştırmada yeniden oluşturulup oluşturulmadığını belirtir.
- Önizleme etkinleştirildiğinde ek olarak `url` ve `server` döndürülür; hizmeti kapatmak için `server.stop()` kullanılır.

## Site yapılandırması

Varsayılan yapılandırma `site/site.nt` dosyasından gelir. Temel alanlar:

```nt
url: https://webc.site
name: WebC
author: WebC
from: zh
out: dist/site
ui_dir: ui
pug: pug
view: view
i18n: i18n
entry: entry
history: history.csv
public: public
publish: publish.js
tran: false
doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

not_found:
  view: http404

css:
  - https://cdn.jsdmirror.com/npm/18s@0.2.26/_.css

math:
  font: https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css

md:
  href_base: https://atomgit.com/anydb/webc/blob/main/
  dir_base: https://atomgit.com/anydb/webc/tree/main/
  img_base: https://atomgit.com/anydb/webc/raw/main/
  ext_blank: true

favicon:
  src: logo.svg
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` sitenin kök adresidir; `name` ve `author` sayfa meta bilgisi için kullanılır.
- `from`, `out`, `ui_dir` ve `ext` derleme için varsayılan değerler sağlar; görev yöntemleri tarafından geçersiz kılınabilir.
- `pug`, `view`, `i18n`, `entry`, `history` ve `public`, site dizinine veya proje kök dizinine göre göreceli konumlardır.
- `doc_comp`, Markdown belgelerde kullanılan bileşenleri belirtir; varsayılan değerler `Code`, `H1`, `Md` ve `O`'tur.
- `css` genel stil sayfası listesidir; `app` modunda yoksayılır.
- `math.font` formüllerin yüklendiği sayfalar için yazı tipi stil sayfasını belirtir; `md` belge bağlantılarını, içindekiler tablosunu, resimlerin temel adresini ve harici bağlantıların yeni pencerede açılma davranışını kontrol eder.
- `favicon` site simgesi kaynak dosyasını, arka plan rengini, boşlukları, adını ve tema rengini kontrol eder; `app` modunda simge oluşturulmaz.
- `preview.host` ve `preview.port` önizleme hizmetinin varsayılan değerleridir.
- `not_found.view` 404 sayfası görünümünü belirtir; belirtilmezse `pug/404.pug` dosyasının var olup olmadığı kontrol edilir.

### Hedef yapılandırma ve yayınlama

`page`, `app` ve `s3` bölümleri ilgili modların yapılandırmalarını ayrı ayrı geçersiz kılar; `publish` tarafından belirtilen JS modülü varsayılan olarak `{ page, app, s3 }` nesnesini dışa aktarır ve bu nesne ilgili hedef yapılandırmayla birleştirilir.

- `prefix` statik kaynak adreslerinin ön ekini ayarlar; `page` için varsayılan `/a/` iken `s3` için siteyle aynı kaynak kökenine ait olmayan bir adres ayarlanmalıdır.
- `cdn_out` statik kaynakların çıktı dizinini, `suffix` kaynak uzantısını ve `ext` sayfa yönlendirme uzantısını ayarlar.
- `extensionless` kaynak uzantılarının atlanıp atlanmayacağını kontrol eder.
- `importmap` harici bağımlılıkların eşlemesini ayarlar. Hem adların hem de adreslerin ya `/` ile bitmesi ya da hiç `/` içermemesi gerekir. `app` modunda tüm bağımlılıkların önceden paketlenmesi zorunludur; içe aktarma eşlemeleri korunamaz.
- `s3.upload` statik kaynakları yüklemek için kaynak anahtarını, içeriğini ve MIME türünü kabul eder; belirtilmezse kaynaklar yalnızca yerel dizine yazılır.

### Gezinme ve yönlendirme

`nav` gezinme öğelerini tanımlar; her öğe `key`, `href` ve isteğe bağlı `match` içerir. `key` çeviri anahtarına karşılık gelir, `href` hedef sayfanın çıktı yoludur ve `match` mevcut öğenin vurgulanıp vurgulanmayacağını belirlemek için kullanılır.

`route` sayfaların kaynaklarını ve çıktılarını tanımlar; her öğenin alanları aşağıdaki gibidir:

- `src`: Kaynak dosya şablonu; `{lang}`, `{name}` ve `{path}` desteklenir. Belirtilmezse yalnızca çıktısı olan bir sayfa olarak kabul edilir.
- `out`: Çıktı yolu şablonu; `src` ile aynı yer tutucular kullanılabilir.
- `view`: Oluşturulacak görünüm adı; varsayılan `doc`'tur.
- `ignore`: Yoksayılacak dosya adları veya göreceli yollar listesi.
- `rss`: `true` olarak ayarlandığında varsayılan RSS beslemesine eklenir; kanal adı da belirtilebilir.
- `back`: Hedefe geri dönüş bilgilerini içerir; `out`, çeviri anahtarı `label` ve `mode` (`all` veya `mob`) bulunur.
- `href_base`, `dir_base` ve `img_base`: Belge bağlantılarının, içindekiler tablosunun ve resimlerin temel adreslerini geçersiz kılar.
- `ext_blank`: Harici bağlantıların yeni bir pencerede açılıp açılmayacağını geçersiz kılar.

Frontmatter içinde `publish: false` olan Markdown sayfaları atlanır. Sayfalar çıktı yollarına göre istikrarlı bir şekilde sıralanır ve aynı çıktı için yalnızca ilk eşleşen kaynak korunur.

## Genel dosyalar

Projenin kök dizinindeki `public/` klasörü, web sitesinin kök yoluna karşılık gelir. Geliştirme sırasında dosyalar Rsbuild tarafından doğrudan sunulur; `page` ve `s3` derlemeleri sırasında ise site kök dizinine kopyalanır. Çevrimdışı `app` modu bu dosyaları içermez.

- Site simgesi varsayılan olarak `site/logo.svg` dosyasından okunur; `favicon.src` ile site yapılandırma dosyasına göre göreceli bir yol belirtilebilir. Derleme sırasında kaynak dosya olduğu gibi `public/favicon.svg` olarak kopyalanır ve `favicon.ico`, PNG ile uygulama manifestosu oluşturulur. Tarayıcı, sekme simgesini `/favicon.ico` adresinden okur.
- Geliştirme sunucusu simge kaynak dosyalarını izler. Dosya kaydedildiğinde simgeler otomatik olarak yeniden oluşturulur ve sayfanın yenilenmesi için bildirim gönderilir. SVG geçici olarak ayrıştırılamazsa önceki simge sürümü korunur ve hata düzeltildikten sonra güncelleme devam eder.
- Uygulama manifestosu, 192 ve 512 piksel boyutları için sırasıyla şeffaf ve kırpılabilir simgeler sunar. Kırpılabilir simgeler ve Apple dokunmatik simgeleri için arka plan rengi olarak `favicon.bg` kullanılır. `favicon.pad`, 64 birimlik tuvalde tek taraflı boşluğu belirtir ve varsayılan değeri 12'dir. Kırpılabilir simgeler en az 14 boşluk bırakmalıdır; böylece kare desenin dört köşesi de [dairesel güvenlik alanı](https://www.w3.org/TR/appmanifest/#icon-masks) içinde kalır.
- Simge kaynak dosyalarını, site yapılandırmasını ve elle yönetilen genel dosyaları gönderin. `public/` altında otomatik olarak oluşturulan simgeler ve uygulama manifestosu gönderilmemelidir; dosya adları için projenin kök dizinindeki `.gitignore` dosyasına bakın.
- İlk başlatmada eksik `robots.txt` dosyası oluşturulur ve sonrasında elle yapılan değişiklikler korunur. Alan adı değiştirildiğinde içindeki site haritası adresi de senkronize olarak güncellenmelidir.
- Alan adı doğrulama dosyaları `public/` klasörüne konulabilir. Site haritası ve RSS, yönlendirmelere göre oluşturulduğundan elle yönetilmeleri gerekmez.

## Yardımcı dışa aktarımlar

Yola göre içe aktarma yapıldığında aşağıdaki derleme yardımcı arayüzleri de sunulur:

- `@webc.site/site/conf.js` içindeki `confLoad(options)`: `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` ve `importmap` parametrelerini alır ve normalize edilmiş site yapılandırmasını döndürür.
- `@webc.site/site/dev.js` varsayılan olarak geliştirme sunucusunu başlatma işlevini dışa aktarır; `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port` ve `host` parametrelerini alır.
- `@webc.site/site/route.js` içindeki `routeScan(conf)`: `{ comp_li, lang_li, page_li }` döndürür.
- `@webc.site/site/public.js` içindeki `publicCopy({ public_dir, out_dir, worker_file })` genel dosyaları kopyalar ve Service Worker'ı oluşturur; `faviconWatch(conf, cache_dir, reload)` ise simge kaynak dosyalarını izler.
- `@webc.site/site/history.js` içindeki `historyRead(csv_path)` sayfa geçmişini okur; `historySync(csv_path, item_li, cwd, now_iso?)` ise geçmişi birleştirir ve yazar.
- [Komut satırı aracı](https://www.npmjs.com/package/@webc.site/cli) çeviri ve bileşen yayınlama geri aramaları için yapılandırılmıştır.
