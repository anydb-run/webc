# Víkka út flotglugga nálægt virkjunarhnappi og stjórna lokuðum tíma

Ætlað til endurnýtingar hjá Select, SelectSearch, DropMenu og InputDate. Saman með LgPanel-stíl Lg eru ramma, hringló, bakgrunnur og skuggi samræmdir. Flotglugginn notar efstu lág vafrans til að forðast skorun frá rúllanlegum umbúnaði. Sá sem kallar á ferlið ber ábyrgð á innihaldi, hlutverki, virkjunarviðburði og áherslu eftir opnun.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root` inniheldur virkjunarhnappinn `trigger` og flotgluggann `menu`. Fjórði stikinn getur tilgreint staðsetningareiningu; sjálfgefið er hnappurinn.
- Fimmti stikinn `fit(menu, width, height)` getur stillt stærð netlitsins út frá breidd ytri röðar og tiltækri hæð, með forgöngu að sýna ofan við.
- `isOpen()` kanna ástand. `aria-expanded` á virkjunareiningunni gefur til kynna útvíkkun, og hægt er að velja stíl flotgluggans með `:popover-open`. `position()` staðsetur að nýju eftir innihaldsbreytingar.
- `close()` feldur gluggann, en `dismiss()` skilar einnig áherslu til hnappsins. Að ýta á Esc hefur sama áhrif og `dismiss()`. Flotglugginn feldist þegar smellt er utan, áhersla færist burt, ytri hlutur er rullaður eða stærð gluggans er breytt.
- `unmount()` feldur gluggann og hreinsar hlustanir; hnútinn er fjarlægður af sá sem kallar á ferlið.
