# lahka komponenta za leteče opozorilne mehurčke v steklenem slogu

Okoli sprožilnega elementa namesti leteče opozorilne mehurčke v štirih smereh (zgoraj, spodaj, levo, desno); gladko se prikažejo ob preletu, osredotočitvi ali nadzorovanem vklopu.

## Primer uporabe

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Parametri in vračane vrednosti

- `dom`: gostiteljsko vozlišče za namestitev
- `triggerRender(trig)`: namesti vsebino sprožilnega območja in lahko vrne funkcijo za čiščenje
- `popRender(tip)`: namesti vsebino mehurčka in lahko vrne funkcijo za čiščenje
- `pos`: smer prikaza; podpira `'top'`, `'bottom'`, `'left'` in `'right'`, privzeto `'top'`
- `cls`: dodatni razred, ki se doda korenskemu vozlišču
- vrne `[setOpen, unmount]`: `setOpen(open, extra_cls)` se uporablja za nadzorovano vklopno/izklopno stanje in dodajanje razredov stanja (npr. `'Done'`), `unmount()` pa za odstranitev in čiščenje
