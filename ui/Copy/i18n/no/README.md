# Ikonknapp-komponent for kopiering med ett klikk (med boblevarsel og automatisk tilbakestilling)

Ved hover vises «Kopier». Etter at teksten er skrevet til utklippstavlen vises «Kopiert», og hvis nettleseren nekter å skrive vises «Kopiering mislyktes». Meldingen tilbakestilles automatisk etter to sekunder.

## Viktige punkter for integrering

Send funksjonen som henter teksten til `Copy(dom, textGet)`. For eksempel, for å kopiere innholdet i et inndatafelt, bruk `Copy(dom, () => input.value)`, slik at den aktuelle verdien først leses ved klikk. Endringer i teksten krever ikke ny montering. Kall avmonteringsfunksjonen som returneres når du forlater siden.

## Brukseksempel

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Parameters

- `dom`: målknute for montering
- `textGet()`：funksjon som leser teksten som skal kopieres ved hvert klikk, og som må returnere en streng
- Returverdi: `unmount()`-ryddingsfunksjon, som raderer hendelser, timers og språkabonnementer
