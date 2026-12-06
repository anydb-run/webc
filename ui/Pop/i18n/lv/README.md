# Viegla stiklveida peldošo burbuļu paziņojumu komponente

Ap aktivizējošo elementu tiek pievienoti peldošie paziņojumu burbuļi četros virzienos (augšā, apakšā, pa kreisi, pa labi), kas gludi parādās, uz elementa uzturot kursoru, fokusējoties vai programmēti aktivizējot.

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
- `pos` — izvirzīšanas virziens; atbalsta `'top'`, `'bottom'`, `'left'`, `'right'`; noklusēti `'top'`
- `cls` — papildu klases nosaukums, kas pievienots saknes mezglam
- Atgriež `[setOpen, unmount]`: `setOpen(open, extra_cls)` paredzēts programmētai atvēršanas/slēgšanas pārvaldībai un papildu stāvokļa klasei (piem., `'Done'`), savukārt `unmount()` — atinstalēšanai un tīrīšanai
