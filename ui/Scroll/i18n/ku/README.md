# Konteynerê sivik ê du-alî ji bo scrollbarên virtual ên serhev

Scrollbarên xwezayî veşêre û li her du eksenan, vertîkal û asoyî, sliderên asoyî yên kişandinê bikişîne; bi Web û Lynx `scroll-view` re lihevhatî ye.

## Mînaka bikaranînê

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametre û nirxên vegerandî

- `dom`：Girêka hostê derveyî ya bilindahî an firehiya wê sabît e
- `axis`：Araliya scrollê, `'v'`（vertîkal）an `'h'`（asoyî）
- `cls`：Navê klaseya şêwazê ya zêdekirî
- `[inner, unmount, sync]` vedigere：Konteynerê naverokê, fonksiyona hilweşandinê û fonksiyona ji nû ve hesabkirina pîvanan
