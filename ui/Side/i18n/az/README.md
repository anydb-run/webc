# Side Yan çəkmə paneli

Şüşə effekti ilə çıxan yan çəkmə komponenti; `ui/Scroll` virtual sürüşdürmə, maska ilə bağlanma, Esc qısa yolu və mobil sürüşdürmə jesti ilə bağlanma daxildir.

## İstifadə

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Çəkmənin məzmunu'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametrlər

- `dom`: çəkmə düyününün yerləşdirildiyi ana konteyner
- `side`: çıxma istiqaməti; seçilənlər: `'left'` (sıfır), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: məzmunun render edilməsi üçün geri çağırma; təmizləmə funksiyası qaytara bilər
- `onClose`: bağlanarkən işə salınan geri çağırma

`{ open, close, toggle, isOpen, body, sync, unmount }` obyektini qaytarır.
