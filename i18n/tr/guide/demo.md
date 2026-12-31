# Demo Yazma ve Hata Ayıklama Kılavuzu

Her bileşenin `ui/<Comp>/demo/` altında kendi kendine yeten bir önizlemesi bulunur; bu önizlemeler sıfır altyapı bağımlılığı ve çok dilli uyumluluk sağladığından bağımsız hata ayıklama ve tarayıcı otomasyon doğrulamasını kolaylaştırır.

## 1. Demo Yazım Kuralları (`ui/<Comp>/demo/`)

- Giriş dosyası `demo/_.js`, `(dom) => unmount` saf fonksiyonunu dışa aktarır; kaldırma sırasında bileşeni, `i18n` aboneliğini ve DOM düğümünü temizlemek için `$unRoot(wrap, [...])` kullanılır.
- Demo metinleri `demo/i18n/zh/_.nt` dosyasında tutulur ve `$i18n` ile yerinde güncellenir (doğal dil dizgilerini kod içine sabitlemek yasaktır; `demo/i18n/` bulunmadığında bileşenin kendine ait `_.nt` dosyasını dışarıdan yeniden kullanmak da yasaktır).
- Genel konteyner düzenlemesi için öncelikle [ui/_demo](../../../ui/_demo/_.js) yeniden kullanılır (örn. `DemoRow`, `DemoCol`, `DemoMsg`); bileşen demo'larına özgü stiller `demo/_.styl` içine yazılır; sergileme amaçlı boşluk, arka plan veya çerçeve tanımlarını bileşenin kendi `_.styl` dosyasına geri taşımak yasaktır.
- `demo/_.styl` içinde `@import '../_.styl'` veya bileşenler arası `@import` kullanmak yasaktır; demo'landırılacak bileşen ve bağımlı bileşenler JS `import` ile çekilir.
- Temel durumları ve tipik etkileşimleri sahte veriyle gösterin; gereksiz tekrar eden öğelerden kaçının:
  - demo içinde bileşen adını, uzun tanıtım paragraflarını veya "Çince / English" dil değiştirme düğmesini tekrar yazmayın
  - Sergi sitesinin üst çubuğuna [I18n](../../../ui/I18n/) entegre edilmiştir; tek bileşen hata ayıklaması sırasında (`bun dev <Comp>`), [dev.js](../../../pkg/cli/src/cmd/dev.js) küresel dil değiştiricisini sağ üst köşeye otomatik olarak ekler
  - Modal pencere bileşenleri (örn. [Box](../../../ui/Box/)) düğmeye tıklanarak tetiklenir; eklendiğinde tüm sayfayı kapatıp otomatik olarak açılmamalıdır

## 2. Yerel Hata Ayıklama Komutları

- Tüm kitaplık sergi sitesi önizlemesini başlatın (`ui/` bileşenleri veya terimlerine ek yaptığınızda/ değiştirdiğinizde indeks otomatik yeniden oluşturulur ve sıcak yenileme yapılır):

```sh
bun dev
```

- Tek bileşen izole önizlemesini başlatın (HMR ve terim sıcak güncellemesini destekler):

```sh
bun dev Copy
```

- Tarayıcıda birleşik olarak `http://127.0.0.1:3000` adresine erişin (`localhost` yerine `127.0.0.1` kullanılır).

## 3. Tarayıcı Doğrulama Listesi

- Konsolda ve ağ isteklerinde 4xx/5xx hataları veya betik istisnaları bulunmadığını kontrol edin.
- Masaüstünde (`1280x800`) ve mobilde (`390x844`) yatay kaydırma çubuğu taşması olmadığından emin olun.
- Farklı diller arasında (örn. Çince / İngilizce / Japonca / Arapça RTL) geçiş yaptığınızda demo başlıkları, düğmeler ve durum metinleri yerinde eş zamanlı olarak güncellenir.
- Sekmeler, açılır listeler, pencere açma ve Esc/örtü ile kapatma, kopyalama geri bildirimi, arama filtreleme ve klavye navigasyonu sorunsuz şekilde çalışır.
- Kart listeleri, giriş kutuları, kod kutuları ve ikon düğmelerin kenar çizgileri hizalıdır; metin sıkışması veya zorunlu satır atlaması yoktur.
