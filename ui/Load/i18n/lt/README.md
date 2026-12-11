# Grynojo CSS krovimo animacija

Remiantis `Lg` dizaino žetonais sukurtas lengvas, tik stiliais paremtas žiedinės krovimo animacijos komponentas. Numatytasis stilius – santūri neutralių pilkos skalės atspalvių paletė (ją galima perrašyti per `--c-load`), animacija automatiškai prisitaiko prie sumažinto judesio nustatymų, be jokių JS vykdymo aplinkos eksportų.

## Naudojimo pavyzdys

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Stiliaus klasių aprašymas

- `.Load`: numatytasis `24x24px` žiedinis krovimo indikatorius
- `.Load.Sm`: kompaktiškas `16x16px` įterptinis arba mygtuko dydžio indikatorius
- `.Load.Big`: ryškus `36x36px` krovimo indikatorius
- `.LoadBox`: centre esantis vietos rezervavimo konteineris (numatytasis minimalus aukštis `120px`), dažnai naudojamas vietai rezervuoti prieš prijungiant asinchroninį turinį
