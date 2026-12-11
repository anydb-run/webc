# Side Πάνελ πλαϊνού συρταριού

Συνιστώμενο αναλογικό γυάλινο συρτάρι που εκτείνεται πλευρικά, με ενσωματωμένη εικονική κύλιση `ui/Scroll`, κλείσιμο μέσω μάσκας, συντόμευση Esc και κλείσιμο με χειρονομία ολίσθησης σε κινητές συσκευές.

## Χρήση

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Περιεχόμενο συρταριού'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Παράμετροι

- `dom`: το γονικό περιβάλλον όπου θα προσαρτηθεί το στοιχείο του συρταριού
- `side`: η κατεύθυνση επέκτασης· επιλέξιμες τιμές: `'left'` (προεπιλεγμένη), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: ανάκληση απόδοσης περιεχομένου· μπορεί να επιστρέψει συνάρτηση καθαρισμού
- `onClose`: ανάκληση που εκτελείται κατά το κλείσιμο

Επιστρέφει `{ open, close, toggle, isOpen, body, sync, unmount }`.
