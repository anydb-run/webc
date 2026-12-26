# Side Caixón lateral

Componente de caixón lateral deslizante con efecto glassmorphism, con desprazamento virtual integrado mediante `ui/Scroll`, peche mediante máscara, atallo Esc e peche por xesto de deslizado en dispositivos móbiles.

## Puntos clave de integración

Pásalle o host e `render(body, close)` para crear o caixón e chama a `open()` para amosalo. `close()` agocha o caixón e conserva o contido, e a opcional `onClose()` execútase entón. Para eliminalo de forma permanente, chama a `unmount()`, que executa tamén a lóxica de limpeza devolta pola función de renderizado do contido.

## Uso

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Contido do caixón'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parámetros

- `dom`：contedor pai no que se monta o nodo do caixón
- `render(body, close)`：función de devolución de chamada para renderizar o contido; pode devolver unha función de limpeza
- `side`：dirección do desprazamento; valores permitidos: `'left'`（predeterminado）、`'right'`、`'top'`、`'bottom'`
- `onClose`：función de devolución de chamada que se executa ao pechar

Devolve `{ open, close, toggle, isOpen, body, sync, unmount }`.
