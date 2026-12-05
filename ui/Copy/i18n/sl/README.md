# Komponenta gumba za kopiranje z enim klikom (s potrditvijo uspeha in samodejnim ponastavitvijo)

Večplatformni nadzorni element za kopiranje, ki v okoljih Web in Lynx deluje z istim naborom funkcijskih primitivov.

## Primer uporabe

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Opis parametrov

- `dom`: ciljno vozlišče za priklop
- `textGet`: funkcija `() => string`, ki ob kliku za kopiranje prebere besedilo za kopiranje
- Vračilo: funkcija za čiščenje `unmount()`, ki uniči dogodke in naročnine na jezik
