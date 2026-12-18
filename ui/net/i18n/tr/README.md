# Küresel ağ ve arayüz yapılandırması

`@i18n.site/icode/hix/net.js` tabanına dayanan hafif küresel yapılandırma ve istek aracı modülü; `globalThis.fetch` nesnesini değiştirmez.

- `netConf(opt_li)`: `[anahtar_sabit, değer]` demet listesiyle küresel API öneki, aktarım katmanı, doğrulama kodu işleyicisi ve hata geri çağırma işlevini yapılandırır
- `apiUrl(path)`: Göreceli yolları küresel `NET_API` (`CONF[NET_BASE]`) öneğine ekler; mutlak adresleri olduğu gibi döndürür
- `fReq` / `fTxt` / `fJson` / `fBin`: Varsayılan olarak kimlik bilgilerini taşır ve mevcut `@webc.site/i18n` dil başlığı olan `accept-language` başlığını otomatik ekler; ağ hatası veya başarısız durumlar `NET_ON_ERR` geri çağırma işlevini otomatik tetikler
- `fRaw(url, init)`: `apiUrl` ile birleştirir, kimlik bilgilerini ve `accept-language` başlığını taşır ve `[status, Uint8Array]` döndürür; durum kodlarını kendisinin ayırt etmesi gereken ikili etkileşim bileşenleri için kullanılır
- `optPick(opt_li, key)`: `[[anahtar, değer], ...]` listesinden son yazılanın öncekileri geçersiz kıldığı sırada yapılandırma öğesini okur

## Yapılandırma öğesi sabitleri

- `NET_API`: Ana API öneki; `set(NET_BASE, val)` ile ayarlanır
- `NET_FETCH`: Özel aktarım işlevi `(url, init) => Promise<Response>`; `null` geçilerek yerel `fetch` işlevine geri dönülür
- `NET_ON_CAPTCHA`: `set(ON_CAPTCHA, fn)` ile kaydedilen doğrulama kodu işleme işlevi
- `NET_ON_ERR`: Küresel hata geri çağırma işlevi `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Küresel arayüz önekini, doğrulama kodu açılır penceresini ve hata uyarılarını yapılandırın
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
