# Site isteği yapılandırması

Bileşeni kurmak için `webc add net` komutunu çalıştırın, site istek adresini `init(url)` ile yapılandırın.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)`, tam bir HTTP veya HTTPS adres dizesi kabul eder. İstek yolu tek bir `/` ile başlar; örneğin `apiUrl('/user')`. Adres yapılandırılmamışsa çağrı hata verir.
- `setFetch(fn)`, aktarım fonksiyonu `(url, init) => Promise<Response>` enjekte eder. `langFetch`, gönderimden önce dil başlığını ekler.
- `setOnError(fn)` geri çağrısı, istek adresi ile durum kodunu veya hata nesnesini alır. Manuel sonlandırma, hata geri çağrısını tetiklemez.
- Siteden ayrılırken `offError()` ile geri çağrısının kaydını kaldırın, `unset()` ile adres bağını çözün.

## HTTP arayüzü dönüş değerleri

`apiUrl(path)` birleştirilmiş tam web adresi dizgisini döndürür. Aşağıdaki istek fonksiyonlarının tümü `(path, init?)` alır ve varsayılan olarak kimlik bilgilerini ve mevcut dil başlığını taşır. Sonucu okumak için `await` kullanın.

- `fReq` orijinal `Response` nesnesini döndürür; yanıt başlıkları veya akışı okunabilir.
- `fTxt` metin dizgisini döndürür; boş metin durumunda boş dize döndürür.
- `fJson` ayrıştırılmış JSON değerini döndürür; boş metin durumunda `undefined` döndürür, biçim hatası durumunda ayrıştırma istisnası atılır.
- `fBin` bir `Uint8Array` döndürür; doğrulama kodu gibi ikili verileri okumak için uygundur.
- `fRaw` `[status, bytes]` döndürür; bunlar sırasıyla sayısal durum kodu ve `Uint8Array`'dir. Birleşik HTTP durum denetimini ve hata geri aramasını atlar; ağ istisnaları doğrudan atılır.

İlk dört fonksiyon `fReq`'un hata işleme mekanizmasını paylaşır. Ağ isteği başarısız olduğunda orijinal hata atılır. HTTP durumu 2xx, 0, 301 veya 304 ise yanıt döndürülür; diğer durumlarda hata geri araması tetiklenir ve orijinal `Response` nesnesi atılır.
