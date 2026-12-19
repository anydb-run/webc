# 404-villusíðukomponentur

Miðstætt 404-villuboð og samspilskilfluttingur með lítilli vökvaglergeyti, innihaldandi augnaspor, reiðilega leysigeisla og sprengingu við smell sem endurgerir hana, með stuðningi við að skipta um áfangastað og tungumál á staðnum með `setHref` og `$i18n`.

## Aðgangsaðferðir

Fyrir kyrrstæðar vefsíður nægir að senda inn slóð forsíðunnar. Ef einasíðuvafraforrit þarf að yfirtaka afturferðir, skal útvega `onHome(href, event)`. Eftir tungumálsskipti er `setHref(next)` kallað og afturkallið fær nýju slóðina. Þegar farið er frá villusíðu er `unmount()` kallað.

## Notkunardæmi

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Stiklar og skilaröð

- `dom`: Festingartæki fyrir komponentinn
- `home_href`: Slóð aftur á forsíðu, sjálfgefið `'/'`
- `onHome(href, event)`: Valfrjálst afturkall sem kemur í veg fyrir smell á afturhnappinn (oft notað við PJAX-skiptum)
- Skilaröð `[setHref, unmount]`: `setHref(next_href)` uppfærir slóð afturhnappsins, `unmount()` hreinsar hreyfingarrásina, leysigeisla- og teiknilög og eyðir komponentinum
