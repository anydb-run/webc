# Astengkirina bê nûvekirinê ya nav-malperê û vekirina girêdanên derveyî di pencereyeke nû de

Amûreke tenê ji JS ya aliyê gerokê ye ji bo kategorîkirina girêdanan û astengkirina klîkan; girêdanên HTML yên heman çavkaniyê tên dan routerê, girêdanên derveyî jî bixweber di pencereyeke nû de tên vekirin (tenê ji bo aliyê Webê guncaw e).

## Xalên girêdanê

Dema di konteynerê de gelek girêdanên dînamîk hene, `linkBind(root, onNav)` tenê carekê tê girêdan. `onNav` navnîşana armancê, ka heman rûpel e an na, anchorê û girêdana orîjînal wergire. Rûpelên ku ji aliyê [Router](https://webc.site/zh/ui/router) ve hatine rêvebirin hewce nînin ku ji nû ve bên girêdan. Dema konteyner tê rakirin, fonksiyona bêgirkirinê ya vegerandî bimeşînin.

## Mînakên bikaranînê

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Navgînên derxistinê

- `selfLink(a, e, skip_li?, local?)`: Girêdanên HTML yên heman çavkaniyê ji veguhastina standard diparêze û `[url, same_doc, hash]` vedigerîne (girêdanên derveyî bixweber `target="_blank"` û `rel="noopener noreferrer"` têne temamkirin û `null` vedigerînin)
- `linkBind(root, onNav, skip_li?, local?)`: Li ser konteynerê bûyera `click` temsîl dike; îmzeya callbackê `(url, same_doc, hash, link)` e û fonksiyoneke rakirinê vedigerîne
- `DEFAULT_SKIP_LI`: Lîsteya pêşgiravên çavkaniyên statîk ên ku bi awayê standard tên derbaskirin (`/static/`, `/ls/`, `/font/` û hwd.)
- `local` bi xweber `false` e. Dema pêşdîtina pelên herêmî tê kirin, bi şandina `true` girêdanên rêya kokê û anchoran ên bi heman protokolê tên astengkirin.
