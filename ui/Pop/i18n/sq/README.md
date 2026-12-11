# Komponent i lehtë me flluskë të pezulluar në stil xhami për njoftime

Lidhur rreth elementit nxitës, përcjell flluskat e njoftimit të pezulluara në katër drejtime (sipër, poshtë, majtas, djathtas), të cilat shfaqen rrjedhshëm gjatë mbajtjes së treguesit, fokusit ose aktivizimit të kontrolluar.

## Shembull përdorimi

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Parametrat dhe vlerat e kthyera

- `dom`: nyja pritëse për montim
- `triggerRender(trig)`: ngarkon përmbajtjen e zonës nxitëse dhe mund të kthejë një funksion pastrimi
- `popRender(tip)`: ngarkon përmbajtjen e flluskës dhe mund të kthejë një funksion pastrimi
- `pos`: drejtimi i shfaqjes, mbështet `'top'`, `'bottom'`, `'left'`, `'right'`, me vlerë parazgjedhëse `'top'`
- `cls`: klasë shtesë që i shtohet nyjes rrënjë
- Kthen `[setOpen, unmount]`: `setOpen(open, extra_cls)` përdoret për hapjen/mbylljen e kontrolluar dhe për shtimin e klasave shtesë të gjendjes (si `'Done'`), ndërsa `unmount()` përdoret për çmontim dhe pastrim
