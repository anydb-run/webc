# Kikoa cha ulinganifu cha vipande vya kuteleza vya pande mbili kilichopunguzwa

Huificha vipande vya kuteleza vya asili na kuchora vipeperushi vinavyoelea na kuvutika kwenye mihimili miwili ya wima na mlalo, huku kikidumu na `scroll-view` ya Web na Lynx.

## Mfano wa matumizi

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Vigezo na thamani zinazorudishwa

- `dom`: nodi ya mwenyeji ya nje yenye urefu au upana uliowekwa
- `axis`: mwelekeo wa kuteleza, `'v'` (wima) au `'h'` (mlalo)
- `cls`: jina la darasa la ziada la mitindo
- Rudisha `[inner, unmount, sync]`: kikoa cha maudhui, funksiyo ya kuondoa na funksiyo ya kukokotoa upya vipimo
