# Ľahká komponenta so sklenenými visiacimi bublinovými upozorneniami

Okolo spúšťacieho prvku sa namontujú visiace bublinové upozornenia v štyroch smeroch – hore, dole, vľavo a vpravo – ktoré sa plynulo zobrazia pri prejdení kurzorom, zameraní alebo riadenom aktivovaní.

## Príklad použitia

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Parametre a návratové hodnoty

- `dom`: hostiteľský uzol, do ktorého sa komponent namontuje
- `triggerRender(trig)`: namontuje obsah spúšťacej oblasti a môže vrátiť funkciu na vyčistenie
- `popRender(tip)`: namontuje obsah bubliny a môže vrátiť funkciu na vyčistenie
- `pos`: smer zobrazenia bubliny, podporuje `'top'`, `'bottom'`, `'left'`, `'right'`, predvolene `'top'`
- `cls`: dodatočný názov triedy pridaný ku koreňovému uzlu
- Vracia `[setOpen, unmount]`: `setOpen(open, extra_cls)` slúži na riadené zapínanie a vypínanie a na pridanie stavových tried (napríklad `'Done'`), `unmount()` slúži na odmontovanie a vyčistenie
