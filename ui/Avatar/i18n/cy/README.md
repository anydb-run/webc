# Avatar cylchog

Rhun `webc add Avatar`. Dangoswch yr avatar yn y rhestr cyfrifon neu'r proffil personol; tynnir y llun i gylch o'i ganol.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- Mae `Avatar(dom, url, alt?)` yn mowntio'r llun ac yn dychwelyd ffwythiant dad-fowntio. Os oes enw defnyddiwr wrth ymyl y llun eisoes, anghofier y testun amgen.
- Os nad oes cyfeiriad avatar, nid oes angen mowntio. Os methu llwytho'r llun, tynnir y gydran yn awtomatig heb ddangos y llythyren gyntaf, delw nodwedd neu ddelw wedi'i ddifrodi.
- Ar gyfer avatar statig, defnyddiwch allforiant enwedig `avatarClass(dom, cls, alt?)`. Gosodwch `background-image: url('./svg/sunset.svg')` ar `.Avatar.Sunset`, yna galwch `avatarClass(host, 'Sunset', 'Mira')`. Yn y un modd, mae'r gwerth dychwelyd yn ffwythiant dad-fowntio.
- Y diamedr rhagosol yw 40 pixell; gellir addasu'r maint drwy osod `--avatar-size` ar y cynhwysydd. Pan fyddwch yn gadael y dudalen, galwch `unmount()`.

Mae [Auth](https://webc.site/zh/ui/Auth) yn defnyddio cyfeiriadau avatar dewisol o'r rhestr cyfrifon. Mae'r avatar ar ben y llinell gyfrif. Ar gyfer cyfrifon sydd wedi cael eu cychwynnol allan, defnyddir hidlydd llwydion ar yr avatar; ar gyfer cyfrifon eraill, cadwir y lliwiau gwreiddiol.
