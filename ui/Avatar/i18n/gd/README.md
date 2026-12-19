# Dealbh-phròifil cruinn

Gairm `webc add Avatar`. Taisbean an dealbh-phròifil ann an liosta nan cunntasan no sa phròifil phearsanta; gearr an dealbh gu cruinn bho mheadhan.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` ceanglas an dealbh agus tilleas e gnìomh dì-cheangail. Ma tha far-ainm mu thràth ri taobh an dealbh, leig seachad an teacsa àiteachaidh.
- Mura h-eil seòladh dealbh-phròifil ann, chan eil feum air ceangal. Ma dh'fhàillig an dealbh a luchdadh, thèid am pàirt a thoirt air falbh leis fhè
- Faodaidh avatar stèidhichte a bhith air fhoillseachadh le earradh ainmichte `avatarClass(dom, cls, alt?)`. Cuir `background-image: url('./svg/sunset.svg')` air `.Avatar.Sunset`, an uair sin gairm `avatarClass(host, 'Sunset', 'Mira')`. Is e feart unmount a th' anns an toradh cuideachd.
- Is e 40 picsilean an trast-thomhas àbhaisteach; faodar meud a ghèarradh le `--avatar-size` air a' chonntainair. Gairm `unmount()` nuair a dh'fhalbhas tu bhon duilleag.

Cleachdas [Auth](https://webc.site/zh/ui/Auth) seòlaidhean roghainneach avatar bhon liosta cunntasan. Tha avatars suidhichte aig deireadh na loidhne cunntais. Bidh avatars nan cunntasan a dh'fhalbh a' cleachdadh filtir a' ghlaodha, fada 'na bhi an cunntasan eile a' cumail nan dathan tùsail.
