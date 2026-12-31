# Föst hliðarstikla sem aðlagar staðsetningu og hæð samkvæmt efsta leiðsluborðinu

Bættu `.DocRail` við hliðarstikluna og settu hana hlið við hlið við aðalefnið. Þegar flettað er á síðunni stendur hliðarstiklan fast undir leiðsluborðinu og ef efnið er of langt má fletta sjálfstæðlega í henni.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- Skjölleiðsögn, efnisyfirlit og tímalína blogga nota [Scroll](https://webc.site/zh/ui/Scroll) til að fletta í listanum, þar sem fyrirsagnir og sía haldast efst. Þegar listinn nær yfir tiltækan hæðarmun flettið eða færið bendilinn yfir svæðið með flettilistinn til að sjá flettilistinn. Þegar skipt er um grein fletist núverandi liður inn á sýnilegt svæði.
- `--nav-top` stjórnar staðsetningu fastæðingarinnar; sjálfgefið er 82px.
- `--rail-gap` stjórnar neðri frírúminu; sjálfgefið er 20px. Hámarks hæðin er lækkuð um þessar tvær fjarlægðir frá `100dvh`.
- [Menu](https://webc.site/zh/ui/Menu) og [Timeline](https://webc.site/zh/ui/Timeline) innihalda nú þegar snið fyrir hliðarstiklur. Í fleiri dálka uppsetningum má nota [DocGrid](https://webc.site/zh/ui/DocGrid).
