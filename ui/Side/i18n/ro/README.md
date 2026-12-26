# Side Panou lateral de sertar

Componentă de sertar lateral cu glisare, aspect de sticlă, cu derulare virtuală integrată `ui/Scroll`, închidere prin mască, tastă rapidă Esc și gest de glisare pentru închidere pe dispozitive mobile.

## Puncte cheie de conectare

Transmiteți gazda și `render(body, close)` pentru a crea sertarul, apoi apelați `open()` pentru a-l afișa. `close()` ascunde sertarul păstrând conținutul, iar opționalul `onClose()` este executat ulterior. Pentru eliminarea permanentă, apelați `unmount()`, care execută și logica de curățare returnată de funcția de randare a conținutului.

## Utilizare

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Conținutul sertarului'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametri

- `dom`: containerul părinte în care se montează nodul sertarului
- `render(body, close)`: callback pentru randarea conținutului; poate returna o funcție de curățare
- `side`: direcția de glisare; valori posibile: `'left'` (implicit), `'right'`, `'top'`, `'bottom'`
- `onClose`: callback declanșat la închidere

Returnează `{ open, close, toggle, isOpen, body, sync, unmount }`.
