# Astengkirina bê nûvekirinê ya nav-malperê û vekirina girêdanên derveyî di pencereyeke nû de

Amûrekî tenê bi JS e ji bo kategorîzekirina girêdanan û astengkirina klîkan li aliyê gerokê; girêdanên HTML ên heman malperê bê nûvekirin ji hêla router an PJAX ve tên girtin, girêdanên derveyî jî bixweber bi hedefa pencereyeke nû tên veqetandin (tenê ji bo aliyê Webê guncaw e).

## Mînakên bikaranînê

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Navgînên derxistinê

- `selfLink(a, e, skip_li)`: Girêdanên HTML ên heman malperê rê li ber derbasbûna standard digire û `[url, same_doc, hash]` vedigerîne (ji bo girêdanên derveyî bixweber `target="_blank"` û `rel="noopener noreferrer"` lê zêde dike û `null` vedigerîne)
- `linkBind(root, onNav, skip_li)`: Di nav konê de bûyera `click` temsîl dike; îmzeya callbackê `(url, same_doc, hash, link)` e û fonksiyona betalkirinê vedigerîne
- `DEFAULT_SKIP_LI`: Lîsteya pêşgiravên çavkaniyên statîk ên ku bi awayê standard tên derbaskirin (`/static/`, `/ls/`, `/font/` û hwd.)
