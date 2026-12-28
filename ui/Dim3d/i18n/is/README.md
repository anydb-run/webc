# Málamerkingayfirleggur fyrir tegnerstegningar

Vigurlag yfirfallslags sem sýnir rauntímumálamerkingar samhliða teikniskerfi WebGPU. Halist skýrt á háskerðum skjám, án viðbótar textúruminnis eða shader-afsöfnunar, og aflökar hnútum sjálfkrafa þegar málbúrir eru tekin aftur.

```js
const [update, unmount] = Dim3d(
  host,
  [
    [40.6, -8.575, 13.85, 0],
    [-40, 37.8, 18, 0, 'Ø ']
  ],
  { span: 128, font_size: 3.1, ink: [0.086, 0.314, 0.761] }
)

update([1, 1], rect.width / 64, 1)
unmount()
```

- `Dim3d(host, spec_li, opt?)`: `host` er hniggurinn sem bærir yfirfallslagið; `spec_li` er fylki af tenglum `[x, y, value_units, align, prefix]`, þar sem `align` tekur gildin `0` (vinstrajafnan), `1` (miðjupláss), `2` (hægri jöfnun); `prefix` er valfrjálst (t.d. þvermálsmerkið `Ø `).
- Valmöguleikar `opt`: `span` (hliðarlengd sjáramyndar, sjálfgefin `128`), `font_size` (leturstærð í SVG-notaeyninu, sjálfgefin `3.25`), `ink` (RGB-normaðt talsnið), `flip_y` (hvort Y-ásur sé snúinn til að passa við að WebGPU noti upp sem jákvætt, sjálfgefin `true`), `count` (hvort tölurnar hliði samhliða framvindu, sjálfgefin `true`), `slide` (hliðrunarafstæða, sjálfgefin `1.6`), `decimals` (fjöldi titla, sjálfgefin `2`).
- `update(prog_li, unit?, alpha?)`: Uppfærir tölur og stöður samkvæmt framvindu `0..1` og rauntíma hlutfallsþátti fyrir hvert lið; þegar framvind nær nálægt `1` er lokað við nákvæmt lokagildi og sleppt DOM-skráningu ef engin breyting; skilar hvort uppfærsla átti stað í rammannum.
- Mörk: Engar einingar sýnast sem endaforritunir, fastbreidd tölustafir notaðir til að forðast talningarskrið; þegar gennmáttur allra málamerkinga er ekki yfir `0.002` er `<svg>`-hnútur fjarlægður sjálfkrafa; `unmount()` má kalla endurhæft (idempotent).
