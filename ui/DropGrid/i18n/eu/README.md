# Automatikoki antolatutako ikono-menua

Exekutu `webc add DropGrid`. Triangelu-formako botoi biribilek ikono-panela zabaltzen du; tresna-barruetarako eta saioa hasteko leihatilatarako egokia da. Panelak errenkada eta zutabe kopurua kontainerraren zabalera, ikus-eremuaren gainerako espazioa eta etiketarik luzeena kontuan hartuta hautatzen ditu; azken errenkada zentratuta dago. Altuera ez bada nahikoa, biribildu egin daiteke.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Beste ekintza batzuk', ['Kopiatu', 'Partekatu'])
```

- `DropGrid(dom, item_li, cls?)` funtzioak `dom`-en zabalera erabiltzen du ikonoak antolatzeko. `cls` aktibatzeko botoiaren estiloa da; berez, `BtnC` da.
- Elementu bakoitza `[erantzule-funtzioa, ikonoaren klase-izena]` da; ikonoa `.CopyIcon > .Ico` bidez ezartzen da. `init(title, label_li)` funtzioak botoiaren irakurlearen izena eta aukeren testua batera eguneratzen ditu; dagoeneko zabaldua dagoen panela berriz neurtzen da.
- Norabideko giltzek errenkaden artean edo ezker-eskuinera mugitzen dute; Enterrek ekintza exekutatzen du, eta Esc-k panela itxi eta fokua botoira itzultzen du. Osagaiak [DropMenu](https://webc.site/zh/ui/DropMenu) osagaiaren kokapen- eta itxera-logika berrerabiltzen du. Desmuntatu aurretik, deitu `unmount()` funtzioari.
- Botoi batzuk kanpotik zuzenean erakutsi behar badira, erabili [DropBar](https://webc.site/zh/ui/DropBar).
