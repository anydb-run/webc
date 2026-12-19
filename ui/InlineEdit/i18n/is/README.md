# Ritun einnar línu á staðinn

Hentar fyrir stuttan texta eins og notandanöfn og viðurnöfn. Smelltu á bleytann eða tvísmelltu á núgildið, þá skiptir innsiglingarsviðið um sýnileika og velur upprunalega textann. Ýttu á Enter eða smelltu á hákvarð til að vista, eða á Esc eða kross til að hætta. Ef fókus er fjarlægður varðveitist drög.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('notandanafn', 'Þetta notandanafn er þegar í notkun')
```

- `rename(value)` fær texta þar sem for- og afturrými hafa verið skorið burt. Við velgengisvörun skilar hún `1`, við synjun `0`, en netvillum veldur beinni undantekningu. Ósamhliðandi skil er stutt.
- Tómt efni má ekki senda inn. Ef ekkert hefur breyst er innsiglingarsviðinu einfaldlega lokað. Við mistekna vörun varðveitist innskráningin og hægt er að reyna aftur eftir breytingar. Valfrjáls `onSaved(value)` er aðeins kölluð þegar raunveruleg breyting hefur tekist.
- Seinasti stikillinn er `autocomplete` fyrir innfætt innsiglingarsvið, og sjálfgefið gildi er `off`.
- `init(title, invalid?)` uppfærir heiti og synjunarboðskap. Hægt er að kalla hana aftur þegar tungumáli er skipt, en núverandi innskráning helst óbreytt.
- Ytri hnappur getur kallað `start()` til að hefja ritun. Þegar farið er af síðunni skal kalla `unmount()`.

Þegar fleiri innsiglingarsvið eru send inn samtímis má nota `editForm` úr [EditRow](https://webc.site/zh/ui/EditRow) til að festa eyðublað á aðskildri síðu.
