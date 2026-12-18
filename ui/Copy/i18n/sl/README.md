# Komponenta gumba za kopiranje ikone z enim klikom (z zračnim namigom in samodejno ponastavitvijo)

Kompaktni kontrolnik za kopiranje ikone, ki ob lebdenju kazalca ali kliku prek lebdečega oblačka prikaže stanje in se po dveh sekundah samodejno ponastavi.

## Primer uporabe

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Opis parametrov

- `dom`: ciljno vozlišče za priklop
- `textGet()`：funkcija, ki ob vsakem kliku prebere besedilo za kopiranje in mora vrniti niz
- Vrnjena vrednost: čistilna funkcija `unmount()`, ki uniči dogodke, časovnik in naročnino na jezik
