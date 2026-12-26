# webc

Minimalist, framework-free functional Web component system and build toolchain.

Her bileşen; kaynak kodu, stilleri, çok dilli girdileri ve önizleme giriş noktasını bağımsız bir dizinde barındırır; derleme aşamasında sıfır npm bağımlılığı içeren, doğrudan indirilip düzenlenebilecek veya çevrimiçi URL `import` ile kullanılabilen yerel ESM çıktıları üretilir.

[oxc-parser](https://www.npmjs.com/package/oxc-parser) tabanlı; derleme döneminde `$i18n` çağrılarını dönüştürür, geliştirme sırasında anahtar adıyla kelime çözümler, yayınlama sırasında dizi indeksiyle çözümler, dil değiştirildiğinde arayüz metinlerini yerinde yeniler ve sayfa yenileme gerektirmez.

Geliştirme aşamasında girdiler bileşen bazında ihtiyaca göre yüklenir ve sıcak güncelleme desteklenir; bağımsız yayın paketleri ile bileşen demosu, ilgili dil paketlerini bileşen bazında gecikmeli olarak yükler; sitenin ana metinleri dile göre içerik özet dosyalarına birleştirilir, isteğe bağlı olarak nesne depolamaya yüklenebilir veya yerel dizine yazılabilir.

## Geliştirme Rehberi

- [Bileşen geliştirme akışı](./dev.md): dört katmanlı yeniden kullanım mimarisi, iskelet oluşturma, mantık yazımı ve kabul süreci
- [Stil ve kesintisiz tasarım spesifikasyonu](./styl.md): `Lg`/`Bg`/`Btn` temel sistemi, sınıf adı çakışma önleme ve sıvı cam standardı
- [Demo yazma ve hata ayıklama rehberi](./demo.md): sıfır arka uç önizleme, ihtiyaca göre çok dillilik, sıcak güncelleme ve tarayıcı kabul kontrol listesi
- [Derleme anı çok dillilik ve dokümantasyon spesifikasyonu](./i18n.md): girdi biçimi, `$i18n` makrosu, dinamik veri kaynaklarının duyarlı tazelemesi ve çeviri

## Yükleme

Komut satırı aracını global olarak yükleyin (öncelikle [Bun](https://bun.sh/) kurulumu gereklidir):

```sh
bun i -g @webc.site/cli
```

Bu depoda kaynak kod üzerinde geliştirme yaparken, bağımlılıklar kurulduktan sonra betikler aracılığıyla hızlı çalıştırma yapılabilir:

```sh
bun i
bun dev
bun test
```

## Kullanım

Bileşen oluşturma, vitrin sitesi önizlemesini başlatma, bağımsız bileşen paketlerini iki adımla derleme ve tüketici projeye indirme:

```sh
# Yeni bileşen iskeletini oluşturma
webc new Alert

# Tüm bileşenler için vitrin sitesi önizlemesini başlatma (tarayıcıda http://127.0.0.1:3000 adresini ziyaret edin)
webc dev

# Tek bileşen için izole hata ayıklamayı başlatma (tarayıcıda http://127.0.0.1:3000 adresini ziyaret edin)
webc dev Copy

# Bağımsız statik vitrin sitesini derleyip yerel olarak önizleme (HTML + Islands + demo gecikmeli yüklenen dil paketleri)
webc site --preview

# Adım 1: Okunabilir, sıfır npm bağımlılığı içeren indirilebilir bileşenleri dist/dl'e derleme
webc dl

# Adım 2: dist/dl'den çevrimiçi URL referansı ve npm yayını içeren çift katmanlı paketleri dist/pub'a derleme
webc pub

# CDN veya yerel dizinden bileşenleri ve bağımlılıklarını ext/webc'ye npm kullanmadan indirir (package.json değiştirilmez)
webc add Copy Toast
```

İkinci adımda oluşturulan derleme çıktılarını tarayıcıda ya da ön yüz kodunda çevrimiçi URL üzerinden de doğrudan içe aktarabilirsiniz (saf stillendirme bileşenleri yalnızca yan etki olarak içe aktarılır):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Paket Yapısı

- [@webc.site/3d](../../pkg/3d/): WGSL shader sıkıştırıcı, Rspack yükleme aracı ve WebGPU doğrulama referans aracı; ayrıntılar için bkz. [3B Araçları Belgesi](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): Komut satırı aracı; iskelet oluşturma, hata ayıklama, çeviri, iki adımlı derleme, sıfır npm indirme ve statik site paketleme iş akışlarını birleştirir
- [@webc.site/compile](../../pkg/compile/): `$i18n` soyut sözdizimi ağacı derleyici, içe aktarma bağımlılık tarayıcısı ve `.nt` dil paketi derleme doğrulayıcısı
- [@webc.site/pugc](../../pkg/pugc/): Pug şablon derleyici; sunucu tarafında HTML render işlevleri ve tarayıcı tarafında artımlı DOM modülleri üretir
- [@webc.site/rsbuild](../../pkg/rsbuild/): Stylus doğrulama, genel başlangıç üreteç ve `$i18n` derleme dönüşümünü birleştiren [Rsbuild](https://rsbuild.dev/) eklentisi
- [@webc.site/site](../../pkg/site/): Pug ve Markdown tabanlı statik site ve demo modül motoru, ayrıntılar için [site derleme arayüzü](../../pkg/site/i18n/zh/README.md)

## Bileşen Dizinleri

- `ui/<modül_adi>/`: Bağımsız olarak referans alınabilir ve indirilebilir tüm birincil modüller, [ui/](../../ui/) altında düz olarak yer alır:
  - Saf JS araçları (küçük kamel adlandırma, örn. [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/) vb.): varsayılan olarak yalnızca `_.js` ve `i18n/<dil>/README.md` içerir (etkileşimli deneme gerektiren `dom` gibi modüller `demo/` de ekleyebilir), `_.styl` yoktur
  - Temel stillendirme bileşenleri (`style` sınıfı, büyük tukağalı adlandırma): yalnızca `_.styl` ve hiçbir JS dışa aktarması olmayan yan etki giriş noktası `_.js` (kendi stillerini ve bağımlı temel stilleri içe aktarır) içerir, `import 'https://.../Load.js'` biçiminde doğrudan referans alınır
  - Etkileşim ve tipografi bileşenleri (`ui` sınıfı, büyük tukağalı adlandırma): `_.js`, `_.styl`, `i18n/<dil>/README.md` ve `demo/` içerir; saf fonksiyon montaj arayüzlerini dışa aktarır
  - `i18n/<dil>/_.nt`: Tek katmanlı düz anahtar-değer girdileri, [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) şablon içerlemesini destekler
  - `demo/`: Bağımsız önizleme girişi ve demo'ya özel `demo/i18n/<dil>/_.nt` girdileri; `dl`/`pub` bileşen paketleri ile ana site dil paketleri derlenirken otomatik izole edilir, ana sayfaya paketlenmez
- `site/`: Bileşen vitrin sitesi montaj katmanı, bkz. [site/](../../site/); [site.nt](../../site/site.nt) ve Pug şablonlarına dayalı tam site iskeleti ve etkileşimli adalar

## Yerleşik Bileşenler

### Temel Stiller

- [Badge](../../ui/Badge/): Sıvı cam rozet etiketi
- [Bg](../../ui/Bg/): Kesintisiz ipek yumuşak ışık tuval arka planı
- [Btn](../../ui/Btn/): Sıvı cam birleşik düğme sistemi
- [DocGrid](../../ui/DocGrid/): İki ve üç sütunlu belge ızgara düzeni stilleri
- [Hero](../../ui/Hero/): Duyarlı ana sayfa ilk ekran yerleşim stilleri
- [Lg](../../ui/Lg/): Sıvı cam temel malzemesi ve tasarım jetonları
- [Load](../../ui/Load/): Saf CSS halka yükleme animasyonu ve yer tutucu kapsayıcı

### Etkileşimli Bileşenler

- [Bar](../../ui/Bar/) gecikmeli görünen üst yükleme ilerleme çubuğu
- [Back](../../ui/Back/): Yuvarlak buzlu cam geri düğmesi
- [Box](../../ui/Box/): Modaldı açılır pencere (örtü, kapatma düğmesi ve Esc ile kapatma destekler)
- [BoxMd](../../ui/BoxMd/) çok dilli Markdown belgelerini açılır pencerede gösterir
- [Auth](../../ui/Auth/) çoklu hesap oturumlarını yönetir; e-posta, telefon, üçüncü taraf giriş, kayıt ve şifre sıfırlama seçeneklerini isteğe bağlı olarak entegre eder
- [Captcha](../../ui/Captcha/) Callback ile tıklamalı CAPTCHA entegrasyonu, yerleşik, açılır pencere ve çevrimdışı demo modlarını destekler
- [Captcha.api](../../ui/Captcha.api/) İkili HTTP ile CAPTCHA entegrasyonu, Bun sunucu tarafı örneğiyle birlikte
- [Card](../../ui/Card/): Kesintisiz buzlu cam kart ve listesi
- [CmdTab](../../ui/CmdTab/): Komut satırı ve kurulum kaynağı sekme değiştirme konteyneri
- [Copy](../../ui/Copy/): Tek tıkla kopyalama simge düğmesi bileşeni (baloncuğu ve otomatik sıfırlama ile)
- [Http404](../../ui/Http404/) etkileşimli 404 sayfası ve geri bağlantısı sağlar
- [I18n](../../ui/I18n/): Çoklu dil değiştirme düğmesi ve sanal kaydırmalı seçim açılır penceresi
- [Input](../../ui/Input/): Hareketli etiketli sıvı cam giriş alanı (RTL ve hata durumunu destekler)
- [InputCode](../../ui/InputCode/) doğrulama kodu gönderir ve hesaba göre yeniden gönderim geri sayımını yönetir
- [InputPassword](../../ui/InputPassword/) görüntüleme ile gizleme arasında geçiş yapılabilen şifre giriş alanı
- [Menu](../../ui/Menu/): Buzlu cam kenar çubuğu navigasyon menüsü
- [Nav](../../ui/Nav/): Şeffaf, sabitlenmiş ve kayan navigasyon çubuğu
- [NavMenu](../../ui/NavMenu/): Duyarlı üst navigasyon çubuğu ve mobil çekmece menüsü
- [LinkMenu](../../ui/LinkMenu/) Üst çubuk dış bağlantı menüsü, platform simgelerini ve tek bağlantıyla doğrudan erişimi destekler
- [Pop](../../ui/Pop/): Hafif, cam görünümlü, kayan baloncuğu uyarı bileşeni
- [Scroll](../../ui/Scroll/): Hafif, sanal ve katmanlı kaydırma çubuğu konteyneri
- [Search](../../ui/Search/): Global komut paneli arama bileşeni (dil değiştirme ve yenilemesiz güncellemeyi destekler)
- [DropMenu](../../ui/DropMenu/) üçgen düğmeyle açılan eylemler; klavye navigasyonu ve kaydırma kabını destekler
- [DropChoice](../../ui/DropChoice/) seçili seçeneği soldaki okla belirten tek seçim açılır menü
- [DropGrid](../../ui/DropGrid/) üçgen düğmeyle açılan otomatik düzenlenmiş simge menüsü
- [DropBar](../../ui/DropBar/) satır genişliğine sığmayan simge düğmelerini menüye toplar
- [Select](../../ui/Select/): Sıvı cam açılır liste seçici (dinamik seçenek yenilemeyi destekler)
- [Side](../../ui/Side/): Sağa ve sola kayarak açılan buzlu cam çekmece paneli
- [Tab](../../ui/Tab/): Sekme değiştirme bileşeni (kesintisiz içbükey köşe, sekme güncellemesi ve kalıcılığı destekler)
- [TagFilter](../../ui/TagFilter/) etikete göre zaman çizelgesi kartlarını süzer
- [Timeline](../../ui/Timeline/): Yıl gruplu blog zaman çizelgesi kenar çubuğu ve mobil çekmece
- [Toast](../../ui/Toast/): Yığınlı, hafif mesaj uyarı çubuğu (standart ve hata durumlarını destekler)
- [Toc](../../ui/Toc/): Metinle birlikte kayan ve vurgulanan kayan içindekiler paneli

### İçerik düzeni

- [Code](../../ui/Code/): Açık renkli kod gösterim konteyneri ve tek tıkla kopyalama
- [H1](../../ui/H1/): Ortalanmış metalik gradyan başlık
- [Md](../../ui/Md/): Hafif ve güvenli Markdown işleme bileşeni (hidrate edilmiş kod bloğu kopyalama düğmesi ile)
- [O](../../ui/O/): Mavi halkalı bölüm alt başlığı

### 3B Varlıklar

- [Logo3d](../../ui/Logo3d/): Resmî web sitesi ana sayfası 3B logosu; girişte oblik kesim, geri sektirmeli üzerine gelme ve tıklama ile yeniden oynatma
- [Stage3d](../../ui/Stage3d/): 3B tuval ile statik yedek görsel arasında geçiş kapsayıcısı
- [Text3d](../../ui/Text3d/): Çok dilli 3B metin renderı
- [TextReveal](../../ui/TextReveal/): Karakter karakter ve kelime kelime ortaya çıkma animasyonu
- [Word3d](../../ui/Word3d/): İkonla senkronize 3B logotip

### Saf JS araçları

- [$i18n](../../ui/$i18n/) dil paketini yükler, dili değiştirir ve terim değişikliklerine abone olur; ayrıntılar için [çok dilli çalışma zamanı](../../ui/$i18n/i18n/zh/README.md).

- [dom](../../ui/dom/) düğümleri, olayları ve sökme işlevlerini yeniden kullanır
- [ease](../../ui/ease/): Animasyon ilerlemesi, interpolasyon ve yumuşatma fonksiyonları
- [key](../../ui/key/): Klavye giriş durumu tespiti ve erişilebilir tetikleme
- [lazyMount](../../ui/lazyMount/): İzleme alanı üzerinden yavaş yüklenen, yüksek maliyetli gösterimler veya modüller
- [link](../../ui/link/): Aynı kaynak bağlantı engelleme ve harici bağlantılar için `_blank` işaretleme
- [markdown](../../ui/markdown/): Sıfır düzenli ifade kullanan durum makinesi Markdown ayrıştırıcısı ve güvenlik filtresi
- [math](../../ui/math/): İsteğe bağlı yüklenen, sıfır düzenli ifade kullanan TeX'ten MathML'e derleyici
- [net](../../ui/net/): site API ön ekini, iletim işlevini ve HTTP hata geri çağrmasını yapılandırır
- [outTap](../../ui/outTap/): Element dışı tıklama dinleyicisi
- [router](../../ui/router/) istemci yönlendirmesini, sayfa yüklemeyi ve görünüm geçişini işler
- [rx](../../ui/rx/): Minimal, duyarlı değer konteyneri ve türetilmiş abonelikler
- [scrollHide](../../ui/scrollHide/): Aşağı kaydırıldığında gizleyen, yukarı kaydırıldığında gösteren
- [scrollSpy](../../ui/scrollSpy/): Belge başlık konumunu izleyen kaydırma dinleyicisi
- [store](../../ui/store/): Yerel, kalıcı anahtar-değer okuma/yazma
- [textFit](../../ui/textFit/): Ekran dışı tuval ölçümü ve dinamik programlamayla yazı boyutu otomatik uyarlama
- [textSegment](../../ui/textSegment/): Kelime ve grafikem bazında metin bölme
- [wgpu](../../ui/wgpu/): Hafif WebGPU çalışma zamanı temel işlemleri ve ortak shader parçaları

## Test ve doğrulama

Depo kök dizininde `bun test` komutunu çalıştırarak tüm testleri çalıştırabilirsiniz; testler şunları kapsar:

- `$i18n` derleme zamanı yeniden yazma, bağımlılık taraması, `demo/` girdi sınırlarının izole edilmesi ve `.nt` doğrulaması
- Başsız bileşen çalışma zamanı, sıfır düzenli ifade kullanan Markdown/MathML ayrıştırıcısı ve çoklu dil gerçek zamanlı geçişi
- İki adımlı dağıtım derlemesi (`dl` -> `pub` -> `add`), CLI iş akışı ve bağımsız statik gösterim sitesi derlemesi

## Çeviri yapılandırması

`webc tran` komutunu çalıştırdığınızda veya derleme komutuna `--tran` parametresini eklediğinizde, [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) aracılığıyla `.nt` girdileri ve belgeler çevrilir.

Depo kök dizinindeki [i18n.nt](../../i18n.nt) örneği:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`: Taranacak çeviri dizinleri için joker karakter
- `from`: Kaynak dil kodu
- `to`: Hedef dil kodları listesi; belirtilmezse araçta yerleşik tüm hedef dillere çeviri yapılır

Her alt paketin arayüz açıklamaları ve komut satırı parametrelerinin tam listesi için [CLI belgelerine](../../pkg/cli/i18n/zh/README.md) bakın.
