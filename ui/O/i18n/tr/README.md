# Mavi halka bölümlendirme alt başlığı

`#0071e3` mavi içi boş halka işaretiyle hafif bir bölüm başlığı; sağ tarafa ek kontrol yuvası bağlamayı destekler.

## Erişim Noktaları

Yalnızca `O(dom, title)` geçirmek, alt bölüm başlığı oluşturmak için yeterlidir. Sağ tarafta işlem düğmeleri yerleştirilmesi gerektiğinde `rightRender(extra)` sağlayın ve olay bağlantı kaldırma fonksiyonunu başlık bileşeninin temizlemesi için geri dönüş değeri olarak iletin. `setTitle(text)` ile başlık güncellendiğinde sağdaki içerik korunur.

## Kullanım örneği

```js
const [setTitle, unmount] = O(section_el, 'Bileşen Dokümantasyonu')
```

## Parametreler ve dönüş değeri

- `dom`: Bağlanacak ana düğüm
- `title`: Başlık metni
- `rightRender(extra)`: İsteğe bağlı sağ yuva oluşturma işlevi; temizleme işlevi döndürebilir
- `[setTitle, unmount]` döndürür: Başlık güncelleme işlevi ve ayırma temizleme işlevi
