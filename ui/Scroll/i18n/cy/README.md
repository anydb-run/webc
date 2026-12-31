# Cynhwysydd bar sgrolio troshaen rhithiol ysgafn

Cuddio'r bar sgrolio brodorol a llunio llithrydd arnofiol y gellir ei lusgo ar y ddwy echelin fertigol a llorweddol.

## Pwyntiau cysylltu allweddol

Rhoddwch uchder neu led y gall y host sgrolio ynddo yn gyntaf, ac yna cysylltwch y cynnwys isod â'r `inner` a ddychwelir. Ar ôl mewnosod neu dynnu cynnwys yn anghyfartal, neu newid o guddiedig i weledol, galwch `sync()` i ddiweddaru'r bar sgrolio. Wrth ddadgosod, glanhewch y cynnwys isod yn gyntaf, ac yna galwch `unmount()`.

## Enghraifft o ddefnydd

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Paramedrau a gwerthoedd dychwelyd

- Nôd gwesteiwr allanol â uchder neu led penodol
- `axis`：cyfeiriad y sgorrio, `'v'` (fertigol) neu `'h'` (llorweddol)
- `cls` yw enw'r dosbarth arddull ychwanegol. Ar gyfer rhestrau fertigol ag uchder ansicr fel blwch islaw, defnyddiwch `Scroll(container, 'v', 'Fit')`, a gosodwch `max-height` ar nod gwreiddiol y gydran sgrolio `.Scroll.V.Fit`. Pan fo cynhwys yn brin, bydd yr uchder yn crebachu gyda'r cynnwys; pan fydd yn fwy na'r terfan uchaf, caiff gofod ar gyfer y bar sgrolio ei neilltuo'n awtomatig.
- Dychwylir `[inner, sync, unmount]`：cynhwysydd cynnwys, ffwythiant ailgyfrifo maint a ffwythiad dinistrio
- Pan fo angen gwrando ar sgrolio, lleoli neu ailosod, defnyddiwch yr allforfa enwedig `scrollView(inner)` i gael y nod sgrolio gwirioneddol.
