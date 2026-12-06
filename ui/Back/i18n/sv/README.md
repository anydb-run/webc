# Rund knapp med frostat glas för att gå tillbaka

En rund knapp med frostat glas som är i linje med specifikationerna för globala verktygsknappar, med stöd för länknavigering och anpassade klickhanterare.

## Användningsexempel

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parametrar och returvärden

- `dom`: noden där komponenten monteras
- `href`: adressen till länken som navigeras till, standardvärdet är `'/'`; om en tom sträng skickas in renderas den som en klickbar knapp
- `onTap(e)`: valfri klickhanterare
- Returvärde: `unmount()`-funktionen som städar upp, tar bort noden och frigör händelser samt prenumerationer på språk
