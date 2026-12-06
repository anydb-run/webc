# Étklik-kopierings-ikonknap-komponent (med boble-tip og automatisk nulstilling)

Kompakt ikon-kopieringskontrol, der efter hover eller klik viser status i en flydende boble-tip og automatisk nulstiller efter to sekunder.

## Brugseksempel

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Parameterbeskrivelse

- `dom`: Målnoden, hvor komponenten knyttes
- `textGet`: Strengen, der skal kopieres, eller en funktion til at læse tekst `() => string`
- Returværdi: `unmount()`-rydningfunktion, der fjerner hændelser, timers og sprogabonnementer
