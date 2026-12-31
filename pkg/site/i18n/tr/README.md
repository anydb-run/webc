# Site Oluşturma Arayüzü

Markdown belgelerini ve bileşen demoslarını çok dilli statik bir siteye veya çevrimdışı uygulamaya derleyin. Çevrimiçi site, önceden oluşturulmuş sayfalar, gereksinime göre yüklenen etkileşimli bileşenler, model-okunabilir bir doküman dizini ve sıkıştırılmış site haritaları sunar.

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
- `setUiDir(dir)` bileşen dizinini belirtir; varsayılan olarak `ui`'dir.
- `setFromLang(lang)` kaynak dili belirtir; belirtilmezse yapılandırmadaki `from` veya `zh` kullanılır.
- `setMode(mode)` `page`, `app` veya `s3` modundan birini seçer, varsayılan `page`.
- `setOut(dir)`, `page` ve `app` için çıkış kök dizinini ayarlar. Derleme sırasında aynı seviyedeki geçici dizine yazar; sayfalar, kaynaklar ve bileşen paketleri tamamlandıktan sonra `<out>/<mode>` değiştirilir. Bağımsız kaynak dizinleri birlikte değiştirilir, değişiklik başarısız olursa geri alınır. S3 modu çıkış dizinini oluşturmaz veya temizlemez.
- `setCacheDir(dir)` önbellek kök dizinini belirtir, varsayılan `.cache/webc-site`.
- `setImportmap(enable = true)` Yapılandırmadaki içe aktarma eşlemesinin kullanılıp kullanılmayacağını kontrol eder; varsayılan olarak etkindir.
- `setExtensionless(enable)` Statik kaynak uzantılarının atlanıp atlanmayacağını kontrol eder; atlandığında yapılandırmadaki değer kullanılır, `s3` varsayılan olarak atlar.
- `setTran(enable)` derlemeden önce çeviri geri çağırmasının çalıştırılıp çalıştırılmayacağını kontrol eder. S3 modu çeviriyi varsayılan olarak atlar; diğer modlar yapılandırmadaki `tran` değerini okur.
- `setWriteHistory(enable = true)` sayfa geçmişinin yazılıp yazılmayacağını kontrol eder. S3 modu her zaman geçmişe salt okunur erişir.

### Statik kaynaklar

- `setCdnOut(dir)` yerel derleme için varlık çıkış dizinini ayarlar.
- `setCdnPrefix(prefix)` Kaynak adresi ön ekini ayarlar; sonda eğik çizgi eksikse tamamlanır.
- `setSuffix(suffix)` Ortak bir uzantı belirtir; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` ve `setBinSuffix` ilgili kaynak türlerini ayrı ayrı geçersiz kılar.
- `setEmit(emit)` statik varlık yazımını özelleştirir. Geri çağırma `(buf, kind, ext, hash)` parametrelerini alır ve varlık anahtarını döndürür. Markdown anahtarları `.md` uzantısını korumalıdır.
- `setS3Hooks(false)`, dış yayıncının iki nesne grubunu devralmasını sağlar ve yapılandırmadaki yayınlama geri çağırmasını atlar.
- `setConcurrency(n = 16)`, özel kaynak yazma geri çağırmasının eş zamanlılık sayısını sınırlar. Yerleşik bellek ve disk yazma işlemleri doğrudan çalıştırılır.

### Önizleme ve geri çağırmalar

- `setPreview(enable)` Derlemeden sonra yerel bir önizleme hizmeti başlatır.
- `setHost(host)` ve `setPort(port)` önizlemenin dinleme adresini ve portunu belirtir; atlandığında yapılandırmadaki `preview.host` ve `preview.port` kullanılır.
- `setTranslate(translate)` Çeviri işlevini kaydeder. Çeviri etkinleştirildiğinde derlemeden önce `translate(conf)` çağrılır.
- `setPublish(publish)`, bileşen yayınlama fonksiyonunu kaydeder. Yalnızca `page` bileşen görünümünü etkinleştirmiş ve resmî bileşenler varsa `publish(conf, comp_li, version, dict_map)` çağrılır. Bu görev için `conf.out_dir` alanına yazılmalıdır. `dict_map`, bileşen dizinlerine göre çözümlenmiş sözlükleri sağlar.

## Harici Yayınlama

`@webc.site/site` içinden `release` fonksiyonunu içe aktarın. `const [url, compile] = release(cwd)` ile site adresini okuyun, kaynak alan adını eşleştirdikten sonra `await compile(cdn_prefix, progress)` çağırın. İsteğe bağlı `progress` parametresi aşama adını ve miktarını alır.

Her iki adım da aynı okuma işleminden elde edilen `site.nt` değerini paylaşır. Derleyici `[assets, pages, lang_li]` döndürür; yükleme işlemi çağırana aittir ve sitenin yayınlama geri çağrması atlanır.

## Derleme sonuçları

Yönlendirme, demo ve sözlükler aynı yayınlama kapsamını paylaşır. Tanıtım sitesi resmi bileşenler ve site giriş noktası üzerinden tarama yapar; iş sitesi yalnızca site referansları boyunca bileşenleri toplar. Taslağa doğrudan veya dolaylı yapılan referans, bağımlılık zincirini bildirir. Sunucu taraflı işleme ve bileşen dağıtımı aynı sözlük setini yeniden kullanır. Üretim derlemesi, giriş kaynak kodunu doğrudan paketleyiciye sağlar ve betiklerle stilleri giriş bağımlılık grafiğinden okur. Yalnızca geliştirme hizmeti ve `webc gen` komutu, `site/.gen` dizinine yazar.

`page` ve `s3`, simge, statik dosya ve hizmet iş parçacığı betiği oluşturma akışını paylaşır. Statik dosyalar yapılandırma içindeki stillerle birlikte denetlenir; taslak kaynağa işaret eden sembolik bağlantılar derlemeyi durdurur. Disk derlemesi normal statik dosyaları doğrudan kopyalar; oluşturulan simgeler yalnızca çıktı dizinine yazılır. `page` bileşen paketi, bellekteki indirme listesini ve dosyaları doğrudan kullanır. Normal iş siteleri bileşen dizini veya demo giriş noktası oluşturmaz. `app`, sayfa verilerini dil dil serileştirir ve paketleme tamamlandıktan sonra bu verileri parametre olarak çevrimdışı betiğe yazar; böylece paketleyicinin tüm site sayfa verilerini ayrıştırması engellenir.

`await job.build()` bu derlemenin özetini döndürür:

- `mode`: Mevcut derleme modu.
- `page` ve `app`, `out_dir` ve `cdn_out_dir` değerlerini döndürür.
- S3 modu `s3: [assets, pages]` döndürür. Bunlar sırasıyla bağımsız kaynak alan adı ve ana siteye karşılık gelir ve nesne anahtarı altında `[Buffer, MIME türü, tam özet?]` olarak kaydedilir. Dahili kaynak yazıcı, yayıncının yeniden kullanması için tam özet sağlar; sayfa ve özel yazma sonuçlarının özeti yayıncı tarafından hesaplanır. Ana sayfa anahtarı `index.html`'dir; dil ana sayfası ve belge anahtarları `zh` veya `zh/doc/dev` biçimindedir ve türü `text/html; charset=utf-8`'tür.
- `comp_li`: Derlemeye katılan bileşen adlarının listesi.
- `lang_li`: Dil menüsündeki sıraya göre sıralanmış bu sitenin dil listesi.
- `route_li`: Dil ön eki atılmış sayfa çıktı yollarının listesi.
- `lang_hash_li`: Her dil için `[i18n_hash, data_hash]` kaynak karma değerleri listesi.
- `cdn_prefix`, betik, veri, sözlük ve yazı tipi için ortak kaynak adres önekidir.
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

lang:
  default: en
  order:
    - en
    - zh
out: dist/site
tran: false
li:
  github: https://github.com/anydb-run/webc
  atomgit: https://atomgit.com/anydb/webc

doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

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
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` sitenin kök adresidir; `name` ve `author` sayfa meta bilgisi için kullanılır.
- `from` kaynak dili belirtir. Derleyici, o dilin dizininden sayfaları keşfeder, yayın durumunu okur ve orijinal metnin değiştirilme zamanını kaydeder.
- `lang.default`, ziyaretçinin eşleşen bir dili olmadığında kullanılacak dili belirtir; varsayılanı `en`'dir ve site dil listesinde yer almalıdır. Dil öneki taşımayan bir sayfaya erişildiğinde sırasıyla kayıtlı tercih, tarayıcı dili ve `lang.default` uygulanır.
- `lang.order`, listedeki sıraya göre öne alınan dilleri belirtir. Yukarıdaki örnekte İngilizce ve Sadeleştirtilmiş Çince öne alınmıştır; aynı dil yalnızca bir kez belirtilebilir, etkinleştirilmemiş diller atlanır.
- Kalan diller yerleşik sıraya, özel diller kodlarına göre en sonda sıralanır. `lang.order` atlandığında tüm diller yerleşik sırayı kullanır. Derleyici sıralanmış `LANG_LI`'ni doğrudan üretir; sıralama `lang.default`'ı değiştirmez.
- `out` çıktı kök dizinini belirtir.
- `li` Üst çubuktaki harici bağlantıları yazma sırasına göre yapılandırır. Anahtar adları küçük harfle başlar ve küçük harfler, rakamlar, tireler ve alt çizgiler içerebilir; bunlar [LinkMenu](https://webc.site/zh/ui/LinkMenu) bileşeninin simge sınıf adlarına karşılık gelir. Değer, tam bir HTTP veya HTTPS adresi olmalıdır. Boş bırakıldığında giriş gizlenir; yalnızca bir öğe varsa bağlantı doğrudan açılır.
- Şablon, sözlük, giriş noktası ve geçmiş kayıtları sırasıyla site dizini altındaki `pug/`, `i18n/`, `entry/`, `history.csv` konumundadır.
- `doc_comp`, Markdown belgelerde kullanılan bileşenleri belirtir; varsayılan değerler `Code`, `H1`, `Md` ve `O`'tur.
- `css` genel stil sayfası listesidir; `app` modunda yoksayılır.
- `math.font` formüllerin yüklendiği sayfalar için yazı tipi stil sayfasını belirtir; `md` belge bağlantılarını, içindekiler tablosunu, resimlerin temel adresini ve harici bağlantıların yeni pencerede açılma davranışını kontrol eder.
- `favicon` site simgesi kaynak dosyasını, arka plan rengini, boşlukları, adını ve tema rengini kontrol eder; `app` modunda simge oluşturulmaz.
- `preview.host` ve `preview.port` önizleme hizmetinin varsayılan değerleridir.
- 404 sayfaları varsayılan olarak yerleşik `pug/404.pug` ve `view/http404.js` ile oluşturulur; bunlar yerel `site/pug/404.pug` veya `site/view/http404.js` ile üstü yazılabilir. Ayrıca `site.nt` içinde `not_found: false` ayarlanarak bu özellik kapatılabilir.

### Hedef yapılandırma ve yayınlama

`page`, `app`, `s3` bölümleri ilgili modun yapılandırmasını sırasıyla ezer; site dizinindeki `publish.js`, `{ page, app, s3 }` nesnesini varsayılan olarak dışa aktarır ve ilgili hedef yapılandırmayla birleştirilir.

- `prefix` statik kaynak adreslerinin ön ekini ayarlar; `page` için varsayılan `/a/` iken `s3` için siteyle aynı kaynak kökenine ait olmayan bir adres ayarlanmalıdır.
- `cdn_out` yerel varlık dizinini ayarlar, yalnızca yerel çıktıda kullanılır. `suffix` varlık uzantısını ayarlar. Markdown her zaman `.md` uzantısını korur.
- `extensionless` kaynak uzantılarının atlanıp atlanmayacağını kontrol eder.
- `importmap` harici bağımlılıkların eşlemesini ayarlar. Hem adların hem de adreslerin ya `/` ile bitmesi ya da hiç `/` içermemesi gerekir. `app` modunda tüm bağımlılıkların önceden paketlenmesi zorunludur; içe aktarma eşlemeleri korunamaz.
- `publish.js` içinde `s3.publish(assets, pages)` olarak yapılandırılır. Derleyici, bellekte eksiksiz envanteri toplar ve yayınlama geri çağırmasının tamamlanmasını bekler. Her iki nesne grubu da anahtar olarak yol, değer olarak `[Buffer, MIME türü]` kullanır. Geri çağırma yapılandırılmamışsa yalnızca derleme yapılır.
- S3, HTML'yi dile göre oluşturur ve sıkıştırır. Çok dilli bağlantılar site haritasına yazılır.
- İlk ekran grafiği [wait.svg](../../src/svg/wait.svg) dosyasında tutulur. Derleme sırasında yalnızca bir SVG satır içine dahil edilir; `.W:before` ve `.W:after` aynı `data:` adresini paylaştığından ek resim isteği gerekmez. Farklı hızlarda dönen iki halka, iç kenarda bir akış hissi yaratır. Grafikte yapılan değişiklikler, onu kullanan tüm HTML öğelerini etkiler.
- Sabit giriş noktası `/B.js` önce aktarım eşlemelerini kaydeder, ardından stil ve modül betiklerini eş zamanlı olarak yükler. Tüm istekler tamamlandıktan sonra `body` öğesinden `W` sınıfı kaldırılır. Sistem, dinamik efektlerin azaltılması durumunda grafiği sabitler; betikler devre dışı bırakıldığında ise doğrudan statik metni görüntüler.
- Yayınlama sırasında nesne türüne göre `Content-Type` ayarlayın. Önce hash kaynaklarını yükleyin. İlk bağlantıda önce `B.js` dosyasını, ardından normal sayfaları ve ana sayfayı yazın. Sonraki yayınlamalarda ana sayfadan sonra `B.js` dosyasına geçiş yapın. `/B.js` için `Cache-Control: no-store` ayarlayın ve CDN ile servis iş parçacıklarının önbelleği atlamasını sağlayın.
- `webc site s3 --preview`, sayfaları ve statik kaynakları doğrudan bellekten sağlar ve yayınlama geri çağırmasını atlar. Kök yol dışındaki, sonda eğik çizgi içeren adresler, sonda eğik çizgisi olmayan adrese 301 ile yönlendirilir ve sorgu parametreleri korunur.

### Gezinme ve yönlendirme

Site içi geçişlerde gereken yan çubuk rota belirlemesine göre seçilir; ana içerik ve yan çubuk paralel olarak okunur. Aynı adrese ait yan çubuk ve arama istekleri ortak bir istek üzerinden paylaşılır; istek, son okuyucu ayrıldıktan sonra sonlandırılır. Çevrimdışı uygulamalar ise doğrudan gömülü verileri okur.

`nav` ve `route` her ikisi de çıktı yolu `out`'a göre anahtarlanır; `nav` içindeki öğeler yazım sırasına göre üst çubukta görünür, vurgu eşleştirmesi `out`'ın statik ön ekini alır (ör. `doc/{path}`, `doc` ve `doc/*` ile eşleşir). Yer tutucu içeren `nav` öğeleri için `href` açıkça belirtilmelidir (ör. `href: doc`).

Her öğe için desteklenen alanlar şunlardır:

- `i18n`: Yalnızca `nav` tarafından kullanılır; çeviri anahtarına karşılık gelir, varsayılan olarak `out` alınır.
- `href`: Yalnızca `nav` tarafından kullanılır; gezinme bağlantısının hedef çıktı yolu, varsayılan olarak `out` alınır.
- `src`: Kaynak dosya şablonu; `{lang}`, `{name}` ve `{path}` desteklenir. Atlanırsa yalnızca çıkışa sahip sanal bir sayfa olarak kabul edilir.
- `view`: Oluşturulacak görünüm adı; varsayılan `doc`'tur.
- `ignore`: Yoksayılacak dosya adları veya göreceli yollar listesi.
- `rss`: `true` olarak ayarlandığında varsayılan RSS beslemesine eklenir; kanal adı da belirtilebilir.
- `back`: Geri dönme hedefi; `out`, çeviri anahtarı `i18n` ve `mode` (`all` veya `mob`) içerir.
- `href_base`, `dir_base` ve `img_base`: Belge bağlantılarının, içindekiler tablosunun ve resimlerin temel adreslerini geçersiz kılar.
- `ext_blank`: Harici bağlantıların yeni bir pencerede açılıp açılmayacağını geçersiz kılar.

Doküman rotaları için standart olarak `doc/{path}` ve `href: doc` kullanılır:

- `README.md` dosyası dizin rotasına dahildir (kök dizindeki `README.md` `doc` olarak, alt dizindeki `<dir>/README.md` `doc/<dir>` olarak çıkarılır).
- Site, `{lang}` içeren bir `doc/*` rotası tanımladıysa, `<doc_root>/index.nt` içinde boş olmayan bir kenar çubuğu sıralaması beyan edilmelidir (düz liste veya iç içe geçmiş harita desteklenir; öğeler `.md` ekini atlayabilir). Eksik veya boş olması durumunda derleme doğrudan durdurulur.
- `index.nt` içinde `README` atlanırsa bile, doküman ana sayfası `doc` her zaman en başta sabitlenir; listede yer almayan sayfalar yol alfabe sırasına göre sona eklenir.
- Alt dizindeki `name.md` dosyası, frontmatter kaldırıldıktan sonra yalnızca bir birinci düzey başlık (`# Başlık`) içeriyorsa, o dizinin grup etiketi olarak kullanılır ve bağımsız bir sayfa oluşturulmaz; çeviri eksikse kaynak dildeki başlığa geri dönülür. Gövde içeriği içeren `name.md` dosyaları hâlâ sıradan sayfa olarak işlenir.

Sayfalar, çıkış yoluna göre kararlı sıralamaya tabi tutulur; aynı çıkış için yalnızca ilk eşleşen kaynak korunur.

- Yayınlama sırasında kaynak dosya başlığındaki `publish: false`, ilgili yönlendirmeyi, bileşeni, sözlüğü ve çok dilli endeksi hariç tutar. Resmî bir bileşen veya demosu taslak içeriğe doğrudan ya da dolaylı olarak başvurduğunda derleme bağımlılık zincirini listeler ve durdurulur.
- Yayımlanmış bir sayfanın çevirisi eksik, boş veya ayrı olarak taslak işaretliyse derleme hataları toplar ve mevcut yayınlama dizinini korur. Sözlükte eksik terimler de yayınlamayı engeller.
- Geliştirme modu (`webc dev`): `publish: false` olarak işaretlenmiş sayfalar ve bileşenler yine de özet, gövde ve demo gösterir; kart ve başlıkta «Yayınlanmamış» etiketi eklenir, ancak `llms.txt`, `sitemap.xml` ve RSS'e dahil edilmez. Eksik çeviri, mevcut dillerin görüntülenmesini etkilemez; çevrilmemiş belge veya blog dil yollarına erişim 404 döndürür.

## Çok Dilli Dizin

`site.nt` dosyasında `url` alanını resmî sitenin tam adresi olarak belirleyin, örneğin `https://webc.site`. `page` ve `s3` her ikisi de ana sitede dil endeksini ve site haritasını yayınlar. Geliştirme sunucusu `page` yolunu kullanır. Çevrimdışı uygulama yalnızca `index.html` ve `app.js` çıktısı verir.

- `/llms.txt`, dil bazında dizin girişlerini listeler; varsayılan erişim dili ilk sırada yer alır.
- `/zh/llms.txt`, belgelere, bloga ve bileşenlere göre gruplandırır; başlıkları, özetleri ve Markdown adreslerini listeler. Diğer dillerde `zh` ilgili dil koduyla değiştirilir.
- `/sitemap.xml`, arama motorlarına gönderilen genel dizindir. Her dil, `/zh/sitemap.xml.gz` gibi bir dosyadan başlar; 50.000 adresten veya sıkıştırılmamış hâliyle 50 MiB'den aşılırsa `sitemap-2.xml.gz` gibi parçalar oluşturulmaya devam edilir. Dağıtımda gzip dosyaları olduğu gibi sunulur, tekrar sıkıştırılmamasına dikkat edilir.
- Her site haritası kaydı yalnızca canonical sayfa adresini içerir, kullanılabilir çevirileri ve `lang.default`'a işaret eden `x-default` alanını listeler. Özgün metnin geçmiş kaydı varsa `lastmod` alanı yazılır; çevirilerin bağımsız bir değişiklik kaydı bulunmadığından bu alan atlanır.

### Markdown Gövdesi

Yalnızca kaynak dosyası içeren sayfaların gövdesi dışa aktarılır. Derleme, üst bilgi meta verilerini kaldırır; depo dosyaları ve görseller `md` için temel adresi yeniden kullanır.

- `page`, `/zh/index.md`, `/zh/doc/dev.md` gibi dosyaları doğrudan sunar. Gövdeler bu yollar üzerinden birbirine bağlantı verebilir.
- S3 modu, metni kaynak kümesinde `<hash>.md` anahtar adıyla ve `text/markdown; charset=utf-8` türüyle saklar. Derleyici, önce metin adresini belirler, ardından bu adresi referanslayan sayfaları ve endeksi oluşturur.
- `s3` modunda gövdedeki belge çapraz bağlantıları ilgili dilin web sayfasına yönlendirilir; böylece iki belgenin dosya adları birbirine bağımlı olmaz. Web sayfası geçerli sürümün Markdown adresini sunar.

İlk ekran ve sonraki gezinme işlemleri, görünüm numarasına göre ortak modül yükleme görevleri paylaşır. Makaleler arasında geçişte, zaten yüklü olan görünüm kodu yeniden kullanılır; sayfa içeriği ve bağlama durumu hâlâ geçerli sayfa tarafından yönetilir. Yükleme başarısız olursa, sonraki gezinme işlemi modülü yeniden ister.

Web sayfaları, `rel="describedby"` ile dil dizinine, `rel="alternate" type="text/markdown"` ile gövde metnine işaret eder. Sayfa veya dil değişiminde resmî adres, dil karşılıklı bağlantıları, paylaşım özeti ve yapılandırılmış veriler senkron olarak güncellenir. 404 sayfası `noindex` olarak işaretlenir.

Biçim referansları: [llms.txt önerisi](https://llmstxt.org/), [Site Haritası Protokolü](https://www.sitemaps.org/protocol.html) ve [Google Çok Dilli Sayfa Rehberi](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Genel dosyalar

Proje kök dizinindeki `public/`, sitenin kök yoluna karşılık gelir. Geliştirme sırasında dosyaları Rsbuild sağlar; `page` bunları çıkış dizinine kopyalar, S3 modu bunları ana site nesne kümesine okur. Çevrimdışı uygulama bu dosyaları içermez.

- Site simgesi, site dizinindeki `logo.svg` dosyasını okur. Yerel derleme kaynak dosyayı `public/favicon.svg` olarak kopyalar. S3 modu bellekte aynı adla nesne üretir. Her iki mod da `favicon.ico`, PNG ve uygulama manifestosu üretir. Tarayıcı sekme simgesini `/favicon.ico` adresinden okur.
- Geliştirme sunucusu rotaları tararken yalnızca kaynak metni okur; sayfalara, dizinlere veya dizine erişildiğinde ilgili dildeki çeviri metinler okunur. Hem çeviriler hem de eksik çeviri sonuçları bir sonraki taramaya kadar önbelleğe alınır. Yayınlama öncesinde tüm sayfaların çevirileri yine kontrol edilir.
- Geliştirme sunucusu, site, bileşen ve eklenti dizinlerinde kısa süre içinde yapılan kaydetme işlemlerini tek bir taramada birleştirir. Tarama işlemleri sırayla yürütülür ve başarıyla tamamlanınca rota değiştirilir. Yapılandırma hatalıysa mevcut sayfa korunur; düzeltildikten sonra yeniden kaydedilerek deneme yapılabilir.
- Geliştirme sunucusu simge kaynak dosyalarını izler. Dosya kaydedildiğinde simgeler otomatik olarak yeniden oluşturulur ve sayfanın yenilenmesi için bildirim gönderilir. SVG geçici olarak ayrıştırılamazsa önceki simge sürümü korunur ve hata düzeltildikten sonra güncelleme devam eder.
- Uygulama manifestosu, 192 ve 512 piksel boyutları için sırasıyla şeffaf ve kırpılabilir simgeler sunar. Kırpılabilir simgeler ve Apple dokunmatik simgeleri için arka plan rengi olarak `favicon.bg` kullanılır. `favicon.pad`, 64 birimlik tuvalde tek taraflı boşluğu belirtir ve varsayılan değeri 12'dir. Kırpılabilir simgeler en az 14 boşluk bırakmalıdır; böylece kare desenin dört köşesi de [dairesel güvenlik alanı](https://www.w3.org/TR/appmanifest/#icon-masks) içinde kalır.
- Simge kaynak dosyalarını, site yapılandırmasını ve elle yönetilen genel dosyaları gönderin. `public/` altında otomatik olarak oluşturulan simgeler ve uygulama manifestosu gönderilmemelidir; dosya adları için projenin kök dizinindeki `.gitignore` dosyasına bakın.
- İlk başlatmada eksik `robots.txt` dosyası oluşturulur ve sonrasında elle yapılan değişiklikler korunur. Alan adı değiştirildiğinde içindeki site haritası adresi de senkronize olarak güncellenmelidir.
- Alan adı doğrulama dosyaları `public/` klasörüne konulabilir. Site haritası ve RSS, yönlendirmelere göre oluşturulduğundan elle yönetilmeleri gerekmez.

## Yardımcı dışa aktarımlar

Yola göre içe aktarma yapıldığında aşağıdaki derleme yardımcı arayüzleri de sunulur:

- `@webc.site/site/conf.js`'in `confLoad(options)` fonksiyonu: Parametreler arasında `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, `importmap` bulunur; normalize edilmiş site yapılandırmasını döndürür.
- `@webc.site/site/dev.js` varsayılan olarak geliştirme sunucusu başlatma fonksiyonunu dışa aktarır; parametreler arasında `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port`, `host` bulunur.
- `@webc.site/site/route.js` dosyasındaki `routeScan(conf)` fonksiyonu: `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }` döndürür. Kaynak dosyası olan sayfaların ana içeriği `page.source.text(lang)` aracılığıyla okunur. Eskiden `text.get(lang)` çağrılan yerler bu fonksiyonla değiştirilir; çevirinin olup olmadığını kontrol ederken `undefined` ile karşılaştırma yapılır.
- [Komut satırı aracı](https://www.npmjs.com/package/@webc.site/cli) çeviri ve bileşen yayınlama geri aramaları için yapılandırılmıştır.
