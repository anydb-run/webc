# Txertatutako panela aktibazio-botoiaren ondoan zabaldu eta itxiera unea kudeatu

Select, SelectSearch, DropMenu eta InputDate elementuek berrerabil dezakete. Lg-ko LgPanel estilorekin, ertzak, izkin biribilak, atzerraldea eta itzala bateratzen ditu. Panelak nabigatzailearen geruza gorena erabiltzen du, biraketa-kontainer batek moztu ez dezan. Deitzaileak kudeatzen ditu edukia, rola, aktibazio-gertaera eta irekita egon bitarteko fokua.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root` elementuak aktibazio-botoia (`trigger`) eta panela (`menu`) biltzen ditu. Laugarren parametroak kokapen-elementua zehazteko balio du; lehenetsiz, botoia erabiltzen da.
- Bohamugarren parametroak, `fit(menu, width, height)`, kanpoko lerroaren zabalera eta altuera erabilgarriaren arabera sarearen tamaina doitzeko balio du, lehentasunez goialdean erakusteko.
- `isOpen()` funtzioak egoera kontsultatzeko balio du. Aktibazio-elementuaren `aria-expanded` atributuak zabaluta edo itxita dagoela adierazten du, eta panelaren estiloa `:popover-open` selektorearekin aplikatu daiteke. `position()` funtzioak edukia aldatu ondoren kokapena berrabiarazten du.
- `close()` funtzioak panela ixten du; `dismiss()` funtzioak, gainera, fokua berriz botori ematen dio. `Esc` sakatzeak `dismiss()` funtzioaren baliokidea da. Kanpoko toki batera klik egitean, fokua elementutik kanpora lekualdatzean, kanpoko elementua birakortzean edo leihoaren tamaina aldatzean, panela ixten da.
- `unmount()` funtzioak panela ixten eta entzuleak garbitzen ditu; nodoa deitzaileak kenduko du.
