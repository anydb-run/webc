# lahka komponenta za leteče opozorilne mehurčke v steklenem slogu

Vzporedne opombe lahko postavimo nad, pod, levo ali desno od sprožilnega elementa. Prikažejo se ob postavitvi kazalnika ali osredotočenju s tipkovnico; umaknejo se takoj, ko kazalnik klikne in odide. Če želite opombo ohraniti vidno ali omogočiti interakcijo z vsebino, pokličite `setOpen(true)`; po uporabi pa `setOpen(false)`, da odstranite fiksiranje.

## Ključne točke vključitve

Potrebni sta dve funkciji za izris, ki sta ustvarita sprožilno območje oziroma vsebino opombe. Obe lahko vrneta funkcijo za čiščenje. Pri ročnem upravljanju uporabite `setOpen(true, cls)` za odprtje in dodajanje sloga stanja, `setOpen(false)` za zaprtje ter `unmount()` za sprostitev obeh območij.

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
- `pos`: smer pojavitve; podprte so vrednosti `'top'`, `'bottom'`, `'left'` in `'right'`, privzeto pa je `'top'`. Če uporabite `'start'` ali `'end'`, se opomba samodejno premakne na drugo stran glede na smer pisanja strani.
- `cls`: dodatni razred, ki se doda korenskemu vozlišču
- vrne `[setOpen, unmount]`: `setOpen(open, extra_cls)` se uporablja za nadzorovano vklopno/izklopno stanje in dodajanje razredov stanja (npr. `'Done'`), `unmount()` pa za odstranitev in čiščenje
