# Komponenta tlačidla na kopírovanie jedným kliknutím (s upozornením na úspech a automatickým obnovením)

Multiplatformový ovládací prvok na kopírovanie, ktorý funguje na Webe aj v Lynxe pomocou rovnakého súboru funkcionálnych primitív.

## Príklad použitia

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Vysvetlenie parametrov

- `dom`: Cieľový uzol, na ktorý sa komponent pripojí
- `textGet`: funkcia `() => string`, ktorá pri kliknutí na kopírovanie načíta text určený na kopírovanie
- `unmount()` - funkcia na čistenie, ktorá zničí udalosti a odhlási sa od jazykových odberov
