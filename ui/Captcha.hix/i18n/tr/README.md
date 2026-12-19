# hix istekleri için doğrulama kodu entegrasyonu

[hix](https://crates.io/crates/hix) Rust arka ucu, doğrulama kodu isteklerini işlemek için [hix_captcha](https://crates.io/crates/hix_captcha) kullanır; soru üretme ve doğrulamayı [captcha_verify](https://crates.io/crates/captcha_verify) aracılığıyla gerçekleştirir. Ön uçta `webc add Captcha.hix` çalıştırıldığında doğrulama kodu bileşeni ve ağ bağımlılıkları birlikte yüklenir.

## Yerel demo

Hix deposunun `demo` dizininde `./build.sh` komutunu çalıştırın, ardından `PORT=18762 ./target/debug/hix_demo` komutunu çalıştırın. Bu sayfadaki etkileşimli demo, `POST /captcha` üzerinden gerçek soruları alır; soru görseli boyutlarını ve WebP dosya boyutunu gösterir. Tüm noktalar doldurulduktan sonra `todo.verify` çağrılır ve Rust tarafından doğrulanır. Yanlış cevap verildiğinde yeni bir soru döner, yapılacaklar verileri değişmeden kalır.

Sadece tarayıcı içinde denemek istiyorsanız [Captcha](https://webc.site/zh/ui/Captcha) çevrimdışı demosunu açın.

## Tüm site varsayılan yapılandırması

`webc add api` çalıştırdıktan sonra [init(url)](https://webc.site/zh/ui/api) çağrılır. `ui/Captcha.hix/default.js` doğrulama kodu açılır penceresine zaten bağlanmıştır. Bu dosya yalnızca soru alma işlevini yapılandırır; cevap adaptör tarafından orijinal RPC'ye geri iletilir.

Doğrulama gerektiren istekler sıraya alınır. Sadece mevcut isteğin sırası geldiğinde açılır pencere açılır ve doğrulama kodu bileşeni yüklenir; bu sırada `Load` görüntülenir. İstek iptal edildiğinde veya site oturumu sonlandırıldığında, süresi dolmuş doğrulama kodları eklenmez.

## Doğrulama kodunu ayrı olarak etkinleştirme

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Soru alma işlemini özelleştirme

`ui/Captcha.hix/default.js` dosyasını düzenleyin. `init(fetchChallenge)` soru alma işlevini kaydeder ve iptal işlevini döndürür. Varsayılan `load(signal)` bir `AbortSignal` alır ve `Promise<Uint8Array>` döndürür.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Işık akışıyla nokta seçimi

Varsayılan olarak her soru bir turdur. Bileşen, sunucudan dönen animasyonlu WebP'yi doğrudan tarayıcıya iletir ve üç ipucu simgesini sırayla gösterir. Kullanıcı tüm noktaları doldurduğunda adaptör, soru kimliğini ve orijinal görsel koordinatlarını cevap olarak kodlar ve mevcut çağrıyı yeniden dener. Soru değiştirildiğinde önceki animasyonun ve ipucu görselinin geçici adresleri serbest bırakılır.

## Soru alma ve gönderme sonuçları

- `POST /captcha` isteğinin yanıt gövdesi, hix ikili formatındaki sorudur. Adaptör bunu `[seed, round_li, width, height]` olarak çözümleyerek [Captcha](https://webc.site/zh/ui/Captcha) bileşenine iletir. İstek başarısız olursa bir hata fırlatılır.
- `send(answer)` kodlanmış cevabı kullanarak orijinal RPC'yi yeniden dener. Yeniden doğrulama koduyla karşılaşıldığında soru baytları döndürülür; boş bayt dizisi sorunun yeniden alınması gerektiğini belirtir. `true` döndürülmesi doğrulama kodu akışının sona erdiğini ifade eder; orijinal RPC'nin iş sonucu veya hatası yine orijinal çağırıcı tarafından alınır.
- Normal veya akışlı isteklerin ilk çerçevesi `STATE_CAPTCHA` aldığında açılır pencere otomatik olarak görüntülenir. Mevcut bir soru varsa doğrudan gösterilir; soru eksikse veya yenile simgesine tıklandığında `POST https://api.example.com/v1/captcha` isteği yapılır.
- İstemci, orijinal çağrıyı ayrı olarak yeniden dener ve cevabı istek gövdesindeki `extra_li` alanına `EXTRA_CAPTCHA_ANSWER` türünde yazar. Cevap doğrudan ikili formatta kullanılır, diğer genişletmeler değiştirilmeden korunur. Yanlış cevap verildiğinde aynı açılır pencerede yeni bir soru gösterilir. Önce doğrulama yapıp ardından iş isteğini göndermek gerektiğinde `reqCap` veya `streamCap` çağrılır.
- Birden fazla istek için açılır pencereler sırayla görüntülenir ve her biri kendi cevabını gönderir. Açılır pencere kapatıldığında ilgili istek `AbortError` ile sonlanır. Site değiştirilmeden önce `unset()` çağrılarak açılır pencere kapatılır, sıra iptal edilir ve yapılandırma temizlenir.
