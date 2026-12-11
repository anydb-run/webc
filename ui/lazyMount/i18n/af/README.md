# Asinkrone modulmontering en herlaaier met herlaaipogings

’n Asynchrone sandbox-monteringshulpmiddel in suiwer JS wat tydens montering outomaties die suiwer CSS-[Load](../Load/)-laaianimering vertoon, en die wedloopkansellasie, foutvang en weergawe van ’n klik-herprobeerknoppie vir dinamiese `import()`-aanroepe hanteer; tydens ontmontering word die lewensiklus van submodules outomaties vrygestel.

## Gebruiksvoorbeeld

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Laai misluk, klik om weer te probeer'
)
```

## Parameters en teruggawes

- `host`: die monteringsbak-element
- `loader`: 'n modulalaaiingsfunksie wat 'n Promise teruggee, `() => import(...)`, en wat standaard `(dom) => unmount` moet uitvoer
- `onReady`: opsionele voltooiingsaanroep (word geaktiveer nadat die modul suksesvol gemonteer is of die herlaaiknoppie weergegee is)
- `errTextGet`: opsionele funksie om die foutboodskap op te haal, `() => string`
- gee `unmount()` terug as die skoonmaakfunksie, wat onvoltooide laaipogings kanselleer en reeds gemonteerde sub-aansigte onttrek
