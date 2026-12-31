# Rêzeya bişkojkan ê îkonên adaptîf

`webc add DropBar` bimeşînin. Rêzeya bişkojkan rêzek îkonên dorhêlî bi rêzê nîşan dide. Dema cih kêm be, li cihê dawî bişkojka sêgoşe xuya dibe; bi klîka wê [DropGrid](https://webc.site/zh/ui/DropGrid) vedibe. Piştî ku konteyner firehtir bibe, bişkojkên zêdetir dîsa vedigerin rêzê.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Rêyên din ên têketinê', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` konteynerê, lîsteya `[bextserdest, navê klasiya îkonê]` û klasiya vebijarkî ya şêwaza rêzeya bişkojkan werdigire. Şêwazên îkonan wekî `.Google > .Ico` hem li ser rêzê hem jî li ser panelê bandor dike.
- `init(title, label_li, aria_li?)` navê xwendina ekranê ya bişkojka vekirinê, naveroka panelê û naveroka vebijarkî ya xwendina ekranê ya bişkojkên rêzê saz dike. Heke hêla sêyem were paşguhkirin, naveroka panelê têîcarî tê bikaranîn.
- `unmount()` guhertina pîvanan jê dike, qata vekirî digire û bişkojkan radike.
