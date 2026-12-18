# @webc.site/cli

`webc` komut satırı aracı; bileşen iskelet üretimi, sıcak güncelleme ile hata ayıklama, iki adımlı bağımsız Web bileşeni derlemesi, sıfır npm bileşen indirme ve kurma, çok dilli çeviri derleme ve statik gösterim sitesi oluşturma işlemlerinden sorumludur.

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

`webc add api` komutunu çalıştırarak site istekleri, doğrulama kodları ve giriş açılır penceresi için varsayılan yapılandırmaları yükleyin. Başlatmaya katılan her modül kendi `default.js` dosyasını korur; yerel değişiklikler yapıldıktan sonra komut tekrar çalıştırıldığında bu değişiklikler korunur. `--force` kullanmak yerel değişikliklerin üzerine yazar. Ayrıntılar için [Tüm siteyi başlatma](https://webc.site/zh/ui/api) bölümüne bakın.

Bağımsız bileşenleri iki adımda oluşturun ve hedef dizine indirin.

```sh
# Birinci adım: ui/ dizinini okunabilir, göreceli yollu ve sıfır npm bağımlılığı olan indirilebilir bir bileşene derleyin (dist/dl)
webc dl

# İkinci adım: dist/dl dizininden CDN/npm dağıtımı için sıkıştırılmış ve çevrimiçi URL import desteği sunan çıktıları oluşturun (dist/pub)
webc pub

# Varsayılan npm CDN'sinden Copy ve bağımlı bileşenleri src/ui dizinine indirin (package.json değiştirilmez)
webc add Copy

# İsteğe bağlı olarak yalnızca belirli dilleri indirin veya kaynak/adım çıktısı dizinini özelleştirin
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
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

Belirtilen bileşen dizininde tamamen fonksiyonel bileşen iskeleti oluşturun; aynı zamanda `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` ve `demo/i18n/<from>/_.nt` dosyalarını oluşturun.

- `<name>`: Zorunlu konum parametresi, bileşen adı
- `--ui-dir`: Bileşen kütüphanesinin kök dizini, varsayılan `ui`
- `--from`: Kaynak dil kodu, varsayılan `zh`

### `dev [comp]`

Tek bileşenli izole hata ayıklama veya gösterim sitesi geliştirme sunucusunu başlatın.

- `[comp]`: İsteğe bağlı bileşen adı; belirtilmezse tüm site gösterim hizmeti başlatılır
- `--ui-dir`: Bileşen kütüphanesinin kök dizini, varsayılan `ui`
- `--site-dir`: Gösterim sitesi kaynak kodu dizini, varsayılan `site`
- `--conf, -c`: Site yapılandırma dosyasının yolu; varsayılan olarak `<site-dir>/site.nt` okunur
- `--from`: Kaynak dil kodu, varsayılan `zh`
- `--ext`: Site yönlendirme uzantısını geçersiz kılın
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

### `add <comp..>`

Birinci adım `dl` çıktısından sıfır npm bağımlılığı olan bileşenleri ve aktarılan bağımlılıkları hedef dizine indirin; ana bilgisayarın `package.json` dosyasını değiştirmeyin ve çıktı dizininde yerel olarak elle değiştirilen dosyaları korumak için `cache.csv` dosyasını yönetin (yerel değişiklikler tespit edildiğinde varsayılan olarak atlanır, üzerine yazılmaz).

- `<comp..>`: Zorunlu konum parametresi; bileşen adı (`Copy`), paket sınırlayıcılı ad (`@scope/pkg@ver/Comp`) veya çevrimiçi URL desteklenir
- `--from, --src`: Bileşen kaynağı; npm paket adı, yerel dizin veya uzak HTTP adresi desteklenir; varsayılan `@webc.site/ui`
- `-o, --out`: Hedef yazma dizini, varsayılan `src/ui`
- `--lang`: İndirilecek dil kodları listesini belirtin (kaynak dil her zaman korunur; belirtilmezse mevcut tüm diller indirilir)
- `--force`: Yerel olarak elle değiştirilmiş dosyalar varsa zorla üzerine yazın, varsayılan `false`

Çok dilli bileşenler, `$i18n/_.js` bağımlılığını göreli içe aktarma yoluyla kullanır. `webc dl`, bileşen giriş dosyalarını, giriş dosyalarının referans verdiği yardımcı JS modüllerini ve `default.js` içindeki `$i18n` makrolarını derler. `webc add` bu modülü otomatik olarak yükler; ayrı olarak yüklemek için `webc add '$i18n'` komutunu kullanın. CDN'e yayınlandıktan sonra karşılık gelen dosya `$i18n.js` olur.

### `site [mode]`

Oluşturma modunu seçmek için `webc site app`, `webc site page` veya `webc site s3` komutlarını kullanın. Belirtilmezse `page` modu oluşturulur. Depo içinde `webc site` yerine `bun site` kullanılabilir.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev/index.html
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
  s3/
    www/
      index.html
      zh/doc/dev/index.html
      favicon.svg
      robots.txt
      sitemap.xml
    assets/<hash>
    mime.json
```

- `app` modu mobil WebView için uygundur. Giriş noktası `#/zh/doc/dev` biçimindeki bir rota kullanılır. Sayfa verileri, gösterimler, girdiler ve kod bağımlılıklarının tümü tek bir JS dosyasına paketlenir. Stiller pakete gömülür ve sistem yazı tipleri kullanılır. İş arayüzleri yine uygulama tarafından sağlanır.
- `page` modu, tüm `page/` dizinini sitenin kök dizinine dağıtır. Her rota varsayılan olarak ilgili dizin altında bir `index.html` oluşturur; `/zh/doc/dev` adresine erişerek önceden işlenmiş dokümanları görüntüleyebilirsiniz. Site içi geçişler JSON dosyalarını isteğe bağlı olarak yükler. 404 sayfası, RSS, site haritası, simgeler ve `/c/` bileşen paketi korunur.
- `s3` modu önce `assets/` altındaki nesneleri `mime.json` dosyasında belirtilen Content-Type değerlerine göre ayrı bir kaynak alan adına yükler, ardından `www/` dizinini yayınlar. Kaynak alan adının ana site tarafından çapraz kaynaklı okunmasına izin vermesi ve ana sitenin çerez etki alanının bu kaynak alan adını kapsamaması gerekir. HTML ve SEO dosyaları ana sitede kalır.

Yayın ayarlarını `site/site.nt` dosyasına yazın; mod değiştirirken yalnızca mod adı gönderilir.

```nt
out: dist/site
ui_dir: ui
from: zh
publish: publish.js

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out`, üç modun ortak çıktı kök dizinidir. `ui_dir` bileşen kütüphanesinin dizinini, `from` ise kaynak dili belirtir.
- `page.prefix` kaynak yolunu belirtir ve varsayılan değeri `/a/`'dır. Değer `/static/` olarak değiştirildiğinde kaynaklar `page/static/` dizinine de yazılır.
- `s3.prefix` alanına ayrı kaynak alan adını ve yolunu girin. Yayınlamadan önce örnek alan adını değiştirin. `s3.extensionless` değeri `false` olarak ayarlandığında dosya türlerinin mevcut uzantıları korunur.
- Her iki web sayfası modunda da sayfa uzantılarını korumak için `ext: .html` ayarlanabilir; ayrı bir kaynak çıktı dizini belirtmek için `cdn_out` ayarlanabilir. Çıktı dizini çalışma dizinine göre göreceli olarak çözülür ve oluşturma sırasında temizlenir; bu nedenle özel bir dizin kullanın.
- Üst düzeyde `tran: true` ayarlayarak oluşturma öncesinde artımlı çeviri çalıştırılabilir; bu özellik varsayılan olarak kapalıdır.

`publish`, `site.nt` ile aynı dizindeki JS yapılandırma dosyasına işaret eder ve oluşturma sırasında yüklenir. Aşağıdaki örnek, Page modunun bağımlılıkları paketlemesini ve S3 modunun `icode`'un belirli bir sürümünü jsDelivr'den yüklemesini sağlar. Page modu da aynı eşlemeyi kullanıyorsa, dışa aktarma nesnesine `page: { importmap }` ekleyin.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- `importmap` içindeki anahtarlar modüllere tam olarak eşleşebilir veya sonu `/` ile biten paket önekleriyle alt yolları eşleştirebilir. Önek eşleştirmelerinin değerleri de `/` ile bitmelidir. Eşleme belirtilmezse yerel bağımlılıklar paketlenir. App modu her zaman bağımlılıkları paketler.
- Varsayılan olarak yalnızca diske yazılır. Oluşturma sırasında yükleme yapmak için JS yapılandırmasındaki `s3` nesnesine `async upload(key, buf, mime)` ekleyin. `buf` içeriğini `prefix + key` eşleşen nesneye olduğu gibi yazın ve Content-Type değerini `mime` olarak ayarlayın. Oluşturucu yüklemenin tamamlanmasını bekler; yükleme başarısız olursa bir hata fırlatılmalıdır. Dönen değer adlandırmada kullanılmaz.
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
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })` varsayılan olarak `comp` boş, `port` `3000` ve `host` `127.0.0.1` olarak ayarlanır. `{ web, url }` döndürür; tüm site modunda ayrıca normalleştirilmiş `conf` nesnesi de bulunur.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })` varsayılan olarak `dist/dl` dizinine çıktı verir ve `{ out_dir, comp_li, manifest }` döndürür.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })` varsayılan olarak `dist/dl` dizininden okur, `dist/pub` dizinine çıktı verir; paket adı `@webc.site/ui` olur. `{ out_dir, name, version, comp_li }` döndürür.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })` varsayılan olarak kaynak `@webc.site/ui`, çıktı `src/ui` olarak ayarlanır. `fetchFn` ağ isteği işleyicisini değiştirebilir; `cdn_li` CDN ana bilgisayarları listesini belirler. `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }` döndürür.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })` varsayılan olarak `['ui']` dizinini tarar, mod `prod`, çıktı `dist/i18n` olarak ayarlanır. `{ manifest, lang_map, asset_li, diag_li }` döndürür.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. `clear` doğruysa `{ cleared }` döndürür; aksi takdirde SDK çeviri sonuçlarını döndürür. `on_progress(ev)` ilerleme olaylarını alır; olay alanları arasında `kind`, `done`, `total`, `hit`, `fail`, `out` ve `msg` bulunur. Modül ayrıca ilerleme işleyicisi döndüren `progressRender(plain, out)` fonksiyonunu da dışa aktarır.
- `cmd/site.js`: `site(cwd)`, yapılandırılmış çeviri geri çağırma fonksiyonu ve bileşen yayınlama geri çağırma fonksiyonu ile birlikte bir site oluşturma görevi döndürür; zincirleme yöntemlerle yapılandırılmaya devam edilebilir ve `build()` çağrılarak çalıştırılabilir.

Seçeneklerin varsayılan değerleri `@webc.site/cli/const.js` dosyasında toplanmıştır; bunlar arasında `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX` ve `DEFAULT_RETRY` bulunur.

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
