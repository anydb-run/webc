# Viegla stiklveida peldošo burbuļu paziņojumu komponente

Ieteikuma uzburbuli var novietot izraisītāja elementa augšpusē, apakšpusē, kreisajā pusē vai labajā pusē. Tas parādās pelē uzvedot virs elementa vai fokussējot to ar tastatūru, un peli aizvedot prom, tas tiek paslēpts. Ja uzburbuli jātur redzamu vai jāļauj mijiedarboties ar tā saturu, izsauciet `setOpen(true)`; pēc lietošanas izsauciet `setOpen(false)`, lai atceltu fiksēšanu.

## Pieslēgšanas pamatprincipi

Nepieciešamas divas renderēšanas funkcijas, kas atsevišķi izveido izraisītāja zonu un uzburbuļa saturu. Abas var atgriezt tīrīšanas funkciju. Manuālai kontrolei izmantojiet `setOpen(true, cls)`, lai atvērtu un pievienotu stāvokļa stilu, `setOpen(false)`, lai aizvērtu, un `unmount()`, lai atbrīvotu abas zonas.

## Lietošanas piemērs

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Parametri un atgriežamās vērtības

- `dom` — pievienošanas saimniekmezgls
- `triggerRender(trig)` — pievieno aktivizēšanas zonas saturu un var atgriezt tīrīšanas funkciju
- `popRender(tip)` — pievieno burbuļa saturu un var atgriezt tīrīšanas funkciju
- `pos`: uzburbuļa izvirziens. Atbalstītās vērtības: `'top'`, `'bottom'`, `'left'`, `'right'`; noklusējumā — `'top'`. Izmantojot `'start'` vai `'end'`, uzburbulis automātiski pāriet uz pretējo pusi atbilstoši lapas rakstības virzienam.
- `cls` — papildu klases nosaukums, kas pievienots saknes mezglam
- Atgriež `[setOpen, unmount]`: `setOpen(open, extra_cls)` paredzēts programmētai atvēršanas/slēgšanas pārvaldībai un papildu stāvokļa klasei (piem., `'Done'`), savukārt `unmount()` — atinstalēšanai un tīrīšanai
