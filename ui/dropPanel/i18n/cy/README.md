# Ymestyn panel arwahanol ger y botwm ysgogi a rheoli pan gaiff ei gáu

Gellir ei hailddefnyddio gan Select, SelectSearch, DropMenu ac InputDate. Gyda'r arddull LgPanel o Lg, mae'r ffiniau, y corneli crwn, y cefndir a'r cysgodion yn gyson. Defnyddir y haen uchaf y porwr ar gyfer y panel, i osgoi cael ei dorri gan gynhwysydd sgrolio. Mae'r ymgeisydd yn gyfrifol am y cynnwys, y rôl, y digwyddiad ysgogi a'r ffocws ar ôl agor.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- Mae `root` yn cynnwys y botwm ysgogi `trigger` a'r panel `menu`. Gellir nodi elfen lleoli fel y pedwerydd paramedr; yn ddiofyn, defnyddir y botwm.
- Gall y pum paramedr `fit(menu, width, height)` addasu maint y grid yn ôl lled y rhes allanol a'r uchder sydd ar gael, gan roi blaenoriaeth i'w ddangos uwchben.
- Mae `isOpen()` yn gwirio'r cyflwr. Mae `aria-expanded` yr elfen ysgogi yn dynodi a yw wedi'i ymestyn; gellir dewis arddull y panel gyda `:popover-open`. Mae `position()` yn ail-leoli ar ôl i'r cynnwys newid.
- Mae `close()` yn ei gáu; mae `dismiss()` yn dychwelyd y ffocws i'r botwm ar yr un pryd. Mae pwyso Esc yn gyfwerth â `dismiss()`. Caiff ei gáu wrth glicio y tu allan, wrth i'r ffocws symud allan, wrth sgrolio'r haen allanol neu wrth addasu maint y ffenestr.
- Mae `unmount()` yn ei gáu ac yn glirio'r gwrthodwyr; mae'r ymgeisydd yn tynnu'r nod.
