# Ikonknapp-komponent for kopiering med ett klikk (med boblevarsel og automatisk tilbakestilling)

Kompakt ikon-kontroll for kopiering. Ved hover eller klikk vises en flytende boble med statusindikator, og den tilbakestilles automatisk etter to sekunder.

## Brukseksempel

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Parameters

- `dom`: målknute for montering
- `textGet()`：funksjon som leser teksten som skal kopieres ved hvert klikk, og som må returnere en streng
- Returverdi: `unmount()`-ryddingsfunksjon, som raderer hendelser, timers og språkabonnementer
