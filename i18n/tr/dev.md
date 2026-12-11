# Bileşen Geliştirme Akışı

Dört katmanlı yeniden kullanılabilir bileşen mimarisi ve geliştirme döngüsü.

## 1. Katmanlama ve Ortak Kod Yeniden Kullanımı

- Platform ilkesi katmanı [pkg/](../../pkg/): DOM ilkeleri, duyarlılık, derleyici ve derleme araçları burada tutulur; görsel tema veya iş mantığı içermez
- Saf JS araç katmanı (`ui/<name>/`, küçük tük adlandırma, örn. [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): Bileşenler arası yeniden kullanılabilir saf JS davranış ve araç mantığını barındırır; `_.styl` ve `demo/` içermez, birinci sınıf modül olarak `webc add`, CDN tek dosya içe aktarma ve gösterim sitesinin «Saf JS Araçlar» kategorisinde sergilenmeye dahil olabilir
- Temel stil bileşenleri katmanı (`style` sınıfı, PascalCase adlandırma): örneğin [Lg](../../ui/Lg/) (tasarım belirleyicileri ve cam malzeme), [Bg](../../ui/Bg/) (kesintisiz tuval arka planı), [Btn](../../ui/Btn/) (tutarlı düğme sistemi), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` içinde herhangi bir JS dışa aktarımı yoktur, yalnızca kendi `_.styl` dosyasının ve temel stil bileşenlerinin yan etki içe aktarımını gerçekleştirir
- Etkileşim ve içerik bileşen katmanı (`ui` sınıfı, büyük tük adlandırma): Temel stil bileşenlerini ve saf JS araç modüllerini yeniden kullanır, saf fonksiyon montaj arayüzü dışa aktarır ve unmount kolu veya kontrol kümesi döndürür (çoklu kol tuple durumunda `unmount` sona konur, 4 ve üzeri öğe için isimli nesne döndürülür)
- Gösterim sitesi bileştirme katmanı [site/](../../site/): Sayfa yapılandırması [site.nt](../../site/site.nt), Pug iskeleti ve giriş betiğini korur; genel etkileşimler, ilkeler ve tipografi tamamen `ui/` veya `pkg/` altına taşınır
- Paylaşılan demo yerleşimi [ui/_demo/](../../ui/_demo/): `_` önekli dizin yalnızca bileşen `demo/` için ortak yerleşim stillerinin yeniden kullanımına ayrılır (ör. `.DemoRow`, `.DemoCol`, `.DemoMsg`); derleme ve dağıtım süreçleri alt çizgi önekli dizinleri otomatik olarak yoksayar

## 2. Iskelet ve Dizin Planlaması

- Yeni oluşturmadan önce [ui/](../../ui/) dizinindeki mevcut bileşenlere ve [Bileşen Dizinine](./README.md#内置组件) göz atın; yeniden kullanılabilir temel yetenekler öncelikli olarak yeniden kullanılır veya genişletilir.
- Komut çalıştırılarak dizin iskeleti oluşturulur, bileşen adı büyük tük (PascalCase) kullanılır:

```sh
bun new Alert
```

- Dizin yapısı anlaşması:
  - `ui/<Comp>/_.js`: Bileşen ana girişi
  - `ui/<Comp>/_.styl`: Bileşen stilleri
  - `ui/<Comp>/demo/`: Bağımsız önizleme girişi ve `demo/i18n/zh/_.nt` demo girdileri (`dl`/`pub` ile `add` otomatik yoksayılır)
  - `ui/<Comp>/i18n/zh/_.nt`: Bileşen Çince girdileri (yalnızca bileşen gövdesinde kullanılan metinler eklenir)
  - `ui/<Comp>/i18n/zh/README.md`: Bileşen Çince açıklama belgesi
  - `ui/<Comp>/svg/`: Bileşenin kendi kullandığı SVG simgeleri (ihtiyaç duyuldukça oluşturulur)

## 3. Bileşen Mantığı Yazımı (`ui/<Comp>/_.js`)

- Geliştirmeye başlamadan önce [JS Kod Kuralları](../../skill/js.md) okunmalıdır (saf fonksiyon, `class` yok; ok fonksiyonları; birleştirilmiş `const` bildirimleri; liste değişkenleri `_li` ile biter; İngilizce yorumlar).
- Düğüm, sorgu ve temizleme işlemleri hepsi [dom](../../ui/dom/) (`../dom/_.js`) üzerinden temel işlevleri içe aktarılır:
  - Kablar ve etiketler: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - İşlemler ve sorgular: `$txt`, `$cls`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Olaylar ve unmount: `$on`, `$esc`, `$root`, `$un` (çoklu unmount fonksiyonlarını birleştirir ve idempotent temizlik garantiler)
- `document.createElement` doğrudan çağrılması yasaktır; dinamik liste alt düğümlerini temizlerken veya değiştirirken `$rm` veya `$clear` kullanın, `.textContent = ''`'e güvenmeyin; tarayıcı ve headless test ortamında davranış tutarlılığı sağlanır.
- Veri arayüzü backend'den ayrı tutulur; veri edinimi ve durum geri çağrıları parametre olarak geçirilir. Dış listeler veya etiketleri kabul eden bileşenler, `(lang) => ...` yükleyici desteklemeli veya `setList`/`setLabels`/`setTitle` gibi yerinde güncelleme kolları sunmalıdır; böylece dil değişikliğinde yenileme olmadan senkronize güncelleme sağlanır ve kullanıcı etkileşim durumu korunur (bkz. [Çok Dilli ve Dokümantasyon Kuralları](./i18n.md)).
- Bileşenler arası bağımlılıklar doğrudan göreli yol ile içe aktarılır (örn. `import '../Btn/_.js'` veya `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../pkg/cli/src/cmd/dl.js) ve `webc add` geçiş bağımlılıklarını otomatik olarak çözer.

## 4. Stil ve Simgeler Yazımı (`ui/<Comp>/_.styl`)

- [Stil ve Dikişsiz Tasarım Kuralları](./styl.md)'na uyulmalıdır; `Lg` değişken jetonları ile `Btn`/`Badge` sınıf adları öncelikli olarak yeniden kullanılmalı, bileşenler arası `@import` yasaktır.

## 5. Bağımsız Demo ve Dokümantasyon Yazımı

- Demo kurallarına [Demo ve Hata Ayıklama Kılavuzu](./demo.md)'na, girdi ve README kurallarına [Çok Dilli ve Dokümantasyon Kuralları](./i18n.md)'na bkz.

## 6. Test ve Görsel Kabul

1. Yeni bileşen birim testleri [ui.components.test.js](../../test/ui.components.test.js) dosyasına eklenir; `ui/` dizininde ekleme/çıkarma veya bileşenler arası bağımlılık değişikliği söz konusu olduğunda [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) ve [cli.test.js](../../test/cli.test.js) senkronize olarak güncellenir.
2. `bun test` çalıştırarak bileşen davranışını, iki aşamalı derlemeyi (`dl` -> `pub`), `add` bağımlılık kurulumunu ve vitrin sitesi derlemesini doğrulayın.
3. `bun dev <Comp>` ve `bun dev` komutlarını çalıştırın; tarayıcıda `http://127.0.0.1:3000` adresini açarak masaüstü (`1280x800`) ve mobil (`390x844`) görünümü kontrol edin.

## 7. Gözden Geçirme ve Çok Dilli Çeviri

- [JS kod standartları](../../skill/js.md) ve [biçimlendirme ve kesintisiz tasarım standartları](./styl.md) ile karşılaştırarak tekrarlayan kodları ve sınıf adı çakışmalarını gözden geçirin.
- Çince belgelerin ve sözlük maddelerinin son taslak hâline geldiğinden emin olduktan sonra `bun run tran` komutunu çalıştırarak diğer dil versiyonlarını eş zamanlı olarak oluşturun.
