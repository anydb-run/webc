# Étklik-kopierings-ikonknap-komponent (med boble-tip og automatisk nulstilling)

Vis「Kopier」ved hover. Vis「Kopieret」, når teksten er skrevet til udklipsholderen, og vis「Kopiering mislykkedes」, hvis browseren afviser skrivningen. Meddelelsen nulstilles automatisk efter to sekunder.

## Nøglepunkter for integration

Overgiv funktionen til hentning af tekst til `Copy(dom, textGet)`. Hvis du for eksempel vil kopiere indholdet af en indtastningsboks, skal du bruge `Copy(dom, () => input.value)`, så den aktuelle værdi først læses ved klik. Der er ikke behov for at montere igen, når teksten ændres. Når du forlader siden, skal du kalde den returnerede afinstalleringsfunktion.

## Brugseksempel

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Parameterbeskrivelse

- `dom`: Målnoden, hvor komponenten knyttes
- `textGet()`：En funktion, der ved hvert klik læser den tekst, der skal kopieres, og som skal returnere en streng
- Returværdi: `unmount()`-rydningfunktion, der fjerner hændelser, timers og sprogabonnementer
