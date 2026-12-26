# Könnyű, üveghatású lebegő tippbuborék-komponens

A buborék az aktiváló elem felett, alatta, balra vagy jobbra helyezhető el. Egérkurzorral való áthelyezéskor vagy billentyűzetes fókusz esetén jelenik meg, az egeret elmozdításakor pedig elrejtőzik. Ha a buborékot láthatónak kell tartani vagy a tartalommal kell interakcióba lépni, hívja meg a `setOpen(true)` függvényt, majd használat után a `setOpen(false)` függvénnyel oldja fel a rögzítést.

## Bevezetési tudnivalók

Két renderelési függvényre van szükség: az egyik az aktiváló területet, a másik a buborék tartalmát hozza létre. Mindkettő visszatérhet egy tisztítófüggvénnyel. Kézi vezérlésnél a `setOpen(true, cls)` függvénnyel nyissa meg és csatoljon hozzá állapotstílust, a `setOpen(false)` függvénnyel zárja be, az `unmount()` függvénnyel pedig szabadítsa fel mindkét területet.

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
- `pos`: a megjelenítési irány; a `'top'`, `'bottom'`, `'left'` és `'right'` értékek támogatottak, az alapértelmezett érték `'top'`. `'start'` vagy `'end'` használata esetén a buborék az oldal írási irányához igazodva automatikusan átrendeződik.
- `cls`: a gyökércsomóponthoz csatolandó további osztálynév
- Visszatérés: `[setOpen, unmount]`; a `setOpen(open, extra_cls)` a vezérelt ki- és bekapcsolásra, valamint további állapotosztályok (pl. `'Done'`) hozzáadására szolgál; az `unmount()` pedig az eltávolításra és a takarításra szolgál
