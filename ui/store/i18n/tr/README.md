# Yerel kalıcı anahtar-değer okuma/yazma

Tarayıcı `localStorage`'unun dize okuma/yazma işlemlerini güvenli bir şekilde sarmalar; SSR veya depolama izni olmayan ortamlarla uyumludur.

## Erişim Noktaları

Boş olmayan bir depolama anahtarı ve değer dizesi iletin. `storeRead(key)`, kayıt bulunmadığında veya depolama kullanılamadığında boş bir dize döndürür. Yapılandırılmış verilerin kaydedilmesi gerektiğinde kodlama yöntemi çağırıcı tarafından seçilir. Bileşenler, tercihlerin birbirinin üzerine yazılmasını önlemek için bağımsız anahtarlar kullanmalıdır.

## Kullanım örnekleri

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Dışa aktarılan arayüzler

- `storeRead(key)`：Dize anahtar-değerini okur; depolama ortamı yoksa veya değer boşsa boş bir dize döndürür
- `storeWrite(key, val)`：Dize anahtar-değerini yazar; `key` boşsa veya ortam desteklemiyorsa sessizce atlar
