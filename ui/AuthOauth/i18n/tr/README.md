# Üçüncü taraf yetkilendirme ile giriş eklentisi

[Auth](../Auth/) için tasarlanmış bağımsız bir üçüncü taraf hesap giriş eklentisidir; isteğe bağlı olarak yetkilendirme geri çağrılarını ve platform listesini enjekte eder, ayrıca giriş formu açıldığında [DropBar](../DropBar/) bileşenini dinamik olarak yükler.

## Kullanım

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Parametreler konuma göre aktarılır: `(authorize, provider_li)`.
- Her bir öğe şu formattadır: `[Görünen Ad, CSS Sınıf Adı, Platform Sayısal ID]`; kimliklerin `1` ile `8` arasında olmaması gerekir.
- `provider_li.js` dosyası, yaygın olarak kullanılan dokuz platformu ve bunlara ait simge stillerini içerir; özel bir platform tanımlarken bu dosyayı içe aktarmak zorunlu değildir.
