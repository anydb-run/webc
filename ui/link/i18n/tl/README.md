# Pag-block ng in-page na walang refresh at pagbubukas ng external link sa bagong window

Isang purong JS na tool sa browser para sa pag-uuri ng link at pagpo-block ng pag-click; ang mga HTML link na nasa parehong domain ay ipinapasa sa router, habang ang mga external link ay awtomatikong binubuksan sa bagong window (para lamang sa Web).

## Mga Pangunahing Punto ng Integrasyon

Kapag may maraming dynamic na link sa loob ng container, isang beses lang i-bind ang `linkBind(root, onNav)`. Tinatanggap ng `onNav` ang target address, kung nasa parehong pahina ito, ang anchor, at ang orihinal na link. Hindi na kailangang i-bind ulit ang mga pahinang nasa ilalim na ng [Router](https://webc.site/zh/ui/router). Kapag ina-unload ang container, tawagin ang nireturn na unbind function.

## Mga halimbawa ng paggamit

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Mga exported interface

- `selfLink(a, e, skip_li?, local?)`: Pinipigilan ang default na pag-jump ng mga HTML link na nasa parehong domain at nagre-return ng `[url, same_doc, hash]` (ang mga external link ay awtomatikong dinadagdagan ng `target="_blank"` at `rel="noopener noreferrer"` at nagre-return ng `null`)
- `linkBind(root, onNav, skip_li?, local?)`: Nagpe-proxy ng `click` event sa container; ang signature ng callback ay `(url, same_doc, hash, link)`, at nagre-return ito ng unload function
- `DEFAULT_SKIP_LI`: Listahan ng mga default na pinangbabayang prefix ng static resource (`/static/`, `/ls/`, `/font/`, atbp.)
- Ang `local` ay `false` bilang default. Kapag nagpe-preview ng mga lokal na file, ipasa ang `true` para ma-intercept ang mga link sa root path at anchor na nasa parehong protocol.
