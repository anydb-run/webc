# Bar botymau eiconau addasol

Rhedeg `webc add DropBar`. Mae'r bar botymau'n dangos rhes o eiconau crwn yn dilyn y drefn. Pan fydd lle'n brin, dangosir botwm triongl yn y safle olaf; cliciwch i ehangu [DropGrid](https://webc.site/zh/ui/DropGrid). Pan fydd y cynhwysydd yn ehangu, dychwelir mwy o botymau i'r rhes.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Mwy o ffyrdd mewngofnodi', ['Google', 'GitHub', 'Apple'])
```

- Mae `DropBar(dom, item_li, cls?)` yn derbyn cynhwysydd, rhestr o `[dychweliad, enw dosbarth eicon]`, a dosbarth arddull dewisol ar gyfer y bar botymau. Mae arddulliau'r eiconau fel `.Google > .Ico` yn cael eu cymhwyso i'r rhes a'r panel.
- Mae `init(title, label_li, aria_li?)` yn gosod enw darlennwr sgrin y botwm ehangu, testun y panel, a thestun darlennwr sgrin dewisol ar gyfer y botymau yn y rhes. Os caiff yr trydydd paramedr ei hepgor, ailddefnyddir testun y panel.
- Mae `unmount()` yn datgysylltu'r gwrando ar faint, yn cau'r haen bopio, ac yn dileu'r botwm.
