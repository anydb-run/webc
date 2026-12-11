# Side bočni panel ladice

Stakleni izvlačni bočni panel s ugrađenim virtualnim pomicanjem `ui/Scroll`, zatvaranjem maskom, tipkom prečica Esc i zatvaranjem gestom pomicanja prsta na mobilnim uređajima.

## Upotreba

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Sadržaj ladice'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametri

- `dom`: roditeljski kontejner za montažu čvora ladice
- `side`: smjer izvlačenja, moguće vrijednosti su `'left'` (zadano), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: povratna funkcija za prikaz sadržaja, može vratiti funkciju za čišćenje
- `onClose`: povratna funkcija koja se aktivira pri zatvaranju

Vraća `{ open, close, toggle, isOpen, body, sync, unmount }`.
