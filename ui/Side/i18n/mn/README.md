# Side хажуугийн татлагын самбар

Шилэн загварын гүйдэлтэй хажуугийн татлагын компонент, дотор нь `ui/Scroll` виртуал гүйдэл, маск дээр дарж хаах, Esc товчны товчлол болон гар утасны гүйдлээр хаах үйлдэлтэй.

## Хэрэглэх арга

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Татлагын агуулга'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Параметрүүд

- `dom`: татлагын зангилааг холбох эцэг контейнер
- `side`: гүйдлээр гарах чиглэл, сонгох боломжтой: `'left'` (мөрдлөг), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: агуулгыг дүрслэх callback, цэвэрлэх функцийг буцааж болно
- `onClose`: хаах үед ажилладаг callback

`{ open, close, toggle, isOpen, body, sync, unmount }`-г буцаана.
