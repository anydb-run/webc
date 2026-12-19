# Meniw eiconau a drefnir yn awtomatig

Gwnewch `webc add DropGrid`. Mae botwm crwn â thriangl yn ehangu panel eiconau, sy'n addas ar gyfer bar offer a ffenestri pop-up mewngofnodi. Mae'r panel yn dewis nifer y rhesi a'r colofnnau yn ôl lled y cynhwysydd, gofod gwag y ffenestr a'r label hiraf; mae'r rhes olaf wedi'i chanolbwyntio. Os nad yw'r uchder yn ddigonol, gellir sgrolio.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Mwy o weithrediadau', ['Copïo', 'Rhannu'])
```

- `DropGrid(dom, item_li, cls?)` yn trefnu'r eiconau yn ôl lled `dom`. `cls` yw arddull y botwm sy'n sbarduno'r panel; y diofyn yw `BtnC`.
- Mae pob eitem yn `[galwad yn ôl, enw dosbarth eicon]`, a gosodir yr eicon drwy `.CopyIcon > .Ico`. Mae `init(title, label_li)` yn diweddaru enw darllen sgrin y botwm a thestun yr opsiynau ar yr un pryd; caiff panel sydd eisoes wedi'i ehangu ei ailfesur.
- Gall bysellau cyfeiriad symud rhwng rhesi neu i'r chwith ac i'r dde; gweithreddir Enter, ac mae Esc yn cau'r panel ac yn dychwelyd y ffocws i'r botwm. Mae'r gydran yn aildefnyddio rhesymeg lleoli a chau [DropMenu](https://webc.site/zh/ui/DropMenu). Galw `unmount()` cyn ei dynnu.
- Os oes angen dangos rhai botymau'n uniongyrchol y tu allan, defnyddiwch [DropBar](https://webc.site/zh/ui/DropBar).
