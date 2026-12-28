# Ikonkieslys met outomatiese uitleg

Voer `webc add DropGrid` uit. Die sirkelvormige driehoekknop klap die ikonpaneel uit en is geskik vir werkbalks en aanmeldingsvensters. Die paneel kies die aantal rye en kolomme volgens die houer se breedte, die beskikbare ruimte in die sigvenster en die langste etiket; die laaste ry word sentraal uitgelik. Die paneel kan gerol word indien die hoogte onvoldoende is.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Meer aksies', ['Kopieer', 'Deel'])
```

- `DropGrid(dom, item_li, cls?)` gebruik die breedte van `dom` om die ikone uit te lê. `cls` is die styl van die aktiveerknop, standaard `BtnC`.
- Elke item is `[aanspreekfunksie, ikonklassnaam]`; die ikoon word met `.CopyIcon > .Ico` ingestel. `init(title, label_li)` werk die knop se skermleesnaam en die opsietekste gelyktydig by; 'n reeds uitgeklap paneel word weer gemeet.
- Beweeg met die pyle tussen rye of horisaal, Enter om uit te voer, Esc om in te klap en die fokus na die knop terug te gee. Die komponent hergebruik die posisionerings- en sluitingslogika van [DropMenu](https://webc.site/zh/ui/DropMenu). Roep `unmount()` aan voordat dit verwyder word.
- Indien 'n paar knoppe direk buite die paneel vertoon moet word, gebruik [DropBar](https://webc.site/zh/ui/DropBar).
