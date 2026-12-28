# Luister na klieks buite 'n element

Luister na kliekgebeurtenisse op die bladsy; wanneer die klikteiken buite die opgegewe wortelknoop is, word die terugroepfunksie geaktiveer. Geskik om vlotlae en uittrekkeie toe te maak.

## Koppelingskernpunte

Oordra die wortelknooppunt wat beskerm moet word en `fn(event)`. Klieks binne die wortelknooppunt en sy kinderknooppunte word geïgnoreer. Wanneer die oorlae toegemaak word, roep die teruggegee ontbindingsfunksie aan; wanneer dit weer oopgemaak word, bind dit weer om te voorkom dat reeds versteekte oorslae steeds op klieks reageer.

## Gebruiksvoorbeeld

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Parameters en terugwaardes

- `root`: Die begrensingsknooppunt; klieks binne-in aktiveer nie die terugroepfunksie nie
- `fn(event)`: Die terugroepfunksie wat geaktiveer word wanneer buite die gebied geklik word
- Gee die skoonmaakfunksie terug, wat gebruik word om die globale kliekluisteraar te verwyder
