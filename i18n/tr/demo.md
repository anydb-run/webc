# Demo yazma ve hata ayıklama kılavuzu

Her bileşen, `ui/<Comp>/demo/` altında kendi kendine yeten bağımsız bir önizlemeye sahiptir; sıfır arka uç ön zinciri gerektirmez ve çoklu dil uyumluluğu sağlar, bağımsız hata ayıklama ve tarayıcı otomasyonu ile kabul testlerini kolaylaştırır.

## 1. Demo yazım kuralları (`ui/<Comp>/demo/`)

- Giriş dosyası `demo/_.js`, saf fonksiyon `(dom) => unmount` dışa aktarır; kaldırma sırasında bileşeni, `i18n` aboneliklerini ve DOM düğümlerini temizlemek için `$un([...], () => $rm(dom, wrap))` kullanılır.
- Demo metinleri `demo/i18n/zh/_.nt` dosyasında yazılır ve `$i18n` ile anında yerinde yenilenir (doğal dil dizgilerinin sabit kodlanması yasaktır; ayrıca `demo/i18n/` bulunmadığında bileşenin kendi `_.nt` dosyasının başka yerlerde yeniden kullanılması da izin verilmez).
- Genel kapsayıcı düzeni için öncelikle [ui/_demo](../../ui/_demo/_.js) bileşenleri yeniden kullanılır (ör. `DemoRow`, `DemoCol`, `DemoMsg`); bileşene özgü demo stilleri `demo/_.styl` dosyasında yazılır, yalnızca gösterim amaçlı aralık, arka plan veya dış çerçeve stillerinin bileşenin kendi `_.styl` dosyasına geri aktarılması yasaktır.
- `demo/_.styl` dosyasında `@import '../_.styl'` veya bileşenler arası `@import` kullanmak yasaktır; demo bileşeni ve bağımlı bileşenler JS `import` ile dahil edilir.
- Temel durumları ve tipik etkileşimleri simüle edilmiş verilerle gösterin; tekrarlayan ve gereksiz öğelerden kaçının:
  - Demoda bileşen adını, uzun tanıtım paragraflarını veya "Çince / English" dil değiştirme düğmesini tekrar yazmayın.
  - Demo sitesinin üst çubuğuna [I18n](../../ui/I18n/) entegre edilmiştir; tek bileşen hata ayıklaması için `bun dev <Comp>` kullanıldığında [dev.js](../../pkg/cli/src/cmd/dev.js) sağ üst köşeye otomatik olarak küresel bir dil değiştirici ekler.
  - Modal açılır pencere türü bileşenler (ör. [Box](../../ui/Box/)) bir düğme tıklamasıyla tetiklenir; yükleme sırasında otomatik olarak açılarak tüm sayfayı kapatmamalıdır.

## 2. Yerel hata ayıklama komutları

- Tüm kütüphane demo sitesinin önizlemesini başlatın (`ui/` bileşenleri veya girdileri eklendiğinde/değiştirildiğinde dizin otomatik olarak yeniden oluşturulur ve sıcak yenileme yapılır):

```sh
bun dev
```

- Tek bileşen için izole önizlemeyi başlatın (HMR ve girdi sıcak yenileme desteklenir):

```sh
bun dev Copy
```

- Tarayıcıdan tek tip olarak `http://127.0.0.1:3000` adresine erişin (`localhost` yerine `127.0.0.1` kullanın).

## 3. Tarayıcı kabul kontrol listesi

- Konsolda ve ağ isteklerinde 4xx/5xx hataları veya betik istisnaları olmadığından emin olun.
- Hem masaüstü (`1280x800`) hem mobil (`390x844`) ekranlarda yatay kaydırma çubuğu taşması olmamalıdır.
- Farklı diller (ör. Çince / İngilizce / Japonca / Arapça RTL) arasında geçiş yapıldığında demo başlığı, düğmeler ve durum metinleri anında yerinde senkronize yenilenir.
- Sekmeler, açılır liste seçimleri, açılır pencere açma ve Esc/kapaklama ile kapatma, kopyalama geri bildirimleri, arama filtrelemesi ve klavye navigasyonu normal şekilde çalışmalıdır.
- Kart listeleri, giriş alanları, kod blokları ve simge düğmelerin kenar çizgileri hizalı olmalı; metin sıkışması veya istenmeyen satır kayması olmamalıdır.
