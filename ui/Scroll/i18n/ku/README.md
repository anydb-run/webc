# Konteynera sivik a skrolbarê vîrtûel ê serovî

Skrolbarê xwezayî veşêre û li her du eksên serûjor û astengî sliderên asêkirî yên kişandinê bikişîne.

## Xalên girêdanê

Pêşî ji mêvandar bilindahî an firehiyeke skrolbar veqetîne, paşê naveroka jêrîn bi `inner`a vegerandî ve girêde. Piştî zêdekirin, jêbirin an veguhertina naverokê ji veşartî bo dîtinbar (bi awayekî asînkron), `sync()` bide xebitandin da ku şûrê skrolê nûvekirin bike. Dema rakirinê, pêşî naveroka jêrîn paqij bike, paşê `unmount()` bide xebitandin.

## Mînaka bikaranînê

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametre û nirxên vegerandî

- `dom`：Girêka hostê derveyî ya bilindahî an firehiya wê sabît e
- `axis`：Araliya scrollê, `'v'`（vertîkal）an `'h'`（asoyî）
- `cls` navê polê şêwazê yê zêdekirî ye. Ji bo lîsteyên vertîkal ên bi bilindahîya neyekgirtî wekî qutiya daketî, dikare `Scroll(container, 'v', 'Fit')` were bikaranîn; li ser girêka kokê ya pêkhateya skrolê `.Scroll.V.Fit` `max-height` were danîn. Dema naverok kêm be, bilindahî bi naverok re biçûk dibe; dema ji sînorê jorîn derbas bibe, bi awayekî xweber ji şûrê skrolê cih tê veqetandin.
- `[inner, sync, unmount]` vedigerîne: konteynera naverokê, fonksiyona ji nû ve hesabkirina pîvanan û fonksiyona tunekirinê
- Dema ku hewce be skrolkirin, cihgirtin an vegerandina sifirê bişopînin, ji bo bidestxistina girêka skrolê ya rastîn `scrollView(inner)` ya navgirtî ya derxistî bi kar bînin.
