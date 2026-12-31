# Tímalínustýring með ársflokkuðum dagakortum

Listi af dagsedlarþýðum kortum, flokkuð eftir ári, fyrir færslulista bloggs og útgáfuskrár. Á skjáborðstölum er hann fastur hliðarstikill; á þröngum skjám (`<= 860px`) breytist hann í venjulegan lista með fullri breidd síðunnar. Styður CSR-vörpun og stöðuga vatnsetningu SSG.

## Aðgangsaðferðir

Tímalínan notar flokkunarlýstu sem gagnagrunn. Eftir að `onPick(href, name)` hefur verið sent sér umsóknin um stökk. `init(title, group_li)` uppfærir samstundis titil, ársflokka og heildarfjölda. `setActive(indexOrHref)` uppfærir aðeins núverandi atriði. Fyrir kyrrstæðar síður þarf aðeins að kalla `timelineHydrate(root)` til að taka yfir flokkun merkjanna.

## Notkunardæmi

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Bloggur', [
  ['2026', [['Vélagerðarbirting', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Stigvaxandi vatnsetning stöðugs DOM (festir festingartákn-fellusíu)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Stiklar og útflutningur

- `Timeline(dom, onPick = null, extraRender = null)` skilar `[init, setActive, unmount]`.
- `init(title, group_li)` uppfærir titil, flokka og fjölda. Hver flokkur er á forminu `[ár, greinalisti]` og hver grein er á forminu `[titill, dagsetning, tengill, hvort valið sé, ISO-dagsetning]`. Tengill er sjálfgefið tómur strengur, valið er sjálfgefið false og ef ISO-dagsetningin er sleppt er sýnilega dagsetningin notuð.
- `setActive(indexOrHref)` uppfærir núverandi atriði út frá vísitölu sem byrjar á núlli eða tengilslóð. Ef `onPick(href, name)` hefur verið sent kemur smellur á spil í veg fyrir upprunalegt stökk og kallar aftur á viðkomandi fall. Eftir að fallinu lýkur ákveður umsóknin hvernig farið er áfram.
- `extraRender(act)` tekur við hnúti aðgerðarsvæðisins við fyrstu innlimun og má bæta við hnöppum eða íhlutum. Fallið skilar einnig hreinsifalli.
- Nafngreint útflutning: `timelineHydrate(root)` — vökvar `.TagFilter`-fellilistan sem SSR sendi beint út yfir í `ui/TagFilter`, fjalir spil sem ekki samsvara merkinu og ár án efnis út frá `data-tag`-eiginleika spilsins og skilar eyðingarfalli.
