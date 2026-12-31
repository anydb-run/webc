# Stil ve Sorunsuz Tasarım Kuralları

[Lg](../../../ui/Lg/) tasarım jetonları, [Bg](../../../ui/Bg/) sorunsuz tuvali ve [Btn](../../../ui/Btn/) düğme sistemine dayanarak stillerin basit ve yeniden kullanılabilir olmasını sağlayın; gradyanları ve boyutları tekrar tekrar elle yazmayın.

## 1. Temel Stil Bileşenlerini ve Değişken Jetonlarını Yeniden Kullanın

- Çok sayıda yerde yeniden kullanılan renk, gradyan ve yerleşim parametreleri için öncelikli olarak `Lg` tarafından `:root` içinde sadeleştirilmiş biçimde tanımlanan çekirdek değişkenler kullanılmalıdır (tek bileşenin bağımsız önizlemesini desteklemek için yedek varsayılan değerler içerir); yalnızca tek bir bileşen tarafından kullanılan yerel görsel değerler ise doğrudan bileşenin `_.styl` dosyasına yazılmalıdır:
  - Renk hiyerarşisi: `var(--c-ink, #111)`, `var(--c-txt, #333)`, `var(--c-sub, #666)`, `var(--c-meta, #86868b)`, `var(--c-line, #00000014)`
  - Vurgu ve geri bildirim: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Yüzeyler ve başlıklar: `var(--bg-glass)`, `var(--bg-main)`, `var(--bg-head)`, `var(--sh-head)`
  - Yerleşim ritmi: `var(--w-max)`, `var(--pad-x)`, `var(--inset-x)`, `var(--sp-sec)`
- Düğme stilleri JS içinde `import '../Btn/_.js'` ile birleştirilerek sınıf adları yeniden kullanılmalıdır; iş bileşenlerinde veya `demo/_.styl` içinde düğme boyutları ve arka planları yeniden tanımlamak yasaktır:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: Standart, ana renk ve uyarı düğmeleri
  - `.BtnC`: `44x44px` boyutunda dairesel, yüzen araç düğmesi (`Back`, `I18nBtn`, `SearchBtn` tarafından ortak kullanılır)
  - `.BtnIco`: `32x32px` boyutunda satır içi simge düğmesi (sıkışma ve satır kaymasını önlemek için otomatik olarak `flex-shrink: 0` alır)
- Sayfa veya tekil bileşen hata ayıklama arka planları için JS aracılığıyla `import '../Bg/_.js'` ile sorunsuz ipek yumuşak ışık tuvali yeniden kullanılmalı, gradyan arka planlar kopyalanıp yapıştırılmamalıdır.

## 2. Kapsam ve Sınıf Adı Çakışmalarını Önleme

- Tüm stiller, bileşenin kendi kök sınıf adının altında yazılmalıdır (örneğin `.Card`, `.Tab`, `.Box`).
- Bileşen içi alt öğelerin sınıf adlarının diğer bileşenlerin kök sınıf adlarıyla aynı olması kesinlikle yasaktır; bu, bileşenlerin bir araya getirilip yüklendiğinde stillerin birbirini etkilemesini önler:
  - `Box` açılır pencere içerik kabuğu `.BoxCard` kullanır, `Card` bileşeninin `.Card` sınıfıyla aynı isimde değildir
  - `Tab` sekme çubuğu `.TabNav` kullanır, `Nav` bileşeninin `.Nav` sınıfıyla aynı isimde değildir (`pointer-events: none` özelliğinin miras alınmasını önlemek için)
  - `Scroll` demo öğeleri `.Item` kullanır, `.Card` sınıfıyla aynı isimde değildir
- `_.styl` veya `demo/_.styl` içinde bileşenler arası `@import` yapmak yasaktır; bağımlı stiller JS aracılığıyla `import '../Other/_.js'` ile otomatik olarak dahil edilir.

## 3. Sorunsuz Sıvı Cam Tasarım Detayları

- Büyük beyaz kutu iç içe geçirmelerini ortadan kaldırın: İçerik doğrudan `Bg` akışkan tuvali üzerine düzenlenmelidir; kalın beyaz zeminli büyük panellerden ve tam genişlikte beyaz üst çubuklardan kaçının.
- Açılır menüler için [Select](../../../ui/Select/) bileşeninin özel buzlu cam katmanı `.SelMenu` kullanılmalı; tarayıcının yerel siyah çerçeveli `<select>` menüsünün doğrudan açılarak doku bütünlüğünü bozması engellenmelidir.
- Mobil uyumluluk ve hizalama detayları:
  - Arama açılır penceresindeki liste konteyneri `.CardLi` ile üstteki arama kutusu `.SearchHead` arasında sol ve sağ kenar hizalamasında sapma olmamalıdır
  - Mobil cihazlarda arama açılır penceresi, sanal klavyeyi engellemeyecek şekilde yukarıya hizalanmalıdır; arama kutusu yazı tipi boyutu iOS'un otomatik büyütme yapmasını önlemek için `16px`'ten küçük olmamalıdır
  - Dar ekranlarda ızgara otomatik olarak tek sütuna daralmalı, böylece sayfanın `scrollWidth <= innerWidth` olması sağlanmalıdır

## 4. Stylus, yazı tipi ve kaynak yazım gereksinimleri

- Standart bileşenlerde ve `demo/` dizinindeki `.styl` dosyalarında `font-family` ayarlaması yasaktır; tüm site genelindeki çevrimiçi değişken yazı tipleri, [site.nt](../../../site/site.nt) dosyasındaki `css:` alanı üzerinden tek tip olarak enjekte edilir (varsayılan olarak `18s` yazı tipi paketinin `t` sans-serif ve `c` eş aralıklı yazı tipleri yüklenir). [Bg](../../../ui/Bg/) bileşeni `@layer base` aracılığıyla genel yazı tipini, form denetimlerinin yazı tipi kalıtımını ve `.Mono` eş aralıklı yardımcı sınıfını tek tip olarak tanımlar (eş aralıklı gösterim veya girişlerde `Mono` sınıfı eklenir veya `<code>`/`<pre>` kullanılır).
- Standart CSS özellikleri yazın, `-webkit-` önekini elle yazmayın; stil uzunluk birimlerinde her zaman `px` kullanın (`rem`, `em`, `pt`, `cm` gibi birimler yasaktır, yüzde `%` ve viewport kısıtlamaları `dvh`/`vw` hariçtir), piksel boyutlarını mümkün olduğunca tam sayı olarak belirleyin; `bun i`, git `pre-commit` kancasını otomatik olarak kurar, commit sırasında değiştirilen `.styl`/`.css` dosyalarını otomatik olarak kontrol eder ve kural dışı birimleri bildirir.
- Stylus'ta yalnızca temel girintiler ve değişkenler kullanılmalıdır; özel fonksiyonlar veya karmaşık karışımlar (mixins) yasaktır.
- Genel zikzak ok, onay işareti ve dairesel temizleme simgeleri `Lg` tarafından sağlanır; sırasıyla `var(--ico-chevron)`, `var(--ico-check)` ve `var(--ico-clear)` kullanılır. Yön, boyut ve rengi CSS ile ayarlayın. Ok varsayılan olarak sağa bakar; geri ve ileri düğmeleri sağdan sola yazı düzenine uyarlamanız gerekir.
- Statik simgeleri `ui/<Comp>/svg/` altına, demo amaçlı simgeleri `demo/svg/` altına yerleştirin. Stiller, dosyaları `url('./svg/name.svg')` ile referans alır; renkli simgelerde `background-image`, metinle renk değiştiren simgelerde `mask-image` ve `background-color currentColor` kullanılır. JS yalnızca sınıf adlarını veya dinamik geometri parametrelerini değiştirir.

## 5. SVG Sıkıştırma ve Dağıtım

- Bu depoda `bun i` çalıştırıldığında `pre-commit` kancası otomatik olarak kurulur. Commit sırasında SVGO yalnızca geçici alana eklenmiş SVG'leri sıkıştırır, öğe kimliklerini ve bağımsız yolları korur. Aynı dosyada henüz geçici alana eklenmemiş değişiklikler varsa, kanca yalnızca geçici alanı günceller. SVGO; geliştirme, derleme ve tarayıcı çalışma zamanında çalıştırılmaz.
- SVG dosyalarını doğrudan referans verin; Base64 yazmaya veya kaçış işlemine gerek yoktur. Derleme aracı, satır içi grafikleri metin tabanlı Data URL olarak kodlar; renklerdeki `#`, boyutlardaki `%` gibi karakterleri kaçış işlemine tabi tutar, dosya adından sonraki `#id` korunur.
- `webc dl`, SVG dosyalarını ve göreli yolları korur. `webc pub`, yalnızca bir bileşenin kullandığı grafikleri bileşen stiline satır içi olarak yerleştirir. Birden fazla bileşen aynı grafiği referans aldığında, paylaşılan bir `svg/<hash>.js` dosyası oluşturulur ve ilgili bileşenler tarafından içe aktarılır.
- Çevrimiçi sitelerde varsayılan olarak 4 KiB'ı geçmeyen SVG'ler satır içi kullanılır, daha büyük grafikler ayrı dosya olarak dışa aktarılır. Tekrarlayan satır içi grafikler CSS değişkenleri üzerinden yeniden kullanılır. Çevrimdışı uygulama, grafikleri `app.js` içine paketler.
