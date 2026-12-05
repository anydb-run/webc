# webc

Web ve Lynx arasında çalıştırılabilir, çerçevesiz fonksiyonel bileşen sistemi ve derleme araç zinciri.

Her bileşen, kaynak kod, stil, çok dilli girdi ve önizleme girişini bağımsız bir dizinde tutar; derleme aşamasında sıfır npm bağımlılığına sahip, doğrudan indirilip düzenlenebilen veya çevrimiçi URL ile `import` edilebilen yerel ESM çıktılarını üretme desteği sağlar.

[oxc-parser](https://www.npmjs.com/package/oxc-parser) tabanlı olarak derleme sırasında `$i18n` çağrılarını konum indeksine göre dil paketi erişimi biçiminde yeniden yazar; dil değişince sayfa yeniden yüklenmeden arayüz metinleri yerinde güncellenir.

Geliştirme sırasında girdiler bileşen bazında isteğe bağlı yüklenir ve sıcak güncelleme desteklenir; bağımsız yayınlanan paketler ilgili dili bileşen bazında isteğe bağlı yükler; tüm site derlemesinde ise diller içerik karmalı dosyalar olarak birleştirilir ve isteğe bağlı olarak nesne depolama alanına yüklenir veya yerel dizine yazılır.

## Kurulum

Komut satırı aracını küresel olarak kurun ([Bun](https://bun.sh/) önceden kurulmalıdır):

```sh
bun i -g @webc.site/cli
```

## Kullanım

Bileşen oluşturun, gösterim sitesi önizlemesini başlatın, bağımsız bileşen paketini iki adımda derleyin ve tüketici projeye indirin:

```sh
# Yeni bileşen iskeletini oluşturun
webc new Alert

# Tüm bileşenlerin gösterim sitesi önizlemesini başlatın
webc dev

# Tek bileşen yalıtımlı hata ayıklamayı başlatın (isteğe bağlı olarak Lynx hata ayıklama akışını etkinleştirin)
webc dev Copy --lynx

# Birinci adım: Okunabilir, sıfır npm bağımlılığı olan indirilebilir bileşeni dist/dl konumuna derleyin
webc dl

# İkinci adım: dist/dl'den çevrimiçi URL referansı ve npm yayını için çift katmanlı paketi dist/pub konumuna derleyin
webc pub

# Bileşeni ve bağımlılıklarını CDN veya yerel dizinden sıfır npm ile src/ui konumuna indirin (package.json değiştirilmez)
webc add Copy Toast -o src/ui

# Tüm sitenin üretim kaynaklarını ve içerik karmalı dil paketlerini derleyin
webc build --target all
```

İkinci adımda derlenen çıktıları doğrudan tarayıcıda veya ön yüz kodunda çevrimiçi URL üzerinden içe aktarabilirsiniz:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Paket yapısı

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): Komut satırı aracı; iskelet oluşturma, hata ayıklama, çeviri, iki adımlı derleme, sıfır npm indirme ve tüm site paketleme süreçlerini içerir
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): `$i18n` soyut sözdizimi ağacı derleyicisi, içe aktarma bağımlılığı tarayıcısı ve `.nt` dil paketi derleme doğrulayıcısı
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): Çok dilli durum yönetimi, örnekler arası küresel veri yolu, sekmeler arası yayın ve çift uçlu çalışma zamanı yükleyicisi
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): Web ile [Lynx](https://lynxjs.org/) derleme yapılandırmalarını birleştiren [Rsbuild](https://rsbuild.dev/) eklentisi ve gösterim sitesi ara katmanı
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): Tarayıcı yerel düğüm işlemleri, stil enjeksiyonu, olay bağlama, pano erişimi ve sanal kaydırma çubuğu primitifleri
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): Lynx Element PAPI tabanlı çift uçlu hizalı düğüm primitifleri ve ana arka plan çift iş parçacıklı köprüsü
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): Minimal saf fonksiyonel reaktif değer kapsayıcısı ve türetilmiş abonelik primitifleri

## Bileşen dizini

Her bileşen `ui/<bileşen-adı>/` altında yer alır ve tüm çalışma zamanı ile dokümantasyon kaynaklarını kendi içinde barındırır:

- `_.js`: Bileşenin ana giriş noktası; bağlama işlevi `(dom, ...args) => unmount` olarak dışa aktarılır
- `_.styl`: [Stylus](https://stylus-lang.com/) stilleri; bileşenin kök sınıf adı kapsamı altında yazılır ve bileşenler arası `@import` kullanılmaz
- `i18n/<dil>/_.nt`: Tek katmanlı, düz anahtar-değer girdileri; [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) şablon içlemesini destekler
- `i18n/<dil>/README.md`: Bileşen açıklama dokümantasyonu; ilk satırdaki başlık gösterim sitesi dizin özeti olarak kullanılır
- `demo/`: Bağımsız önizleme girişi; bağımsız indirilebilir paket derlenirken otomatik olarak göz ardı edilir

## Yerleşik bileşenler

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): Etiketli ve çok satırlı açıklamalı kapsayıcı kart
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): Durum bildirimi ve otomatik sıfırlama içeren tek tıkla kopyalama düğmesi
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): Açılır dil seçici
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): Platformlar arası özelleştirilebilir yüzen kaydırma çubuğu kapsayıcısı
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): Durum geçişli sekme paneli
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): Otomatik kapatma, kuyruk yenileme ve Esc tuşuyla çıkış desteğine sahip üst bildirim

## Çeviri yapılandırması

`webc tran` çalıştırıldığında veya derleme komutuna `--tran` verildiğinde, [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) ile `.nt` girdileri ve dokümantasyon çevrilir.

Depo kök dizinindeki `i18n.nt` örneği:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: Taranacak çeviri dizinleri için joker deseni
- `from`: Kaynak dil kodu
- `to`: Hedef dil kodları listesi; atlanırsa araçta yerleşik tüm hedef dillere çeviri yapılır

Alt paketlerin arayüz açıklamaları ve komut satırının tam parametre listesi için [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli) dokümantasyonuna bakın.
