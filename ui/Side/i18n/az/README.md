# Side Yan çəkmə paneli

Şüşə effekti ilə çıxan yan çəkmə komponenti; `ui/Scroll` virtual sürüşdürmə, maska ilə bağlanma, Esc qısa yolu və mobil sürüşdürmə jesti ilə bağlanma daxildir.

## İnteqrasiyanın əsas məqamları

Hostu və `render(body, close)` funksiyasını ötürərək bir çekmeçə yaradın, göstərmək üçün `open()` metodunu çağırın. `close()` çekmeçəni gizlədir və məzmunu saxlayır, isteğe bağlı `onClose()` funksiyası da bununla birlikdə icra olunur. Məzmunu daimi silmək üçün `unmount()` metodunu çağırın; bu zaman məzmunu render edən funksiyanın qaytardığı təmizləmə məntiqi də icra olunur.

## İstifadə

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Çəkmənin məzmunu'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametrlər

- `dom`: çəkmə düyününün yerləşdirildiyi ana konteyner
- `render(body, close)`: məzmunun render edilməsi üçün geri çağırma; təmizləmə funksiyası qaytara bilər
- `side`: çıxma istiqaməti; seçilənlər: `'left'` (sıfır), `'right'`, `'top'`, `'bottom'`
- `onClose`: bağlanarkən işə salınan geri çağırma

`{ open, close, toggle, isOpen, body, sync, unmount }` obyektini qaytarır.
