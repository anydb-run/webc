# Kuzuia kuruka bila kusasisha ndani ya tovuti na kufungua viungo vya nje kwenye dirisha jipya

Zana ya JS tupu ya upande wa kivinjari ya kukikoa viungo na kuzuia mibonyezo; viungo vya HTML vya chanzo kimoja hushughulikiwa na routing au PJAX bila kusasisha, huku viungo vya nje vikifunguliwa kiotomatiki kwenye dirisha jipya (inatumika tu upande wa Web).

## Mfano wa matumizi

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Kifungo cha kutoa nje

- `selfLink(a, e, skip_li)`: Kwa viungo vya HTML vya chanzo kimoja, huzuia kuruka kwa msingi na hurudisha `[url, same_doc, hash]` (viungo vya nje huongezewa `target="_blank"` na `rel="noopener noreferrer"` kiotomatiki na hurudisha `null`)
- `linkBind(root, onNav, skip_li)`: Huwakilisha tukio la `click` kwenye chombo, saini ya kazi ya kurudishia ni `(url, same_doc, hash, link)`, hurudisha kazi ya kuondoa
- `DEFAULT_SKIP_LI`: Orodha ya awali ya viambishi vya rasilimali zisizobadilika zilizopuuzwa (`/static/`, `/ls/`, `/font/` na kadhalika)
