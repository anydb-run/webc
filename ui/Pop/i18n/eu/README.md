# Beira-efektuko argibide-burbuila flotagarrien osagai arina

Burbuila aktibatzaile-elementuaren goian, behean, ezkerrean edo eskuinean kokatu daiteke. Sagua gainean jarri edo teklatuaren fokua lortzean bistaratzen da; sagua sakatu eta kanpora eramanean ezkutatzen da. Burbuila ikusgarri mantendu edo edukiarekin elkarrekintzan aritu behar denean, deitu `setOpen(true)`-ri; amaitutakoan, deitu `setOpen(false)`-ri finkapena kentzeko.

## Integratzeko puntu nagusiak

Bi errendatze-funtzio behar dira: bata aktibatzaile-eremua sortzeko, eta bestea burbuilaren edukia sortzeko. Biak garbitze-funtzio bat itzul dezakete. Eskuz kontrolatzean, deitu `setOpen(true, cls)` irekitzeko eta egoera-estiloa gehitzeko, `setOpen(false)` itxi egiteko, eta `unmount()` bi eremuak askatzeko.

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
- `pos`: agerketa-norabidea. `'top'`, `'bottom'`, `'left'` eta `'right'` balioak onartzen ditu; lehenetsia `'top'` da. `'start'` edo `'end'` erabiltzean, borbula orrialdearen idazketa-norabidearen arabera automatikoki aldea aldatzen du.
- `cls`: erro-nodoari gehitzen zaion klase-izen gehigarria
- `[setOpen, unmount]` itzultzen du: `setOpen(open, extra_cls)` kontrolatutako irekiera/ixterarako eta egoera-klase gehigarriak (adibidez, `'Done'`) eransteko erabiltzen da; `unmount()` deskargatzeko eta garbitzeko erabiltzen da
