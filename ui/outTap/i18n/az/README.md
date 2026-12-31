# Elementin xaricində klikləməni izləmək

Səhifədə klikləmə hadisəsini izləyir; klikləmə müəyyən edilmiş kök düyünün daxilində olmadıqda geri çağırmanı işə salır. Üzgü qatların, açılan menyunun bağlanması üçün uyğundur.

## Birləşdirmənin əsas nöqtələri

Qorunmalı kök düyünü və `fn(event)` ötürün. Kök düyün və onun alt düyünləri daxilindəki kliklər nəzərə alınmayacaq. Sürüşmə paneli bağlandıqda qaytarılan əlaqəni ləğv etmə funksiyasını çağırın, yenidən açıldıqda isə əlaqəni yenidən qurun, beləliklə gizlədilmiş sürüşmə paneli kliklərə cavab verməsin.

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
