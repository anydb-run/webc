# Aszinkron modulcsatolási és újratöltési betöltő

Tiszta JS-ben írt aszinkron szandbox-meghajtó eszköz, amely a meghajtás során automatikusan megjeleníti a tiszta CSS-alapú [Load](../Load/) betöltési animációt, kezeli a dinamikus `import()`-ok versenykondíciós törlését, a hibafogást és az újrakísérlet gomb megjelenítését, valamint az eltávolításkor automatikusan felszabadítja az almodulok élettartamát.

## Használati példa

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Betöltési hiba, kattintson az újratöltéshez'
)
```

## Paraméterek és visszatérési érték

- `host`: csatolási tartályelem
- `loader`: Promise-t visszaadó modulbetöltő függvény `() => import(...)`, amelynek alapértelmezett exportjának `(dom) => unmount` formát kell visszaadnia
- `onReady`: opcionális befejezési visszahívás (sikeres csatolás vagy az újratöltési gomb megjelenítése után fut le)
- `errTextGet`: opcionális hibaszöveg-olvasó függvény `() => string`
- Visszatér az `unmount()` takarítófüggvénnyel, amely megszakítja a befejezetlen betöltést és eltávolítja a már csatolt alnézeteket
