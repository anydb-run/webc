# Şeffaf, yüzen tavan navigasyon çubuğu

Çerçevesiz, şeffaf çift taraflı yuvalı navigasyon çubuğu; kaydırma konteyneriyle birlikte aşağı kaydırıldığında otomatik gizlenir, yukarı kaydırıldığında yeniden görünür.

## Kullanım örneği

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Parametreler ve dönüş değerleri

- `dom`: Bağlanacak ana düğüm
- `scroll_view`: İsteğe bağlı kaydırma izleme konteyneri; sağlandığında aşağı kaydırınca gizleme, yukarı kaydırınca gösterme özelliği etkinleşir
- `[left, right, unmount]` döndürür: Sol ve sağ yuva konteynerleri ile kaldırma/temizleme işlevi
