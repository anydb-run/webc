# Shfaq shtresën lundruese pranë butonit aktivizues dhe menaxho kohën e mbylljes

Përdoret rishtazi nga Select, SelectSearch, DropMenu dhe InputDate. Duke përdorur stilin LgPanel të Lg-së, bashkërendohen korniza, këndet e rrumbullakosura, sfondi dhe hijet. Shtresa lundruese përdor nivelin më të lartë të shfletuesit, për të shmangur prerjen nga kontejnerët me rrjedhje. Palës që e thërret i takon përgjegjësia për përmbajtjen, rolin, ngjarjen e aktivizimit dhe fokusin pas hapjes.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root` përmban butonin aktivizues `trigger` dhe shtresën lundruese `menu`. Parametri i katërt mund të përcaktojë elementin e pozicionimit; si parazgjedhje përdoret butoni.
- Parametri i pestë `fit(menu, width, height)` mund ta rregullojë madhësinë e rrjetit sipas gjerësisë së rreshtit të jashtëm dhe lartësisë së disponueshme, duke parapëlqyer shfaqjen sipër.
- `isOpen()` kontrollon gjendjen. `aria-expanded` i elementit aktivizues tregon gjendjen e shpalosjes, ndërsa stili i shtresës lundruese mund të përzgjidhet me `:popover-open`. `position()` e ripozionon shtresën pasi ndryshon përmbajtja.
- `close()` e mbyll atë, ndërsa `dismiss()` i kthen njëkohësisht fokusin butonit. Shtypja e Esc është e barasvlershme me `dismiss()`. Shtresa mbyllet kur klikohet jashtë, kur fokusi largohet, kur rrjedh kontejneri i jashtëm ose kur ndryshon madhësia e dritares.
- `unmount()` e mbyll dhe i heq dëgjuesit; heqjen e nyjës e kryen pala që e thërret.
