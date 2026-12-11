# Side Yan Çekmece Paneli

Glassmorphism tarzı kayarak açılan yan çekmece bileşeni; dahili `ui/Scroll` sanal kaydırma, üst katman (maske) ile kapatma, Esc kısayolu ve mobil kaydırma hareketi ile kapatma özelliklerine sahiptir.

## Kullanım

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Çekmece içeriği'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametreler

- `dom`: Çekmece düğümünün bağlanacağı üst kapsayıcı
- `side`: Kayma yönü; seçilebilir değerler: `'left'` (varsayılan), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: İçerik oluşturma geri çağırma fonksiyonu; temizleme fonksiyonu döndürebilir
- `onClose`: Kapatıldığında tetiklenen geri çağırma fonksiyonu

`{ open, close, toggle, isOpen, body, sync, unmount }` döndürür.
