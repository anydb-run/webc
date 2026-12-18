# Interkaptado sen refreŝigo interne de la retejo kaj malfermo de eksteraj ligiloj en nova fenestro

Pura JS-ilo por la retumila flanko, kiu klasifikas ligilojn kaj interkaptas iliajn klakojn; HTML-ligiloj de la sama domajno estas senrefreŝige prenitaj de la rutado aŭ PJAX, dum eksteraj ligiloj aŭtomate estas agorditaj por malfermiĝi en nova fenestro (nur por la reta flanko).

## Ekzemploj de uzo

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Eksportitaj interfacoj

- `selfLink(a, e, skip_li)`: por HTML-ligiloj de la sama domajno ĉesas la defaŭltan transiron kaj redonas `[url, same_doc, hash]` (por eksteraj ligiloj ĝi aŭtomate aldonas `target="_blank"` kaj `rel="noopener noreferrer"` kaj redonas `null`)
- `linkBind(root, onNav, skip_li)`: proksias la eventon `click` en la ujo; la signaturo de la revenkialo estas `(url, same_doc, hash, link)`, kaj redonas funkcion por malmunti la aŭskultadon
- `DEFAULT_SKIP_LI`: listo de defaŭltaj prefiksoj de statikaj rimedoj, kiuj estas preterlasataj (`/static/`, `/ls/`, `/font/` ktp.)
