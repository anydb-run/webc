# Mavi halka bölümlendirme alt başlığı

`#0071e3` mavi içi boş halka işaretiyle hafif bir bölüm başlığı; sağ tarafa ek kontrol yuvası bağlamayı destekler.

## Kullanım örneği

```js
const [setTitle, unmount] = O(section_el, 'Bileşen Dokümantasyonu')
```

## Parametreler ve dönüş değeri

- `dom`: Bağlanacak ana düğüm
- `title`: Başlık metni
- `rightRender(extra)`: İsteğe bağlı sağ yuva oluşturma işlevi; temizleme işlevi döndürebilir
- `[setTitle, unmount]` döndürür: Başlık güncelleme işlevi ve ayırma temizleme işlevi
