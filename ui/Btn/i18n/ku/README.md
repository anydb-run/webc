# Pergala yekgirtî ya bişkokên camê mayîn

Li ser bingeha tokenên sêwiranê yên `Lg`, bi pîvanên yekgirtî bişkokên asayî, bişkokên karûbarî sereke, bişkokên hişyariyê, bişkokên amûrî yên dorî û bişkokên îkonên di nav rêzê de pêşkêş dike.

## Xalên girêdanê

Di xalê ketina pêkhateyê de `./ui/Btn/_.js` bixwîne. Bûyerên bişkojê ji aliyê bangker ve tên girêdan. Dema daxwaz tê şandin, `button.disabled = true` saz bike û piştî qedandinê li gorî rewşa karûbarê wê vegerîne. Dema ku hejmartina paşve ya koda piştrastkirinê hîn didomîne, divê bişkojê neçalak bimîne. Bişkojên îkonî divê nîşanekî xwendinbar peyda bikin.

## Mînakên bikaranînê

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Ravekirina polên şêwazê

- `.Btn`: bişkojka asayî ya camî ya kapsulî; modîfîkerên `.Main` (şînê sereke), `.Err` (sorê hişyariyê) û `.Pill` (pilula camê mayîn a dorî) piştgirî dike
- `.Btn.Add` nîşana zêdekirinê ya ku bi rengê nivîsê re diguhere li ber nivîsê nîşan dide; dema li ser vebe an tê pêlan jî dîtinbar dimîne. Dikare bi `.Main` û `.LgBtn` re were kombînekirin.
- `.Btn.Multiline`: Nivîsên dirêj xweber tên veguhastin rêzê, bişkoj jî li gorî naverokê bilindtir dibe; ji bo karên kêlek-bi-kêlek li ser ekranên teng guncaw e.
- `.BtnC`: bişkojka amûrî ya dorî ya asîmanî ya `44x44px`; modîfîkera `.Sm` (bişkojka biçûk a kompakt a `28x28px`) piştgirî dike û cihgirtina îkonê ya `.Ico` di hundirê xwe de dihewîne
- `.BtnP`：Bi `.BtnC` re heman bingeha kapsulên şûşeyî parve dike, bişkojka textê ya tabletî (bilindahiya `44px`, firehî xweber li gorî naverokê), `.A` nîşana hêmanê heyî ye (siya hundurketî)
- `.BtnIco`: bişkojka îkonê ya di nav rêzê ya `32x32px` (xweber li hember tengbûnê diparêze)
