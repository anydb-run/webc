# Işık Akışı Seçim Doğrulama Kodu

Yukarıdaki talimatlara göre, akan nebulanın içindeki üç şekli sırayla tıklayın. İşaretlenmiş sayıya tıklayarak o ve sonrasındaki tıklamaları geri alabilirsiniz. Soruyu değiştirmek için yenileme düğmesine tıklayın.

`webc add Captcha` komutunu çalıştırarak bileşeni yükleyin; geri çağırma aracılığıyla soruyu ve doğrulama sonucunu sağlayın. [hix](https://crates.io/crates/hix) arka ucu kullanıldığında doğrudan `webc add Captcha.hix` komutunu çalıştırın; bkz. [Doğrulama Kodu Entegrasyonu](https://webc.site/zh/ui/Captcha.hix).

## Varsayılan Entegrasyon

[api](https://webc.site/zh/ui/api) aracılığıyla tüm site isteklerini başlattıktan sonra, `Captcha.hix/default.js` otomatik olarak bir soru alır, [Box](https://webc.site/zh/ui/Box) penceresini açar ve cevabı kullanarak orijinal isteği yeniden dener. Sayfada artık bir açılır pencere oluşturmanıza veya gönderim işlevi kaydetmenize gerek kalmaz.

## Bağımsız Entegrasyon

Soru alma ve gönderim işlemlerinin her ikisi de zorunludur; her doğrulama bağımsız olarak başlatılır.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Soru Alma ve Doğrulama Geri Dönüş Değerleri

Her iki geri çağırma da doğrudan bir dizi döndürebilir veya asenkron olarak aynı diziyi döndürebilir. Sabitler `./ui/Captcha/_.js` dosyasından içe aktarılır.

- `load(signal)` bir soru olan `[seed, round_li, width, height]` dizesini döndürür. `seed`, gönderim sırasında olduğu gibi geri aktarılan soru tanımlayıcısıdır; genişlik ve yükseklik orijinal görüntü piksellerini kullanır.
- `round_li` içindeki her tur `[kind, hint_li, image]` şeklindedir. Seçim sorusunun `kind` değeri `KIND_ICON`'dur (numara 1). `hint_li`, tıklama sırasına göre SVG Blob'larını içerir; tıklama sayısı `hint_li.length` ile belirlenir. `image` ise animasyonlu WebP Blob'udur.
- `submit(seed, click_li, signal)` tura göre birleştirilmiş orijinal görüntü koordinatlarını `[[x, y], ...]` olarak alır. Başarılıysa `[PASS]` döndürür. Yanlış cevapta `[RETRY]` döndürüldüğünde bileşen `load` işlevini yeniden çağırır; `[RETRY, next]` döndürüldüğünde ise doğrudan bir sonraki soru gösterilir. `next`'in formatı `load`'un dönüş formatıyla aynıdır.
- İstek hatası durumunda bir hata fırlatılır; hâlâ bağlı olan bileşen 3 saniye bekledikten sonra yeni bir soru alır. Her iki geri çağırma da `AbortSignal` parametresi alır; bileşen ayrıldığında mevcut istek iptal edilir.

## Bağlama ve Açılır Pencere

- `mount(dom, onDone?, challenge?)` bir ayrılma işlevi döndürür. Başarılı olduktan sonra `onDone()` çağrılır.
- `open(signal?, challenge?, dom?)` bağlı açılır pencereyi açar; başarılı olursa `true`, kapatıldığında veya iptal edildiğinde `false` döndürür. Mevcut bir soru ve belirtilen bir açılır pencere kapsayıcısı iletilebilir.
- Yerleşik kullanım için `const unmount = mount(dom, onDone)` kullanın; sayfadan ayrılırken `unmount()` çağırın.
- Sadece yerleşik kullanım için varsayılan dışa aktarma olan `Captcha(dom, load, submit, onDone?, challenge?)` da kullanılabilir; bu durumda da soru alma ve gönderim işlevleri konuma göre iletilir.
- Çözülmüş bir `challenge` iletildiğinde ilk soru alma işlemi atlanabilir.

## Yerel Demo

Demo, sitenin `/captcha/` dizininden statik dosyaları yükler ve Web Worker içinde sunucuyla ortak kullanılan Rust kodunu çalıştırır. Düzen, parçacık çizimi, animasyonlu WebP kodlama ve seçim doğrulama işlemlerinin tümü tarayıcı içinde gerçekleştirilir; iş API'sine bağlanmaya gerek yoktur.

Yerleşik ve açılır pencere modları her biri mevcut soruyu kendisi tutar. Yenileme işlemi eski soruyu değiştirir; yanlış cevap veya süre dolduğunda yeni bir soru oluşturulur. Açılır pencerenin kapatılması veya bileşenin ayrılması, ilgili Worker'ı sonlandırır.

Demoyu güncellerken `captcha_verify` dizininde `./wasm.sh` ve `bun tests/wasm.js` komutlarını çalıştırın; `npm/` içindeki `captcha_verify.js` ve `captcha_verify_bg.wasm` dosyalarını birlikte sitenizin `public/captcha/` dizinine kopyalayın.

Resmi entegrasyonda soru ve doğrulama cevabı sunucu tarafından oluşturulur; tarayıcı ise alınan animasyonu doğrudan oynatır. Bileşen, yalnızca soru görselinin alanına göre orijinal görüntü koordinatlarını hesaplar; ölçekleme veya satır değiştirme işlemleri ipucu çubuğunu tıklama konumuna dahil etmez.
