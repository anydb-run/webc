# Elementin xaricində klikləməni izləmək

Səhifədə klikləmə hadisəsini izləyir; klikləmə müəyyən edilmiş kök düyünün daxilində olmadıqda geri çağırmanı işə salır. Üzgü qatların, açılan menyunun bağlanması üçün uyğundur.

## İstifadə nümunəsi

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Parametrlər və qaytarılan dəyər

- `root`: Sərhəd konteyner düyünü; daxilindəki klikləmələr geri çağırmanı işə salmır
- `fn(event)`: Xarici sahəyə klikləndikdə işə salınan geri çağırma funksiyası
- Qlobal klikləmə izləməsini silmək üçün istifadə olunan təmizləmə funksiyasını qaytarır
