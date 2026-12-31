# @webc.site/cli

`webc` komut satırı aracı; bileşen iskeleti üretimi, sıcak yenileme ile hata ayıklama, iki aşamalı bağımsız Web bileşeni derlemesi, Git ve göreli yol sembolik bağlantısı tabanlı bileşen senkronizasyonu, çok dilli çeviri derlemesi ve statik gösterim sitesi derlemesi işlerinden sorumludur.

Derleme betiği, site arayüzünü `@webc.site/site` aracılığıyla kullanır. Proje denetim yapılandırması `@webc.site/cli/knip.js` dosyasından aktarılır.

## Kurulum

Global komut satırı aracını kurun ([Bun](https://bun.sh/) önceden kurulmalıdır):

```sh
bun i -g @webc.site/cli
```

## Kullanım

Bir bileşen oluşturun ve önizleyin veya tüm gösterim sitesini başlatın:

```sh
# ui/Alert altında bileşen, stil, terim ve gösterim şablonu oluşturun
webc new Alert

# Tüm kütüphane gösterim sitesinin geliştirme sunucusunu başlatın
webc dev

# Tek bileşen hata ayıklama sunucusunu başlat
webc dev Copy
```

Bağımsız bileşeni iki aşamada derleyin veya üst dizindeki `webc` deposundan sembolik bağlantı bileşenini senkronize edin.

```sh
# İlk adım: ui/ dizinini okunabilir, göreceli yollu ve gerekli harici bağımlılıkları koruyan indirilebilir bileşenlere (dist/dl) derleyin
webc dl

# İkinci adım: dist/dl dizininden CDN/npm dağıtımı için sıkıştırılmış ve çevrimiçi URL import desteği sunan çıktıları oluşturun (dist/pub)
webc pub

# Üst dizinde ../webc depoyu klonlayın veya güncelleyin; proje referanslarını tarayıp bileşenleri ve geçirgen bağımlılıklarını ext/webc dizinine göreli sembolik bağlantı olarak ekleyin
webc add

# Belirli bir bileşeni açıkça sembolik bağlantı olarak ekleyin veya git pull atlayarak yerel depoyu yeniden kullanın
webc add Copy --no-pull
```

Gösterim sitesini veya dil paketini çevirin ve derleyin:

```sh
# .nt söz dizimini doğrulayın ve @i18n.site/sdk aracılığıyla artımlı çeviri gerçekleştirin
webc tran

# Yalnızca dil paketini dist/i18n konumuna derle
webc i18n

# Statik siteyi derleyin ve önizleyin
webc site --preview
```

## Komut satırı parametreleri

### Siteyi oluşturun

```sh
webc init demo --pages home,doc,blog,about
cd demo
bun install
bun run add
bun run check
bun run build
```

Yerel araç paketini `--local /path/to/webc` ile ilişkilendirin. Bileşenler aynı kaynak kodundan sembolik bağlantılarla oluşturulur; çevrimdışı durumda `bun run add --no-pull` komutunu çalıştırın. Bileşen listesi ve detay sayfaları gerekiyorsa `--pages` seçeneğine `ui` ekleyin. Yeni bileşenler varsayılan olarak taslak durumundadır; öncelikle `webc dev Alert` ile hata ayıklama yapabilirsiniz.

### `new <name>`

İlk harf iskelet türünü belirler. Mevcut dizinler üzerine yazılmaz.

- `webc new motionCurve` alt deve sırtı adlandırması kullanarak saf betik giriş noktası `_.js` ve yayından bekletilen `i18n/<from>/README.md` oluşturur.
- `webc new Alert` üst deve sırtı adlandırması kullanarak bileşen giriş noktası, stiller, açıklama belgesi, bileşen sözlüğü ve bağımsız gösterim oluşturur.

- `<name>`: Zorunlu konum parametresi, bileşen adı
- `--ui-dir`: Bileşen kütüphanesinin kök dizini, varsayılan `ui`
- `--from`: Kaynak dil; varsayılan olarak sitenin `from` ayarını kullanır, yapılandırılmamışsa `zh` kullanılır.
- `--cat`: `site/compGroup.js` dosyasına yazılacak kategori adı. Varsayılan olarak camelCase araçlar `cat_js`, PascalCase bileşenler `cat_ui` kategorisine atanır. `.api` adaptörleri aynı ada sahip bileşeni takip eder.

### `check`

`webc check` ve commit hook'ları; stil birimleri, kod standartları, bileşen bağımlılıkları, sembolik bağlantılar ve Knip denetimlerini ortak kullanır. Bileşen gösterim sitesi, herkese açık bileşenlerin ve demo örneklerinin taslaklara bağımlı olup olmadığını kontrol eder. Yeni bileşen oluşturulurken ve denetlenirken `site/compGroup.js` içindeki `GROUP_LI` dizisi okunur; yorumlardaki adlar kayıtlı sayılmaz.

- `import-cycle`, statik içe aktarmalar ve yeniden dışa aktarmalarla oluşan kapalı döngüleri listeler. Dinamik içe aktarmalar, `require` çağrıları ve kaynağına veya adresine göre okunan varlıklar bu denetime dahil edilmez.
- `import-layer`, katmanlar arası referansları belirtir. Bileşenler siteyi, arka ucu veya derleme araçlarını referans alamaz; site doğrudan arka ucu referans alamaz; araç paketleri site projelerini veya arka ucu referans alamaz. Dinamik içe aktarmalar da bu sınırlara uyar.

Projenin kök dizinindeki `knip.config.js`, paylaşılan yapılandırmayı `@webc.site/cli/knip.js` dosyasından içe aktarır. `siteKnip(import.meta.dirname)` ile fiilen mevcut derleme girişleri ve rota etkinleştirilmiş görünümler kaydedilir. Knip, `package.json` içindeki `bun test` komutu aracılığıyla testleri tanır. Bileşen gösterimi etkinleştirildikten sonra bileşenler ve demo girişleri ayrı modüller olarak listelenir. Yardımcı fonksiyonların hâlâ fiili bir çağırıcısı olmalıdır.

### `dev [comp]`

Tek bir bileşeni izole edilmiş ortamda hata ayıklamak veya gösterim sitesi geliştirme sunucusunu başlatmak için kullanılır. `--from` belirtilmezse sitenin kaynak dili kullanılır; bağımsız bileşen kütüphaneleri varsayılan olarak `zh` dilini kullanır.

- `[comp]`: İsteğe bağlı bileşen adı; belirtilmezse tüm site gösterim hizmeti başlatılır
- `--ui-dir`: Bileşen kütüphanesinin kök dizini, varsayılan `ui`
- `--site-dir`: Gösterim sitesi kaynak kodu dizini, varsayılan `site`
- `--conf, -c`: Site yapılandırma dosyasının yolu; varsayılan olarak `<site-dir>/site.nt` okunur
- `--from`: Kaynak dil; varsayılan olarak sitenin `from` ayarını kullanır, yapılandırılmamışsa `zh` kullanılır.
- `--port`: Web hata ayıklama bağlantı noktası, varsayılan `3000`
- `--host`: Dinleme ana makine adresi, varsayılan `127.0.0.1`

### `dl`

Yayınlanma durumu, kaynak dilin `i18n/<from>/README.md` dosyasına göre belirlenir. `publish: false` olan bileşenler indirme paketine dahil edilmez. Herkese açık bir bileşen, doğrudan veya dolaylı olarak bir taslağa bağımlıysa komut, çıktı dizinini temizlemeden önce hata verir ve bağımlılık zincirini listeler.

Yayınlanabilir bileşenleri okunabilir, gerekli harici bağımlılıkları koruyan bağımsız ESM dizinlerine derleyin (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, paylaşılan çalışma zamanı `_/` ve `manifest.json`).

- `--ui-dir`: Bileşen kütüphanesinin kök dizini, varsayılan `ui`
- `--from`: Kaynak dil; varsayılan olarak sitenin `from` ayarını kullanır, yapılandırılmamışsa `zh` kullanılır.
- `--out`: Çıktı dizini, varsayılan `dist/dl`
- `--tran`: Derlemeden önce `tran` artımlı çevirisini çalıştırın, varsayılan `false`

### `pub`

İndirme paketini `dl/manifest.json` dosyasının adına ve özetine göre okuyun; manifestoda yer almayan dosyaları yoksayın. Eksik dosya, geçersiz yol veya uyuşmayan özet durumunda işlem durdurulur. Kök dizinde sıkıştırılmış `<Comp>.js` (satır içi CSS, `svg/<hash>.js` dosyalarının birleştirilip ayrıştırılması ve tek bileşenli dizinlerdeki `i18n/<Comp>/<lang>.js` dosyaları) ile `dl/` alt dizinini içeren iki katmanlı bir yayın paketi oluşturun.

- `--dl`: Birinci adım derleme sonuç dizini, varsayılan `dist/dl`
- `--out`: Dağıtım paketi çıktı dizini, varsayılan `dist/pub`
- `--name`: Oluşturulan `package.json` paket adı, varsayılan `@webc.site/ui`
- `--ver`: Paket sürüm numarasını belirtin; belirtilmezse mevcut çalışma dizinindeki `package.json` okunur veya `0.1.0` sürümüne geri dönülür

### `add [comp..]`

Ana projenin üst dizininde `webc` deposu otomatik olarak klonlanır veya hızlı ileri alarak güncellenir (varsayılan `../webc`); proje kaynak kodu, yapılandırılmış stiller ve etkinleştirilmiş yerleşik görünümler taranır; gerekli bileşenler ve aktarılan bağımlılıkları göreceli yollarla `site.nt` içindeki `ext` dizinine sembolik bağlantı olarak oluşturulur. Sembolik bağlantıları temizlerken aynı giriş seti kullanılır. Çalışma alanında gönderilmemiş değişiklikler varsa güncelleme atlanır. Güncelleme başarısız olursa hata verilir; yerel kopyayı açıkça seçmek için `--no-pull` kullanılabilir.

- `[comp..]`: isteğe bağlı konumsal argüman; belirtilmediğinde proje referansları otomatik olarak taranır, belirtildiğinde verilen bileşen ve geçirgen bağımlılıkları için sembolik bağlantılar oluşturulur
- `--ext, --out`: Hedef dizin; sitenin `ext` ayarının üzerine yazar, yapılandırılmamışsa `ext/webc` kullanılır.
- `--from`: yerel bir `ui` dizinini doğrudan belirtir, `git clone` ve `git pull` işlemlerini atlar
- `--repo`: `webc` klonlanırken kullanılan Git depo adresi, varsayılan `https://atomgit.com/anydb/webc.git`
- `--site-dir`: etkinleştirilen yerleşik görünümleri taramak için kullanılan site yapılandırma ve giriş dizini, varsayılan `site`
- `--pull` / `--no-pull`: üst dizinde `webc` deposu zaten mevcut olduğunda `git pull` çalıştırılıp çalıştırılmayacağını belirler, varsayılan `true`
- `--list`: sembolik bağlantısı kurulmuş bileşenleri ve durumlarını listeler
- `--check`: sarkan, hatalı veya çakışan sembolik bağlantı olup olmadığını doğrular; anormallik durumunda sıfırdan farklı durum kodu ile sonlanır
- `--prune`: proje kaynak kodu veya geçirgen bağımlılıklar tarafından artık referanslanmayan sembolik bağlantıları temizler

Çok dilli kullanan bileşenler göreli içe aktarma yoluyla `$i18n/_.js` modülüne bağımlıdır. `webc dl`, bileşen giriş noktasını, girişin referans verdiği yardımcı JS modüllerini ve `default.js` içindeki `$i18n` makrosunu derler. `webc add`, bu modülü ve geçirgen bağımlılıklarını otomatik olarak bağlar; tek başına bağlamak için `webc add '$i18n'` kullanılır, CDN'e yayımlandıktan sonra `$i18n.js` dosyasına karşılık gelir.

### `site [mode]`

Oluşturma modunu seçmek için `webc site app`, `webc site page` veya `webc site s3` komutlarını kullanın. Belirtilmezse `page` modu oluşturulur. Depo içinde `webc site` yerine `bun site` kullanılabilir.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev.html
    zh/doc/dev.md
    llms.txt
    zh/llms.txt
    sitemap.xml
    zh/sitemap.xml.gz
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
```

- `app` modu mobil WebView için uygundur. Giriş noktası `#/zh/doc/dev` biçimindeki bir rota kullanılır. Sayfa verileri, gösterimler, girdiler ve kod bağımlılıklarının tümü tek bir JS dosyasına paketlenir. Stiller pakete gömülür ve sistem yazı tipleri kullanılır. İş arayüzleri yine uygulama tarafından sağlanır.
- `page`, tüm `page/` dizinini sitenin kök dizinine dağıtır. Sunucunun `/zh/doc/dev` yolunu `/zh/doc/dev.html` dosyasına eşlemesi gerekir. Site içi geçişler JSON dosyalarını isteğe bağlı olarak yükler. 404 sayfası, RSS, site haritası ve simgeler korunur. Yalnızca bileşen gösterimi etkinleştirilmiş ve yayınlanabilir bileşenler varsa `/c/` bileşen paketi oluşturulur.
- `s3` yalnızca bellek içinde oluşturulur. Kaynak alan adı, hash'li kaynakları ve `<hash>.md` metin dosyalarını sunar; ana site ise web sayfalarını, dizinleri ve site haritalarını sağlar. Kaynak alan adının, ana sitenin çapraz alan okumalarına izin vermesi gerekir. Ana sayfa `index.html` kullanır; diğer sayfalar doğrudan `zh`, `zh/doc/dev` gibi nesne anahtarlarını kullanır. Eski `/zh/` bağlantısı, sorgu parametrelerini koruyarak 301 ile `/zh` adresine yönlendirilir.

İki çevrimiçi mod da site kök dizininde [llms.txt](https://llmstxt.org/) ve `sitemap.xml` yayımlar. Model `/llms.txt` üzerinden dili seçer, ardından `/zh/llms.txt`'ten karşılık gelen Markdown gövdesini bulur. Arama motorlarının yalnızca `/sitemap.xml` göndermesi yeterlidir; bu dosya her dil için gzip parçalarını listeler. `page` gövde adresi `/zh/doc/dev.md` biçimindeyken `s3` gövde adresi `s3.prefix` ve dosya adından oluşur. Gövdelerin herkese açık okunabilir olduğundan emin olun.

Yayımlama ayarlarını `site/site.nt` dosyasına yazın; burada `url`, kanonik adresleri ve dizindeki mutlak bağlantıları oluşturmak için kullanılır.

```nt
url: https://webc.site
out: dist/site
from: zh

lang:
  default: en
  order:
    - en
    - zh

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out`, `page` ve `app` için çıktı kök dizinini belirtir. `from`, sayfaları tarama ve çeviri sırasında kullanılan kaynak dili belirtir.
- `lang.default`, ziyaretçi dili eşleşmediğinde kullanılan dil, varsayılan `en`; sitenin desteklediği bir dil olmalıdır; `lang.order`, dil menüsündeki öncelik sırasını belirler.
- Yayınlanmış sayfaların çevirisi eksik, boş veya taslak olarak işaretliyse, derleme tüm eksik öğeleri tek seferde listeler ve önceki yayınlama dizinini korur.
- `page.prefix` kaynak yolunu belirtir ve varsayılan değeri `/a/`'dır. Değer `/static/` olarak değiştirildiğinde kaynaklar `page/static/` dizinine de yazılır.
- `s3.prefix` alanına ayrı kaynak alan adını ve yolunu girin. Yayınlamadan önce örnek alan adını değiştirin. `s3.extensionless` değeri `false` olarak ayarlandığında dosya türlerinin mevcut uzantıları korunur.
- `page` komutu, kaynakların ayrı bir çıktı dizinine yönlendirilmesi için `cdn_out` ayarını destekler. Çıktı dizini, çalışma dizinine göre göreceli olarak çözülür. Özel bir dizin kullanın; derleme başarılı olduktan sonra bu dizin tamamen değiştirilecektir.
- Üst düzeyde `tran: true` ayarlamak, yerel derlemeden önce artımlı çeviri çalıştırmanızı sağlar. S3 modu yalnızca mevcut çevirileri okur.

`publish.js` ve `site.nt` aynı dizinde yer alır ve derleme sırasında yüklenir. Aşağıdaki örnek, Page'in bağımlılıkları paketlemesini ve S3'ün jsDelivr üzerinden belirli bir sürümdeki `lang` dosyasını yüklemesini sağlar. Page de aynı eşlemeyi kullanıyorsa, dışa aktarma nesnesine `page: { importmap }` ekleyin.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- `importmap` içindeki anahtarlar modüllere tam olarak eşleşebilir veya sonu `/` ile biten paket önekleriyle alt yolları eşleştirebilir. Önek eşleştirmelerinin değerleri de `/` ile bitmelidir. Eşleme belirtilmezse yerel bağımlılıklar paketlenir. App modu her zaman bağımlılıkları paketler.
- `publish.js` dosyasında `s3.publish(assets, pages)` yapılandırmasını yapın. Derleyici, tam envanteri bellekte toplar ve yayınlama geri çağırmasının tamamlanmasını bekler. Her iki nesne grubu da yolu anahtar, `[Buffer, MIME türü]` ise değer olarak kullanır. Geri çağırma yapılandırılmamışsa yalnızca derleme yapılır.
- S3, HTML'i dile göre oluşturur ve sıkıştırır. Sayfalar, sabit `/B.js` üzerinden stilleri, aktarım haritalamalarını ve iş mantığı betiklerini yükler. Çok dilli bağlantılar site haritasına yazılır.
- Yayınlama sırasında nesne türüne göre `Content-Type` ayarlayın. Önce hash kaynaklarını yükleyin. İlk bağlantıda önce `B.js` dosyasını, ardından normal sayfaları ve ana sayfayı yazın. Sonraki yayınlamalarda ana sayfadan sonra `B.js` dosyasına geçiş yapın. `/B.js` için `Cache-Control: no-store` ayarlayın ve CDN ile servis iş parçacıklarının önbelleği atlamasını sağlayın.
- `webc site s3 --preview`, sayfaları ve statik kaynakları doğrudan bellekten sunar ve yayınlama geri çağırmasını atlar. Kök yol hariç, sonunda eğik çizgi bulunan adresler, sorgu parametrelerini koruyarak eğik çizgisiz adrese 301 ile yönlendirilir.
- Kaynak adları, nihai içeriğin özetinden (hash) oluşturulur. Oluşturucu önce referans verilen dosyaları işler, ardından referansları yeniden yazar ve üst düzey dosyanın özetini hesaplar. Parçaların döngü oluşturması durumunda oluşturma başarısız olur ve referans zinciri listelenir.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` veya `-c` ile site yapılandırma dosyası belirtilir; varsayılan olarak `site/site.nt` okunur.
- `--preview` komutu, oluşturma sonrasında bir önizleme hizmeti başlatır; dinleme adresi `preview.host` ve `preview.port` ayarlarına göre belirlenir.

### `i18n`

Resmî derlemede yerel ve harici bileşenler kaynak dil ayarlarına göre filtrelenir; proje kök dizini taranırken taslaklar da aynı şekilde hariç tutulur. Taslak dizini açıkça belirtilirse hata verilir. Geliştirme sözlüğü taslakları içerebilir ancak yüklenemez. Komut çıktısı, dil ile dosya adları arasındaki eşleştirmeyi belirtir.

- `--dir`: Taranacak dizin dizisi, varsayılan `['ui']`
- `--from`: Kaynak dil; varsayılan olarak sitenin `from` ayarını kullanır, yapılandırılmamışsa `zh` kullanılır.
- `--mode`: Derleme modu; `prod`, `comp` ve `dev` desteklenir, varsayılan `prod`'dur.
- `--suffix`: Üretim paketi dosya adı soneki; boş karakter dizisi olarak ayarlandığında ham karmalı adlar üretilir, varsayılan `.js`
- `--out`: Yerel çıktı dizini; geliştirme modunda varsayılan `.cache/i18n`, diğer modlarda ise varsayılan `dist/i18n`'dir.
- `--s3`: Üretim dil paketlerini nesne depolama alanına yükleyin ve dönen bağlantıları `lang_map` dosyasına yazın, varsayılan `false`
- `--tran`: Derlemeden önce `tran` ile terim çevirisi yapın, varsayılan `false`
- `--include-demo`: `demo` dizinindeki terimleri dahil edin mi, varsayılan `false`

### `tran`

Önce [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) ile tek katmanlı `.nt` söz dizimini ve interpolasyon değişkenlerini doğrulayın, ardından [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) aracılığıyla terimleri ve dokümantasyonu çevirin.

- `--dir`: Çevrilecek dizin dizisi; boşsa ve `i18n.nt` mevcutsa yapılandırma dosyası kurallarına göre çalıştırılır
- `-c, --conf`: Görev yapılandırma dosyasının yolunu belirtin
- `--from`: Kaynak dil kodu, varsayılan `zh`
- `-t, --to`: Hedef dil kodları dizisini belirtin; virgülle ayrılmış değerler veya tekrarlanan parametreler desteklenir
- `--api-conf`: Model arayüzü yapılandırma dosyasının yolu (varsayılan olarak `I18N_API_CONF` veya sistem yapılandırma dizini `i18n.site/api.nt` okunur)
- `-j, --jobs`: Global çeviri eşzamanlılık üst sınırı
- `--theirs`: Git çakışma işaretleri bulunduğunda birleştirme tarafını öncelikli olarak kullanın, varsayılan `false`
- `--purge`: Hedef dizindeki çeviri önbelleğini temizleyin ve çıkış yapın; çeviri arayüzüne istek gönderilmez, varsayılan `false`
- `--check`: Çeviriden önce `.nt` yapısal doğrulaması yapın; `--no-check` ile atlanabilir, varsayılan `true`
- `--plain`：Çeviri ilerlemesini satır satır zorla basar, varsayılan olarak terminalde ilerleme çubuğunu otomatik yeniler, varsayılan `false`
- `--quiet`：Gerçek zamanlı çeviri ilerleme çıktısını kapatır, varsayılan `false`
- `--retry`：Bazı dosyalar başarısız olduğunda otomatik olarak tamamlanan çeviriyi yeniden deneme sayısı, varsayılan `3`

## Yapılandırma dosyaları

### Çeviri görevi yapılandırması `i18n.nt`

`webc tran` komutu çalıştırıldığında ve `--dir` belirtilmediğinde, çalışma dizininde `i18n.nt` dosyası aranır:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: Taranacak `i18n` dizini yolu veya joker karakterli desen
- `from`: Kaynak dil kodu
- `to`: Hedef dil kodları listesi; belirtilmezse desteklenen tüm dillere çeviri yapılır

Model arayüzü yapılandırması `api.nt`, terim listesi `i18n.term.nt` ve çeviri önbellek mekanizması [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) tarafından merkezi olarak yönetilir.

### Nesne depolama alanına yükleme ortam değişkenleri

`webc i18n --s3` komutu çalıştırıldığında, dil paketleri [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) aracılığıyla içerik özetine göre yüklenir. `--suffix` seçeneği, uzantılı bir nesneye mi yoksa uzantısız bir nesneye mi yazılacağını belirler.
