# Arina bi muturreko birrindu birtual gainjartuen ontzia

Ezkutatu jatorrizko eskorramendu-barra eta marraztu arrastatzeko deslizagailu flotanteak bi ardatzetan, Web eta Lynx-eko `scroll-view`-rekin bateragarria.

## Erabilera-adibidea

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametroak eta itzulketa-balioak

- `dom`：Kanpoko altuera edo zabalera finkatutako nodo ama
- `axis`：biratze- norabidea, `'v'` (bertikala) edo `'h'` (horizontal)
- `cls`：estilo-klasearen izena gehitu
- `[inner, unmount, sync]` itzultzen du: edukia edukitzeko kontainerra, suntsitzeko funtzioa eta tamaina berrirabazteko funtzioa
