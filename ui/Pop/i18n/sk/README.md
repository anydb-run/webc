# Ľahká komponenta so sklenenými visiacimi bublinovými upozorneniami

Vyskakovacie bubliny možno umiestniť nad, pod, vľavo alebo vpravo od spúšťacieho prvku. Zobrazia sa po najazdení kurzorom myši alebo po získaní zamerania klávesnicou; po kliknutí myšou a odobratí kurzora sa skryjú. Ak potrebujete bublinu nechať viditeľnú alebo s ňou interagovať, zavolajte `setOpen(true)`; po skončení použitia zavolajte `setOpen(false)`, aby ste ju odpevnili.

## Kľúčové body integrácie

Potrebujete dve vykresľovacie funkcie, ktoré vytvoria spúšťaciu oblasť a obsah bubliny. Obe môžu vrátiť funkciu na čistenie. Pri manuálnom ovládaní použite `setOpen(true, cls)` na otvorenie a pripojenie stavového štýlu, `setOpen(false)` na zatvorenie a `unmount()` na uvoľnenie oboch oblastí.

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
- `pos`: smer vyskakovania, podporované hodnoty sú `'top'`, `'bottom'`, `'left'` a `'right'`, predvolená hodnota je `'top'`. Pri použití `'start'` alebo `'end'` sa bublina automaticky presunie na opačnú stranu podľa smeru písania stránky.
- `cls`: dodatočný názov triedy pridaný ku koreňovému uzlu
- Vracia `[setOpen, unmount]`: `setOpen(open, extra_cls)` slúži na riadené zapínanie a vypínanie a na pridanie stavových tried (napríklad `'Done'`), `unmount()` slúži na odmontovanie a vyčistenie
