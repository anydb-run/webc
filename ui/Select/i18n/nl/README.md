# Lichte native dropdown-selector

Een lichtgewicht dropdown-besturingselement met een transparante native `select` en een neutraal glasachtig label; biedt zowel op desktop als op mobiel de native pop-up-ervaring.

## Gebruiksvoorbeeld

```js
const [setVal, getVal, unmount] = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Parameters en retourwaarden

- `dom`: het hostnode waaraan het element wordt gemonteerd
- `opt_li`: de lijst met opties, ondersteunt een stringarray of een tweedimensionale array van `[value, label]`
- `val`: de standaard geselecteerde waarde
- `onChange(val)`: de callbackfunctie bij een wijziging van de geselecteerde optie
- Retourneert `[setVal, getVal, unmount]`: functies voor het instellen, ophalen en ontkoppelen/opschonen
