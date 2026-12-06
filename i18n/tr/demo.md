# Demo Yazma ve Hata Ayıklama Kılavuzu

Her bileşen `ui/<Comp>/demo/` altında kendi kendine yeten bağımsız bir önizleme sunar; arka uç ön koşulu gerektirmez, bu sayede bağımsız hata ayıklama ve tarayıcı otomasyon doğrulaması kolaylaşır.

## 1. Demo Yazım Kuralları (`ui/<Comp>/demo/`)

- Giriş dosyası `demo/_.js`, `(dom) => unmount` saf fonksiyonunu dışa aktarır; sökülürken bileşeni ve olay aboneliklerini temizler.
- Demo yerleşim stilleri `demo/_.styl` içinde yazılır; görüntüleme amaçlı boşluk, arka plan veya çerçeve gibi stilleri bileşenin kendi `_.styl` dosyasına taşımak yasaktır.
- `demo/_.styl` içinde `@import '../_.styl'` veya bileşenler arası `@import` kullanmak yasaktır; demo bileşen ve bağımlı bileşenler JS `import` ile çekilir.
- Temel durumları ve tipik etkileşimleri sahte verilerle gösterin; tekrarlana ve gereksiz öğelerden kaçının:
  - Demo içinde bileşen adını, uzun tanıtım paragraflarını veya "Çince / English" dil geçiş düğmesini tekrar yazmayın
  - Tanıtım sitesi üst çubuğu [I18n](../../ui/I18n/) entegre etmiştir; tek bileşen hata ayıklaması `bun dev <Comp>` çalıştırıldığında [dev.js](../../pkg/cli/src/cmd/dev.js) sağ üst köşeye küresel dil değiştiriciyi otomatik ekler
  - Modal pencere bileşenleri (ör. [Box](../../ui/Box/)) düğme tıklamasıyla tetiklenir; sayfa yüklenirken tüm sayfayı örtecek şekilde otomatik açılmamalıdır

## 2. Yerel Hata Ayıklama Komutları

- Tam kütüphane tanıtım sitesi önizlemesini başlat:

```sh
bun dev
```

- Tek bileşen yalıtılmış önizlemeyi başlat (HMR ve madde sıcak güncellemesi desteklenir):

```sh
bun dev Copy
```

- Tarayıcıda her zaman `http://127.0.0.1:3000` adresine erişin (`localhost` yerine `127.0.0.1` kullanın).
- `ui/` altında bileşen klasörü eklendikten veya kaldırıldıktan sonra `bun dev` yeniden başlatılmalı; klasör dizin önbelleği tüm bileşenleri yeniden taramak üzere güncellenir.

## 3. Tarayıcı Doğrulama Listesi

- Konsol ve ağ isteklerinde 4xx/5xx hataları veya script istisnaları olmadığından emin olun.
- Masaüstü (`1280x800`) ve mobil (`390x844`) görüntülerde yatay kaydırma çubuğu taşması olmamalıdır.
- Sekme, açılır menü, pencere açma ve Esc/örtü ile kapatma, kopyalama geri bildirimi, arama filtreleme ve klavye navigasyonu düzgün çalışmalıdır.
- Kart listesi, giriş kutusu, kod kutusu ve simge düğmeleri kenar çizgileri hizalı olmalı; metin sıkışması ve istenmeyen satır sonu kırılması olmamalıdır.
