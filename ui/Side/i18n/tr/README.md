# Side Yan Çekmece Paneli

Glassmorphism tarzı kayarak açılan yan çekmece bileşeni; dahili `ui/Scroll` sanal kaydırma, üst katman (maske) ile kapatma, Esc kısayolu ve mobil kaydırma hareketi ile kapatma özelliklerine sahiptir.

## Erişim noktaları

Host'u ve `render(body, close)` fonksiyonunu geçirerek bir çekmece oluşturun, `open()` çağırarak gösterin. `close()`, çekmeceyi gizler ve içeriği korur; isteğe bağlı `onClose()` de bu işlemle birlikte çalışır. Kalıcı olarak kaldırmak için `unmount()` çağırın; bu işlem, içerik render fonksiyonunun döndürdüğü temizlik mantığını da birlikte yürütür.

## Kullanım

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Çekmece içeriği'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametreler

- `dom`: Çekmece düğümünün bağlanacağı üst kapsayıcı
- `render(body, close)`: İçerik oluşturma geri çağırma fonksiyonu; temizleme fonksiyonu döndürebilir
- `side`: Kayma yönü; seçilebilir değerler: `'left'` (varsayılan), `'right'`, `'top'`, `'bottom'`
- `onClose`: Kapatıldığında tetiklenen geri çağırma fonksiyonu

`{ open, close, toggle, isOpen, body, sync, unmount }` döndürür.
