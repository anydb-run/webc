# Üst-üstə yığılan yüngül mesaj bildiriş zolağı (adi və xəta vəziyyətlərini dəstəkləyir)

Ekranın yuxarı sağ küncündə əl ilə bağlanabilən və ya avtomatik yoxa çıxan üzən mesaj zolaqlarını yığılmış formada göstərir, Web və Lynx ilə uyğundur.

## İstifadə nümunəsi

```js
import { toast, toastErr } from './Toast/_.js'

toast('Dəyişikliklər saxlanıldı', 3)
toastErr('Şəbəkə sorğusu uğursuz oldu')
```

## Parametrlər və ixrac

- `toast(msg_or_render, timeout_s = 5, dom, cls)`：bildiriş çubuğunu göstərir və `close()` bağlıq funksiyasını qaytarır, `timeout_s = 0` olduqda avtomatik bağlanmır
- `toastErr(msg_or_render, timeout_s = 5, dom)`：qırmızı xəta üslublu bildiriş çubuğunu göstərir
- Standart ixrac `toast` ilə eynidir
