# Meno ng mga icon na awtomatikong nakaayos

Patakbuhin ang `webc add DropGrid`. Ang bilog na triangular na button ang magbubukas ng panel ng mga icon; angkop ito sa toolbar at login popup. Pipiliin ng panel ang bilang ng row at column batay sa lapad ng container, natitirang espasyo ng viewport, at pinakamahabang label; naka-center ang huling row. Kung hindi sapat ang taas, maaari itong i-scroll.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Higit pang aksyon', ['Kopyahin', 'Ibahagi'])
```

- `DropGrid(dom, item_li, cls?)` Inaayos ang mga icon gamit ang lapad ng `dom`. Ang `cls` ay ang estilo ng trigger button; default nito ay `BtnC`.
- Ang bawat item ay `[callback, icon class]`; itakda ang icon gamit ang `.CopyIcon > .Ico`. Ang `init(title, label_li)` ay sabay na ina-update ang screen reader name ng button at ang teksto ng mga opsyon; muling susukatin ang panel na nakabukas na.
- Gumagamit ang arrow keys para lumipat sa pagitan ng mga row o sa kaliwa't kanan; pindutin ang Enter para isagawa, at Esc para isara at ibalik ang focus sa button. Muling ginagamit ng component ang positioning at closing logic ng [DropMenu](https://webc.site/zh/ui/DropMenu). Tawagin ang `unmount()` bago ito alisin.
- Kung kailangan mong direktang magpakita ng ilang button sa labas, gamitin ang [DropBar](https://webc.site/zh/ui/DropBar).
