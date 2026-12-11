# Side — Панели ҷевони ҷонибӣ

Компоненти ҷевони ҷонибии шиновар бо услуби шиша (glassmorphism); дар дохилаш `ui/Scroll`-и скролли виртуалӣ, пӯшидан тавассути маск, тугмаи кӯтоҳи Esc ва ҳаракати ангуштӣ дар афзори мобилӣ барои пӯшидан ҷойгир аст.

## Тарзи истифода

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Муҳтавои ҷевон'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Параметрҳо

- `dom`: контейнери оя, ки гиреҳи ҷевонро ба он пайваст мекунад
- `side`: самти шиноварӣ, метавонад `'left'` (пешфарз), `'right'`, `'top'`, `'bottom'` бошад
- `render(body, close)`: колбэки рендер кардани муҳтаво, ки метавонад функсияи тозакунӣ баргардонад
- `onClose`: колбэке, ки ҳангоми пӯшидан фаъол мешавад

`{ open, close, toggle, isOpen, body, sync, unmount }`-ро бармегардонад.
