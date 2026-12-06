# Beira-efektuko argibide-burbuila flotagarrien osagai arina

Kutsatzaile-elementuaren inguruan goiko, beheko, ezkerreko eta eskuineko norabideetako argibide-burbuilak muntatzen ditu; sagua gainetik pasatzean, fokatzean edo kontrolatutako aktibazioan leunki agertzen dira.

## Erabilera-adibidea

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Parametroak eta itzulitako balioak

- `dom`: muntatzeko nodo ostalaria
- `triggerRender(trig)`: kutsatzaile-eremuko edukia muntatzen du eta garbiketa-funtzio bat itzul dezake
- `popRender(tip)`: burbuilaren edukia muntatzen du eta garbiketa-funtzio bat itzul dezake
- `pos`: irekitzeko norabidea; `'top'`, `'bottom'`, `'left'` eta `'right'` onartzen ditu; lehenetsia `'top'` da
- `cls`: erro-nodoari gehitzen zaion klase-izen gehigarria
- `[setOpen, unmount]` itzultzen du: `setOpen(open, extra_cls)` kontrolatutako irekiera/ixterarako eta egoera-klase gehigarriak (adibidez, `'Done'`) eransteko erabiltzen da; `unmount()` deskargatzeko eta garbitzeko erabiltzen da
