# 404 error page component

Sentral na 404 prompt at interactive na liquid-glass ghost component, kasama ang eye-tracking, galit na pagpapalabas ng laser, at Easter egg ng pagsabog at muling pagkabuhay kapag kinlik; sinusuportahan ang in-place na pagpapalit ng target na address at wika gamit ang `setHref` at `$i18n`.

## Halimbawa ng paggamit

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Mga parameter at return value

- `dom`: target na container element para sa mounting
- `home_href`: address ng link pabalik sa homepage, default ay `'/'`
- `onHome(href, event)`: opsyonal na callback upang harapin ang pag-click sa back button (karaniwang ginagamit sa PJAX navigation)
- Return value `[setHref, unmount]`: ina-update ng `setHref(next_href)` ang link ng back button; nililinis ng `unmount()` ang animation loop, laser/canvas layers, at pinapatay ang component
