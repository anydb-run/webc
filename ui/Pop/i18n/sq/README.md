# Komponent i lehtë me flluskë të pezulluar në stil xhami për njoftime

Flluskëza e këshillave mund të vendoset sipër, poshtë, majtas ose djathtas nga elementi aktivizues. Shfaqet kur miu kalon mbi të ose kur ajo merr fokus nga tastiera; fshihet kur klikohet me miun dhe ai largohet. Kur duhet të mbahet flluskëza e dukshme ose të ndërveprohet me përmbajtjen, thirrni `setOpen(true)`; pasi të keni mbaruar, thirrni `setOpen(false)` për të hequr fiksimin.

## Pika kryesore të integrimit

Janë të nevojshme dy funksione renderimi, përkatësisht për të krijuar zonën e aktivizimit dhe përmbajtjen e flluskëzës. Të dyja mund të kthejnë një funksion pastrimi. Kur kontrolli është manual, përdorni `setOpen(true, cls)` për ta hapur dhe për t'i shtuar stilet e gjendjes, `setOpen(false)` për ta mbyllur dhe `unmount()` për të çliruar të dyja zonat.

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
- `pos`: Drejtimi i shfaqjes; mbështet `'top'`, `'bottom'`, `'left'` dhe `'right'`, me vlerën parazgjedhëse `'top'`. Kur përdoren `'start'` ose `'end'`, flluskëza ndryshon automatikisht anën sipas drejtimit të shkrimit të faqes.
- `cls`: klasë shtesë që i shtohet nyjes rrënjë
- Kthen `[setOpen, unmount]`: `setOpen(open, extra_cls)` përdoret për hapjen/mbylljen e kontrolluar dhe për shtimin e klasave shtesë të gjendjes (si `'Done'`), ndërsa `unmount()` përdoret për çmontim dhe pastrim
