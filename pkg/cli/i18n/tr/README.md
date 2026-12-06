# @webc.site/cli

`webc` komut satırı aracı; bileşen iskelet oluşturma, sıcak güncelleme ile hata ayıklama, iki adımda bağımsız Web bileşeni derleme, sıfır npm ile bileşen indirme ve kurma, çok dilli çeviri derleme ile Web ve Lynx için üretim paketleme işlemlerinden sorumludur.

Her bir alt komut aynı zamanda bir modül olarak yol üzerinden dışa aktarılır ve Node veya Bun betiklerinde programatik olarak çağrılabilir.

## Kurulum

Global komut satırı aracını kurun ([Bun](https://bun.sh/) önceden kurulmalıdır):

```sh
bun i -g @webc.site/cli
```

## Kullanım

Bir bileşen oluşturun ve önizleyin veya tüm gösterim sitesini başlatın:

```sh
# ui/Alert altında bileşen, stil, terim ve önizleme şablonu oluşturun
webc new Alert

# Tüm kütüphane gösterim sitesinin geliştirme sunucusunu başlatın
webc dev

# Tek bileşen hata ayıklama sunucusunu başlatın; Lynx bundle hizmeti ve masaüstü kapsayıcısı da dahil
webc dev Copy --lynx --desktop
```

Sıfır npm bağımlılığı olan bağımsız bir bileşeni iki adımda derleyin ve hedef dizine indirin:

```sh
# Birinci adım: ui/ dizinini okunabilir, göreceli yollu ve sıfır npm bağımlılığı olan indirilebilir bir bileşene derleyin (dist/dl)
webc dl

# İkinci adım: dist/dl dizininden CDN/npm dağıtımı için sıkıştırılmış ve çevrimiçi URL import desteği sunan çıktıları oluşturun (dist/pub)
webc pub

# Varsayılan npm CDN'sinden Copy ve bağımlı bileşenleri src/ui dizinine indirin (package.json değiştirilmez)
webc add Copy

# İsteğe bağlı olarak yalnızca belirli dilleri indirin veya kaynak/adım çıktısı dizinini özelleştirin
webc add I18n --lang zh,en -o public/ui --from https://example.com/c/Copy.js
```

Tüm siteyi veya çift uçlu uygulamayı çevirin ve derleyin:

```sh
# .nt söz dizimini doğrulayın ve @i18n.site/sdk aracılığıyla artımlı çeviri gerçekleştirin
webc tran

# Yalnızca çift uçlu dil paketlerini dist/i18n dizinine derleyin
webc i18n --target all

# Dil paketlerini derleyin ve Web ile Lynx için üretim çıktıları oluşturun
webc build --target all

# Bağımsız gösterim sitesini oluşturun (aynı anda /c/ çevrimiçi bileşen paketlerini dışa aktarır); yerel önizleme hizmetini de başlatabilir
webc site --preview
```

## Komut satırı parametreleri

### `new <name>`

Belirtilen bileşen dizininde saf fonksiyonel bileşen iskeleti oluşturun.

- `<name>`: Zorunlu konum parametresi, bileşen adı
- `--ui-dir`: Bileşen kütüphanesinin kök dizini, varsayılan `ui`
- `--from`: Kaynak dil kodu, varsayılan `zh`

### `dev [comp]`

Tek bileşen veya tüm gösterim sitesinin geliştirme sunucusunu başlatın.

- `[comp]`: İsteğe bağlı bileşen adı; belirtilmezse tüm site gösterim hizmeti başlatılır
- `--ui-dir`: Bileşen kütüphanesinin kök dizini, varsayılan `ui`
- `--from`: Kaynak dil kodu, varsayılan `zh`
- `--port`: Web hata ayıklama portu, varsayılan `3000` (Lynx hizmeti `port + 1` kullanır)
- `--host`: Dinleme ana makine adresi, varsayılan `127.0.0.1`
- `--lynx`: Lynx derleme geliştirme sunucusunu ve `/_webc_reload` otomatik yenileme kanalını aynı anda başlatın, varsayılan `false`
- `--desktop`: Lynx hata ayıklamayı etkinleştirin ve `desktop/lynxtron` masaüstü hata ayıklama ana bilgisayarını başlatın, varsayılan `false`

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
- `--from`: Bileşen kaynağı; npm paket adı, yerel dizin veya uzak HTTP adresi desteklenir, varsayılan `@webc.site/ui`
- `-o, --out`: Hedef yazma dizini, varsayılan `src/ui`
- `--lang`: İndirilecek dil kodları listesini belirtin (kaynak dil her zaman korunur; belirtilmezse mevcut tüm diller indirilir)
- `--force`: Yerel olarak elle değiştirilmiş dosyalar varsa zorla üzerine yazın, varsayılan `false`

### `site`

Dağıtılabilir statik bileşen gösterim sitesi oluşturun; her dil altında bileşen listesi JSON'u ve Markdown dokümantasyonu üretin, ayrıca `/c/` altında bağımsız dağıtım paketlerini (`/c/dl/` dahil) bağlayın.

- `--ui-dir`: Bileşen kütüphanesinin kök dizini, varsayılan `ui`
- `--site-dir`: Gösterim sitesi kaynak kodu dizini, varsayılan `site`
- `--from`: Kaynak dil kodu, varsayılan `zh`
- `--out`: Çıktı dizini, varsayılan `dist/site`
- `--suffix`: İçerik karmalı dil paketi dosya adı soneki, varsayılan `.js`
- `--s3`: Üretim dil paketlerini [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) aracılığıyla nesne depolama alanına yükleyin, varsayılan `false`
- `--tran`: Derlemeden önce `tran` artımlı çevirisini çalıştırın, varsayılan `false`
- `--preview`: Derlemeden sonra yerel HTTP önizleme hizmetini başlatın (SPA geri dönüşü dahil), varsayılan `false`
- `--port`: Yerel önizleme portu, varsayılan `4173`
- `--host`: Yerel önizleme ana makine adresi, varsayılan `127.0.0.1`

### `i18n`

Dizin içindeki tüm bileşen terimlerini tarayın ve geliştirme modunda bileşen modülüne göre veya üretim modunda içerik karmasına göre birleştirilmiş dil paketleri oluşturun.

- `--dir`: Taranacak dizin dizisi, varsayılan `['ui']`
- `--from`: Geri dönülecek kaynak dil kodu, varsayılan `zh`
- `--target`: Derleme hedefi; `web`, `lynx` veya `all` desteklenir, varsayılan `web`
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

### `build`

Üretim dil paketi derlemesini, `$i18n` soyut sözdizimi ağacı (AST) değiştirmesini ve Rsbuild ile çift uçlu derlemeyi gerçekleştirin.

- `--entry`: Giriş dosyası yolu; belirtilmezse ilk bileşen altındaki `demo/_.js` veya `_.js` otomatik olarak bulunur
- `--dir`: Terim tarama dizini dizisi, varsayılan `['ui']`
- `--from`: Kaynak dil kodu, varsayılan `zh`
- `--target`: Derleme hedefi; `web`, `lynx` veya `all` desteklenir, varsayılan `web`
- `--suffix`: Üretim dil paketi soneki, varsayılan `.js`
- `--out`: Kök çıktı dizini, varsayılan `dist`
- `--s3`: Dil paketlerini nesne depolama alanına yükleyin ve çevrimiçi URL'leri giriş yapılandırmasına enjekte edin, varsayılan `false`
- `--tran`: Derlemeden önce `tran` komutunu otomatik olarak çalıştırın, varsayılan `false`
- `--desktop`: Lynx çıktılarını da derleyin ve `main.lynx.bundle` dosyasını `desktop/lynxtron` dizinine kopyalayın, varsayılan `false`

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

`--s3` etkinleştirildiğinde, dil paketleri [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) aracılığıyla içerik karmasına göre yüklenir; `--suffix` parametresi, uzantılı nesne mi yoksa uzantısız nesne mi yazılacağını belirler.
