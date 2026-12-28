# Side Paneli anësor i sirtarit

Përbërës sirtari anësor me stil xhami (glassmorphism) që del nga e anësorja, me rrëshqitje virtuale `ui/Scroll` të integruar, mbyllje me maskë, tast shkuror Esc dhe gjeste rrëshqitjeje për mbyllje në pajisje celulare.

## Pikat kryesore të integrimit

Për të krijuar një sirtar, kaloni pritësin dhe `render(body, close)`, pastaj thirrni `open()` për ta shfaqur. `close()` e fsheh sirtarin duke e ruajtur përmbajtjen; nëse është përcaktuar, `onClose()` ekzekutohet pas saj. Për heqjen përfundimtare, thirrni `unmount()`, e cila ekzekuton gjithashtu logjikën e pastrimit të kthyer nga funksioni i renderimit të përmbajtjes.

## Përdorimi

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Përmbajtja e sirtarit'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametrat

- `dom`: enë prindëse ku lidhet nyja e sirtarit
- `render(body, close)`: funksion kthimi për paraqitjen e përmbajtjes; mund të kthejë një funksion pastrimi
- `side`: drejtimi i daljes, mund të jetë `'left'` (parazgjedhje), `'right'`, `'top'`, `'bottom'`
- `onClose`: funksion kthimi që aktivizohet te mbyllja

Kthen `{ open, close, toggle, isOpen, body, sync, unmount }`.
