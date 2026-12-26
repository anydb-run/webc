# @webc.site/cli

`webc` komut satırı aracı; bileşen iskeleti üretimi, sıcak yenileme ile hata ayıklama, iki aşamalı bağımsız Web bileşeni derlemesi, Git ve göreli yol sembolik bağlantısı tabanlı bileşen senkronizasyonu, çok dilli çeviri derlemesi ve statik gösterim sitesi derlemesi işlerinden sorumludur.

Her bir alt komut aynı zamanda bir modül olarak yol üzerinden dışa aktarılır ve Node veya Bun betiklerinde programatik olarak çağrılabilir.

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
# Birinci adım: ui/ dizinini okunabilir, göreceli yollu ve sıfır npm bağımlılığı olan indirilebilir bir bileşene derleyin (dist/dl)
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

# Bağımsız gösterim sitesi oluşturun (aynı anda /c/ çevrimiçi bileşen paketini ve bileşen bazlı tembel yüklemeli gösterim dil paketlerini dışa aktarır); yerel önizleme başlatılabilir
webc site --preview
```

## Komut satırı parametreleri

### `new <name>`

İlk harf iskelet türünü belirler. Mevcut dizinler üzerine yazılmaz.

- `webc new motionCurve` alt deve sırtı adlandırması kullanarak saf betik giriş noktası `_.js` ve yayından bekletilen `i18n/<from>/README.md` oluşturur.
- `webc new Alert` üst deve sırtı adlandırması kullanarak bileşen giriş noktası, stiller, açıklama belgesi, bileşen sözlüğü ve bağımsız gösterim oluşturur.

- `<name>`: Zorunlu konum parametresi, bileşen adı
- `--ui-dir`: Bileşen kütüphanesinin kök dizini, varsayılan `ui`
- `--from`: Kaynak dil kodu, varsayılan `zh`
- `--cat`: `site/compGroup.js` dosyasına yazılacak kategori adı (lowerCamelCase varsayılan olarak `cat_js` altında sınıflandırılır)

### `check`

Tek seferde stil birim denetimi, depo statik kural guard'ı, `ext/webc` sembolik bağlantı doğrulaması (varsa üst dizin `../webc/ui` üzerinden kontrol edilir) ve `knip` çalıştırılır. Hata durumunda sıfır olmayan bir çıkış koduyla sona erer.

### `dev [comp]`

Tek bileşenli izole hata ayıklama veya gösterim sitesi geliştirme sunucusunu başlatın.

- `[comp]`: İsteğe bağlı bileşen adı; belirtilmezse tüm site gösterim hizmeti başlatılır
- `--ui-dir`: Bileşen kütüphanesinin kök dizini, varsayılan `ui`
- `--site-dir`: Gösterim sitesi kaynak kodu dizini, varsayılan `site`
- `--conf, -c`: Site yapılandırma dosyasının yolu; varsayılan olarak `<site-dir>/site.nt` okunur
- `--from`: Kaynak dil kodu, varsayılan `zh`
- `--port`: Web hata ayıklama bağlantı noktası, varsayılan `3000`
- `--host`: Dinleme ana makine adresi, varsayılan `127.0.0.1`

### `dl`

Birinci adım derlemesi: Bileşen dizinini okunabilir, sıfır npm bağımlılığı olan bağımsız bir ESM dizinine derleyin (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, ortak çalışma zamanı `_/` ve `manifest.json`).

- `--ui-dir`: Bileşen kütüphanesinin kök dizini, varsayılan `ui`
- `--from`: Kaynak dil kodu, varsayılan `zh`
- `--out`: Çıktı dizini, varsayılan `dist/dl`
- `--tran`: Derlemeden önce `tran` artımlı çevirisini çalıştırın, varsayılan `false`

### `pub`

İkinci adım derlemesi: Yalnızca `dl` çıktı dizinini okuyun; kök dizinde sıkıştırılmış `<Comp>.js` (satır içi CSS, `svg/<hash>.js` ayrıştırma ve gereksiz kopyaları temizleme, tek bileşen dizini `i18n/<Comp>/<lang>.js`) ile `dl/` alt dizinini içeren iki katmanlı bir dağıtım paketi oluşturun.

- `--dl`: Birinci adım derleme sonuç dizini, varsayılan `dist/dl`
- `--out`: Dağıtım paketi çıktı dizini, varsayılan `dist/pub`
- `--name`: Oluşturulan `package.json` paket adı, varsayılan `@webc.site/ui`
- `--ver`: Paket sürüm numarasını belirtin; belirtilmezse mevcut çalışma dizinindeki `package.json` okunur veya `0.1.0` sürümüne geri dönülür

### `add [comp..]`

Ana proje üst dizininde `webc` deposu otomatik olarak klonlanır veya hızlı ileri alarak çekilir (varsayılan `../webc`); proje kaynak kodu ve `site.nt` içinde etkinleştirilen yerleşik görünümler tarandıktan sonra gerekli bileşenler ve geçirgen bağımlılıkları göreli yollarla `ext/webc` dizinine sembolik bağlantı olarak eklenir. Çalışma alanında taahhüt edilmemiş değişiklikler varsa veya sistem çevrimdışıysa yerel kopya korunur ve sembolik bağlantı senkronizasyonu devam eder.

- `[comp..]`: isteğe bağlı konumsal argüman; belirtilmediğinde proje referansları otomatik olarak taranır, belirtildiğinde verilen bileşen ve geçirgen bağımlılıkları için sembolik bağlantılar oluşturulur
- `--ext, --out`: hedef dış bileşen dizini, varsayılan `ext/webc`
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
- `page`, tüm `page/` dizinini site kök dizinine dağıtır. Sunucu, `/zh/doc/dev` yolunu `/zh/doc/dev.html` adresine eşleştirmelidir. Site içi geçişler JSON dosyalarını ihtiyaç halinde yükler. 404, RSS, site haritası, simgeler ve `/c/` bileşen paketi korunmalıdır.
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
- `page` içinde `cdn_out` ayarlayarak ayrı bir varlık çıktı dizini belirleyebilirsiniz. Çıkıt dizinleri çalışma dizinine göre çözümlenir ve derleme sırasında temizlenir; lütfen özel bir dizin kullanın.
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

Dizin içindeki tüm bileşen terimlerini tarayın ve geliştirme modunda bileşen modülüne göre veya üretim modunda içerik karmasına göre birleştirilmiş dil paketleri oluşturun.

- `--dir`: Taranacak dizin dizisi, varsayılan `['ui']`
- `--from`: Geri dönülecek kaynak dil kodu, varsayılan `zh`
- `--mode`: Derleme modu; `prod` ve `dev` desteklenir, varsayılan `prod`
- `--suffix`: Üretim paketi dosya adı soneki; boş karakter dizisi olarak ayarlandığında ham karmalı adlar üretilir, varsayılan `.js`
- `--out`: Yerel çıktı dizini, varsayılan `dist/i18n`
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

## Programlama arayüzü

Alt komut modülleri `@webc.site/cli/cmd/` dizininde yer alır. Varsayılan olarak dışa aktarılan fonksiyonlar bir seçenek nesnesini veya konuma göre aktarılan parametreleri kabul eder; parametre adları, ilgili komut satırı seçeneklerinin alt çizgili küçük harf biçimidir.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')` bileşen dizinini oluşturur ve mutlak yolunu döndürür.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, cache_dir, port, host })`; varsayılan olarak `comp` boş, `port` `3000`, `host` `127.0.0.1`'dir. `{ web, url }` döndürür; tüm site modunda normalleştirilmiş `conf` da dahildir.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })` varsayılan olarak `dist/dl` dizinine çıktı verir ve `{ out_dir, comp_li, manifest }` döndürür.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })` varsayılan olarak `dist/dl` dizininden okur, `dist/pub` dizinine çıktı verir; paket adı `@webc.site/ui` olur. `{ out_dir, name, version, comp_li }` döndürür.
- `cmd/add.js`: `add(name_li = [], { cwd, ext, from, repo, site_dir, pull, spawnFn })`, üst dizindeki `webc` deposunu klonlar veya çeker, bileşenleri ve geçirgen bağımlılıkları göreli yollarla sembolik bağlantı olarak ekler; `{ created, skipped, repo, action }` döndürür. Ayrıca `addCheck(cwd, ext_dir, from)`, `addPrune(cwd, ext_dir, from, site_dir)` ile durum sabitleri `ST_OK`, `ST_WRONG`, `ST_REAL`, `ST_BROKEN` dışa aktarılır.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })` varsayılan olarak `['ui']` dizinini tarar, mod `prod`, çıktı `dist/i18n` olarak ayarlanır. `{ manifest, lang_map, asset_li, diag_li }` döndürür.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. `clear` doğruysa `{ cleared }` döndürür; aksi takdirde SDK çeviri sonuçlarını döndürür. `on_progress(ev)` ilerleme olaylarını alır; olay alanları arasında `kind`, `done`, `total`, `hit`, `fail`, `out` ve `msg` bulunur. Modül ayrıca ilerleme işleyicisi döndüren `progressRender(plain, out)` fonksiyonunu da dışa aktarır.
- `cmd/site.js`: `site(cwd)`, yapılandırılmış çeviri geri çağırma fonksiyonu ve bileşen yayınlama geri çağırma fonksiyonu ile birlikte bir site oluşturma görevi döndürür; zincirleme yöntemlerle yapılandırılmaya devam edilebilir ve `build()` çağrılarak çalıştırılabilir.

Seçenek varsayılanları `@webc.site/cli/const.js` içinde merkezi olarak toplanır; bunlar `DEFAULT_UI_DIR`, `DEFAULT_SITE_DIR`, `DEFAULT_EXT_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_PKG`, `DEFAULT_WEBC_REPO`, `DEFAULT_SUFFIX` ve `DEFAULT_RETRY`'yi kapsar.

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
