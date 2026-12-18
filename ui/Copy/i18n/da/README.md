# Étklik-kopierings-ikonknap-komponent (med boble-tip og automatisk nulstilling)

Kompakt ikon-kopieringskontrol, der efter hover eller klik viser status i en flydende boble-tip og automatisk nulstiller efter to sekunder.

## Brugseksempel

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Parameterbeskrivelse

- `dom`: Målnoden, hvor komponenten knyttes
- `textGet()`：En funktion, der ved hvert klik læser den tekst, der skal kopieres, og som skal returnere en streng
- Returværdi: `unmount()`-rydningfunktion, der fjerner hændelser, timers og sprogabonnementer
