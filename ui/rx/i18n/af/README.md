# Minimumle reaksiewe waardehouer en afgeleide intekeninge

'n Afhanklikheidsvrye, suiwer funksie-gebaseerde reaksiewe seinhouer wat 'n toestandhouer, afgeleide berekeninge en newe-effek-koppeling bied.

## Gebruiksvoorbeelde

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Geëksporteerde koppelvlakke

- `hook(replay = false)`：Skep ’n modulêre intekenbus op grond van `Set` met `[on, emit]`; wanneer `replay` aangeskakel word, ontvang latere intekenare onmiddellik die parameters van die mees onlangse trigger
- `val(init)`: Skep 'n reaksiewe waarde en gee `[get, set, sub]` terug; indien die waarde onveranderd bly, word kennisgewings outomaties oorgeslaan deur `Object.is` te gebruik
- `calc(dep_li, fn)`: Bereken 'n afgeleide waarde op grond van 'n lys van afhanklike seine en gee `[get, unmount, sub]` terug
- `bind(src, fn)`: Voer die terugroepfunksie onmiddellik een keer uit en teken in op veranderinge; gee die kanselleerfunksie terug
