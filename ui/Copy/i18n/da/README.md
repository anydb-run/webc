# Komponent til én-klikskopiering (med statusmeddelelse om succes og automatisk nulstilling)

Plattformuafhængig kopieringskontrol, der kører på Web og Lynx med det samme sæt funktionelle primitiver.

## Brugseksempel

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Parameterbeskrivelse

- `dom`: Målnoden, hvor komponenten knyttes
- `textGet`: Funktionen `() => string`, der læser den tekst, der skal kopieres, ved klik
- Returværdi: `unmount()`-rydningfunktion, der fjerner hændelser og sprogabonnementer
