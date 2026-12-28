# Einvalsskeljhlutur með ör

Keyrðu `webc add DropChoice`. Hentar til að skipta milli einnar aðgerðar við fastan titil. Núverandi val er sýnt með bláum texta og SVG-ör á vinstri hlið; þegar skeljhluturinn er opnaður aftur er fókusinn á núverandi vali.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Innskráning með síma', ['Innskráning með lykilorði', 'Innskráning með SMS'], 0)
```

- `DropChoice(dom, pick_li, cls?)` tekur við valkostafallbrotum í röð; sjálfgefinn stíll hnappsins er `BtnIco`.
- `init(title, label_li, index?)` stillir nafn til skermlestur, texta valkosta og völdu undirvísu sem byrjar á núlli. Í fyrsta sinn er fyrsti kosturinn valinn sjálfgefið. Þegar tungumáli er skipt má sleppa undirvísunni til að varðveita valið.
- Eftir val er skeljhluturinn lokaður og samsvarandi afturkall keyrt. Orrustikill upp og niður færa fókus, en Esc hættir valinu. `unmount()` fjarlægir hnappinn, pallinn og hlustanirnar.
- Fyrir einu sinni aðgerðir, notaðu [DropMenu](https://webc.site/zh/ui/DropMenu); fyrir táknagerð, notaðu [DropGrid](https://webc.site/zh/ui/DropGrid).
