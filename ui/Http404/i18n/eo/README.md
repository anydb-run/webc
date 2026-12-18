# Komponento de 404-erarpaĝo

Centrita 404-raporto kaj interagiva komponanto de likvavitra fantometo, inkluzive de sekvado de la okuloj, pafado de koleraj laseraj rajoj kaj kaŝita funkcio de eksplodo-re-naskiĝo per klako; ebligas surloke ŝanĝi la celadreson kaj lingvon per `setHref` kaj `$i18n`.

## Ekzemploj de uzo

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Parametroj kaj revenvaloroj

- `dom`：la konteinera elemento por alkroĉado
- `home_href`：adreso de la ligilo al la ĉefpaĝo, defaŭlte `'/'`
- `onHome(href, event)`：opcia reagona funkcio por intercepti klakon de la reenbutono (kutime uzata por PJAX-trafiko)
- Revenvaloro `[setHref, unmount]`：`setHref(next_href)` ĝisdatigas la ligilon de la reenbutono; `unmount()` forigas la animacian cirkaŭon, la laseran/kanvasan tavolojn, kaj detruas la komponanton
