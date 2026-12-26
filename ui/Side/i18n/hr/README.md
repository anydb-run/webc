# Side bočni panel ladice

Stakleni izvlačni bočni panel s ugrađenim virtualnim pomicanjem `ui/Scroll`, zatvaranjem maskom, tipkom prečica Esc i zatvaranjem gestom pomicanja prsta na mobilnim uređajima.

## Ključne točke integracije

Proslijedite host i `render(body, close)` za izradu ladice, a zatim pozovite `open()` za prikazivanje. `close()` skriva ladicu, ali zadržava njezin sadržaj, nakon čega se po želji izvršava `onClose()`. Za trajno uklanjanje pozovite `unmount()`, čime se istodobno izvršava i logika čišćenja koju vraća funkcija za renderiranje sadržaja.

## Upotreba

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Sadržaj ladice'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametri

- `dom`: roditeljski kontejner za montažu čvora ladice
- `render(body, close)`: povratna funkcija za prikaz sadržaja, može vratiti funkciju za čišćenje
- `side`: smjer izvlačenja, moguće vrijednosti su `'left'` (zadano), `'right'`, `'top'`, `'bottom'`
- `onClose`: povratna funkcija koja se aktivira pri zatvaranju

Vraća `{ open, close, toggle, isOpen, body, sync, unmount }`.
