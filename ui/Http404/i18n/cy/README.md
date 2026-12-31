# Cydran dudalen gwall 404

Cydran rhyngweithiol gyda phlentyn ysbryd gwydr hylifol a neges 404 ganolog, yn cynnwys dilyniant llygaid, taflu laser digofaint ac easter egg ffrwydro a hail-brofiwr wrth glicio; mae'n cefnogi newid cyfeiriad targed a iaith yn y lle drwy `setHref` a `$i18n`.

## Pwyntiau integreiddio

Safle statig: pasio cyfeiriad y dudalen gartref yn ddigon. Pan fo angen i gael cefndlys un tudalen gymryd dros y gweithred nychymalu, darparu `onHome(href, event)`. Ar ôl newid iaith, galwch `setHref(next)`; bydd y galw-yn-ôl yn derbyn y cyfeiriad newydd. Pan gadewir y dudalen gwall, galwch `unmount()`.

## Enghraifft ddefnydd

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Paramedrau a gwerthoedd dychwelyd

- `dom`：elfen y cynhwysydd targed
- `home_href`：cyfeiriad dolen i'r dudalen gartref, yn ddiofyn `'/'`
- `onHome(href, event)`：galwad ôl-ymadfer dewisol i rwystro clicio'r botwm yn ôl (yn aml i neidio PJAX)
- Gwerth dychwelyd `[setHref, unmount]`：`setHref(next_href)` yn diweddaru dolen y botwm yn ôl, `unmount()` yn glirio'r cylch animeiddio, haenau laser/canvas ac yn dinistrio'r cydran
