# Side Paneli anësor i sirtarit

Përbërës sirtari anësor me stil xhami (glassmorphism) që del nga e anësorja, me rrëshqitje virtuale `ui/Scroll` të integruar, mbyllje me maskë, tast shkuror Esc dhe gjeste rrëshqitjeje për mbyllje në pajisje celulare.

## Përdorimi

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Përmbajtja e sirtarit'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametrat

- `dom`: enë prindëse ku lidhet nyja e sirtarit
- `side`: drejtimi i daljes, mund të jetë `'left'` (parazgjedhje), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: funksion kthimi për paraqitjen e përmbajtjes; mund të kthejë një funksion pastrimi
- `onClose`: funksion kthimi që aktivizohet te mbyllja

Kthen `{ open, close, toggle, isOpen, body, sync, unmount }`.
