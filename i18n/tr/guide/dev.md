# Bileşen geliştirme akışı

Dört katmanlı yeniden kullanılabilir bileşen mimarisi ve geliştirme kapalı döngüsü.

## 1. Katmanlama ve ortak kodun yeniden kullanımı

- Platform ilkel katmanı [pkg/](../../../pkg/): Derleyici, çalışma zamanı ilkel işlevleri ve derleme araçları; görsel tema veya iş mantığı yazılmaz
- Saf JS araç katmanı (`ui/<name>/`, camelCase adlandırma, örn. [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)): Bileşenler arası yeniden kullanılabilir saf JS davranışlarını ve araç mantığını içerir; `_.styl` veya `demo/` barındırmaz, birinci sınıf modül olarak `webc add` ve CDN tek dosya içe aktarımına katılabilir; gösterim sitesinde kullanım amacına göre «saf betikler» veya «istem ve yönlendirme» gibi kategorilere ayrılır
- Temel stil bileşenleri katmanı (`style` sınıfı, PascalCase adlandırma): Örn. [Lg](../../../ui/Lg/) (tasarım belirleyicileri ve cam malzeme), [Bg](../../../ui/Bg/) (diksiz tuval arka planı), [Btn](../../../ui/Btn/) (birleşik düğme sistemi), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); `_.js` dosyasında hiçbir JS dışa aktarımı yoktur, yalnızca kendi `_.styl` dosyasının ve temel stil bileşenlerinin yan etki içe aktarımını yapar
- Etkileşim ve içerik bileşenleri katmanı (`ui` sınıfı, PascalCase adlandırma): Temel stil bileşenlerini ve saf JS araç modüllerini yeniden kullanır; saf fonksiyonlar üzerinden bağlama arayüzleri dışa aktarır ve kaldırma tutamacı veya kontrol koleksiyonu döndürür (birden fazla tutamç içeren demette `unmount` en sona konur, 4 veya daha fazla öğe varsa adlandırılmış bir nesne döndürülür)
- Gösterim sitesi birleştirme katmanı [site/](../../../site/): Sayfa yapılandırması [site.nt](../../../site/site.nt), Pug iskeleti ve giriş betiği korunur; genel etkileşimler, ilkel işlevler ve düzenleme tamamen `ui/` veya `pkg/` katmanlarına indirilir
- Paylaşılan gösterim düzeni [ui/_demo/](../../../ui/_demo/): `_` ön ekli dizin, bileşen `demo/` bölümünde yeniden kullanılabilir örnek veri oluşturma fonksiyonları ve ortak düzen stilleri (ör. `.DemoRow`, `.DemoCol`, `.DemoMsg`) için kullanılır; derleme ve dağıtım süreci alt çizgi ön ekli dizinleri otomatik olarak göz ardı eder

## 2. İskelet ve dizin planlaması

- Yeni bir bileşen oluşturmaktan önce [ui/](../../../ui/) içindeki mevcut bileşenlere ve [Bileşen hızlı başvuru](../../../skill/ls.md) belgesine bakın; yeniden kullanılabilecek temel yetenekler öncelikli olarak yeniden kullanılır veya genişletilir.
- İskelet, [bileşen gruplarını](../../../site/compGroup.js) otomatik olarak günceller. CamelCase araçlar `cat_js` grubuna, PascalCase bileşenler `cat_ui` grubuna dahil edilir; ayrıca `--cat` ile mevcut bir grup da belirtilebilir. CamelCase saf betik bileşeni oluşturmak için depo kök dizininde `bun new motionCurve` komutunu çalıştırın. İskelet yalnızca `_.js` ve `i18n/zh/README.md` dosyalarını oluşturur. Örnek fonksiyonları değiştirerek hem bağımsız içe aktarımı hem de gerçek çağırıcıyı ayrı ayrı doğrulayın. [ease](../../../ui/ease/) ve [textSegment](../../../ui/textSegment/) örnekleri referans alınabilir.
- Stil ve gösterim içeren bileşenler için PascalCase adlandırma kullanın ve tam dizin yapısını oluşturmak için aşağıdaki komutu çalıştırın.

```sh
bun new Alert
```

- Dizin yapısı kuralları:
  - `ui/<Comp>/_.js`: Bileşenin ana giriş noktası
  - `ui/<Comp>/_.styl`: Bileşen stili
  - `ui/<Comp>/demo/`: Bağımsız önizleme giriş noktası ve `demo/i18n/zh/_.nt` içindeki gösterim girdileri (`dl`/`pub` ve `add` komutları tarafından otomatik olarak göz ardı edilir)
  - `ui/<Comp>/i18n/zh/_.nt`: Bileşenin Çince girdileri (yalnızca bileşenin kendisi tarafından kullanılan metinler yer alır)
  - `ui/<Comp>/i18n/zh/README.md`: Bileşenin Çince açıklama dokümantasyonu
  - `ui/<Comp>/svg/`: Bileşenin kendi SVG simgeleri (ihtiyaca göre oluşturulur)

## 3. Bileşen mantığının yazılması (`ui/<Comp>/_.js`)

- Geliştirmeye başlamadan önce [JS kod standartları](../../../skill/js.md) belgesini okuyun (saf fonksiyonlarda `class` kullanılmaz, ok fonksiyonları tercih edilir, `const` bildirimleri birleştirilir, liste değişkenleri `_li` ile biter, yorumlar İngilizce yazılır).
- Düğüm, sorgu ve temizleme işlemleri için ilkel işlevler tek tip olarak [dom](../../../ui/dom/)-den (`../dom/_.js`) içe aktarılır:
  - Konteynerler ve etiketler: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - İşlemler ve sorgular: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Olaylar ve kaldırma: `$on`, `$esc`, `$root`, `$un` (birden fazla kaldırma fonksiyonunu birleştirir ve idempotent temizlemeyi sağlar), `$unPush` (yalnızca fonksiyon türündeki isteğe bağlı kaldırma tutamaklarını toplar)
- `document.createElement` doğrudan çağrılmamalıdır; dinamik liste alt düğümleri temizlenirken veya değiştirilirken `$rm` veya `$clear` kullanılmalı, `.textContent = ''` ifadesine güvenilememelidir; tarayıcı ve headless test ortamlarında tutarlı davranış sağlanmalıdır.
- Bileşenler doğrudan iş amaçlı istek göndermemelidir. Gerekli arayüzler `init(load, submit)` fonksiyonuna konumlarına göre aktarılır; aynı isteğe bağlı özelliğe ait geri aramalar `setXxx(a, b, c)` fonksiyonuna konumlarına göre tek seferde aktarılır ve tüm grup halinde kaydedilir veya kayıttan çıkarılır. Gösterim için yerel veriler sağlanır, üretim sitesinde ise istek geri aramaları kendi kendine enjekte edilir. Tam örnek için [Bileşen geliştirme kılavuzu](../../../skill/webc.md) belgesine bakın.
- Dış listeler veya etiketler kabul eden bileşenler, `(lang) => ...` yükleyicisini desteklemeli veya `init(title, item_li)` gibi yerinde güncelleme kolları sunmalıdır; bağımsız durum `setActive` ile güncellenmeli, dil değişiminde yenileme yapılmadan eşzamanlı güncelleme sağlanmalı ve kullanıcı etkileşim durumu korunmalıdır (bkz. [Çok dillilik ve Belgeleme Standartları](./i18n.md)).
- Bileşenler arası bağımlılıklar doğrudan göreli yolla içe aktarılır (ör. `import '../Btn/_.js'` veya `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../../pkg/cli/src/cmd/dl.js) ve `webc add` geçişli bağımlılıkları otomatik olarak çözer.

## 4. Stil ve Simge Yazımı (`ui/<Comp>/_.styl`)

- [Stil ve Sorunsuz Tasarım Standartları](./styl.md) ile uyumlu olun; `Lg` değişken belirteçleri ile `Btn`/`Badge` sınıf adlarının yeniden kullanılmasına öncelik verin; bileşenler arası `@import` kullanımı yasaktır.

## 5. Bağımsız Demo ve Belgeleme Yazımı

- Demo standartları için [Demo ve Hata Ayıklama Kılavuzu](./demo.md) adresine, terim ve README standartları için [Çok dillilik ve Belgeleme Standartları](./i18n.md) adresine bakınız.

## 6. Test ve Görsel Kabul

1. [ui.component.test.js](../../../test/ui.component.test.js) dosyasına yeni bileşen birim testlerini ekleyin; `ui/` dizinine ekleme/çıkarma yapılması veya bileşenler arası bağımlılık değişikliği söz konusu olduğunda [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js) ve [cli.test.js](../../../test/cli.test.js) dosyalarını eşzamanlı olarak güncelleyin.
2. `bun test` komutunu çalıştırarak bileşen davranışını, iki aşamalı derlemeyi (`dl` -> `pub`), `add` bağımlılık kurulumunu ve sergi sitesi derlemesini doğrulayın.
3. `bun dev <Comp>` ve `bun dev` komutlarını çalıştırın; tarayıcıda `http://127.0.0.1:3000` adresini açıp masaüstü (`1280x800`) ve mobil (`390x844`) görünümü kontrol edin.

## 7. İnceleme ve Çok Dilli Çeviri

- [JS Kod Standartları](../../../skill/js.md) ve [Stil ve Sorunsuz Tasarım Standartları](./styl.md) referans alınarak tekrarlayan kod ve sınıf adı çakışmalarını gözden geçirin.
- Çince belgelerin ve terimlerin son halini onayladıktan sonra `bun run tran` komutunu çalıştırarak diğer dil sürümlerini eşzamanlı olarak üretin.
