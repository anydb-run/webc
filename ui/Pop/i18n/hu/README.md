# Könnyű, üveghatású lebegő tippbuborék-komponens

A kiváltó elem köré négy irányban – fent, lent, balra és jobbra – csatol lebegő tippbuborékot; egérrel való fölé álláskor, fókuszáláskor vagy vezérelt aktiváláskor simán jelenik meg.

## Használati példa

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Paraméterek és visszatérési érték

- `dom`: a csatolási gazdacsomópont
- `triggerRender(trig)`: csatolja a kiváltó terület tartalmát, és visszaadhat egy tisztítófüggvényt
- `popRender(tip)`: csatolja a buborék tartalmát, és visszaadhat egy tisztítófüggvényt
- `pos`: a megjelenítés iránya; támogatott értékek: `'top'`, `'bottom'`, `'left'`, `'right'`; alapértelmezett: `'top'`
- `cls`: a gyökércsomóponthoz csatolandó további osztálynév
- Visszatérés: `[setOpen, unmount]`; a `setOpen(open, extra_cls)` a vezérelt ki- és bekapcsolásra, valamint további állapotosztályok (pl. `'Done'`) hozzáadására szolgál; az `unmount()` pedig az eltávolításra és a takarításra szolgál
