# Kuzuia kuruka bila kusasisha ndani ya tovuti na kufungua viungo vya nje kwenye dirisha jipya

Zana ya JS safi inayolenga upesi wa kivinjari kwa ajili ya kuainisha viungo na kuzuia mibofyo; viungo vya HTML vya asili ileile vinachukuliwa na router, huku viungo vya nje vikifunguliwa kiotomatiki kwenye dirisha jipya (inatumika kwa upesi wa Web tu).

## Hatua muhimu za kuunganisha

Kuna viungo vingi vinavyobadilika ndani ya chombo, `linkBind(root, onNav)` huunganishwa mara moja tu. `onNav` hupokea anwani ya lengo, iko kwenye ukurasa uleule, anchor, na kiungo cha awali. Ukurasa ambao tayari umechukuliwa na [router](https://webc.site/zh/ui/router) hauhitaji kuunganishwa tena. Wakati wa kuondoa chombo, tumia utendaji wa kufuta unaorudishwa.

## Mfano wa matumizi

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Kifungo cha kutoa nje

- `selfLink(a, e, skip_li?, local?)`: Kwa viungo vya HTML vya asili ileile, huzuia kuruka kwa chaguo-msingi na kurudisha `[url, same_doc, hash]` (viungo vya nje hujazwa kiotomatiki `target="_blank"` na `rel="noopener noreferrer"` na kurudisha `null`).
- `linkBind(root, onNav, skip_li?, local?)`: Hupokea tukio la `click` kwenye chombo; saini ya kazi ya kurejea ni `(url, same_doc, hash, link)`, na hurudisha utendaji wa kuondoa.
- `DEFAULT_SKIP_LI`: Orodha ya awali ya viambishi vya rasilimali zisizobadilika zilizopuuzwa (`/static/`, `/ls/`, `/font/` na kadhalika)
- `local` ni `false` kwa msingi. Wakati wa kuangalia faili za ndani, uwasilisha `true` ili kuzuia viungo vya njia ya mizizi na anchor vya protokoli ileile.
