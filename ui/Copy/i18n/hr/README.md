# Komponenta gumba za kopiranje jednim klikom (s obavijesti o uspješnom stanju i automatskim resetiranjem)

Višeplatformski kontrolnik za kopiranje koji se na Webu i u Lynx-u izvršava pomoću istog skupa funkcionalnih primitiva.

## Primjer uporabe

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Opis parametara

- `dom`: ciljni čvor za pričvršćivanje
- `textGet`: funkcija `() => string` koja se poziva pri kliku za kopiranje kako bi pročitala tekst koji treba kopirati
- Povratna vrijednost: funkcija `unmount()` za čišćenje te uništavanje pretplate na događaje i jezik
