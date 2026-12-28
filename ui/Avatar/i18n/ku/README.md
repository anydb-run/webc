# Wêneyê profîlê yê dorhêlî

`webc add Avatar` bimeşîne. Wêneyê profîlê li lîsteya hesabyan an di profîla kesane de nîşan bide; wêne ji navendê ve tê birîn da ku bibe dorhêl.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` wêneyê girêdide û fonksiyona rakirinê vedigere. Heke li kêleka wêneyê navê bikarhêner hebe, nivîsa alternatîf nayê nîşandan.
- Heke navnîşana wêneyê profîlê tune be, ne hewce ye wêneyê were girêdan. Heke barandina wêneyê têk biçe, pêkhate bi xwe tê rakirin; ne tîpa yekem, ne wêneyê cihgir û ne jî wêneyê xerab tê nîşandan.
- Ji bo wêneyên profîlê yên statîk, dikare bi navê `avatarClass(dom, cls, alt?)` were derxistin. Ji bo `.Avatar.Sunset` bi danîna `background-image: url('./svg/sunset.svg')` û paşê bi bangkirina `avatarClass(host, 'Sunset', 'Mira')` bikar bînin. Nirxa vegerandî jî fonksiyoneke rakirinê ye.
- Bi awayê bingehîn, tîrêj 40 pîksel e; bi danîna `--avatar-size` li ser konteynerê dikare mezinahî were guhertin. Dema ji rûpelê derdikevin, `unmount()` bang bikin.

[Auth](https://webc.site/zh/ui/Auth) navnîşana wêneyê profîlê ya vebijarkî ya lîsteya hesabyan bi kar tîne. Wêneyê profîlê li dawiya rêza hesabê tê nîşandan. Wêneyê hesabên ku derketine bi fîltreya griyan tê nîşandan, lê wêneyê hesabên din bi rengên xwe yên orîjînal dimînin.
