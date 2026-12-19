# Animasyona barkirinê ya tenê bi CSS

Tenê `Load` bi cih bîne da ku anîmasyona barkirinê ya govorî were nîşandan. Heke `Lg` di rûpelê de hate bicihkirin, pîlana reng û paşxaneya camî ya wê tê bikaranîn; bi `--c-load` jî rengê govorê tê sazkirin. Pêkhate xweber li sazûmana pergala "kêmbûna bandorên dînamîk" adapte dibe û bêyî ajotina JS tê derxistin.

## Xalên girêdanê

Girêka `Load` têxe nav herêya li bendê; dema daxwaz dest pê dike, `aria-busy`-a konteynerê saz bike, piştî qedînê nîşanderê rake û rewşa wê vegerîne. Di hundirê bişkokê de `Load Sm` bi kar bîne û bi hember `disabled`-a xwezayî saz bike; dema vegerîna alîkarê gazî kontrol dike.

## Mînakên bikaranînê

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Şîroveya polên şêwazê

- `.Load`: nîşanderê barkirinê yê goşeyî yê bingehîn bi pîvana `24x24px`
- `.Load.Sm`: nîşanderê kompakt bi pîvana `16x16px` ji bo bikaranîna di nav rêzê an bi pîvana bişkojkan
- `.Load.Big`: nîşanderê barkirinê yê berbiçav bi pîvana `36x36px`
- `.LoadBox` anîmasyona barkirinê di nav herêya naverê de di navendê de nîşan dide; bilindahiya herî kêm a standard `120px` e.
- `.LoadBox.LoadFloat` anîmasyona barkirinê di navenda vîstportê de nîşan dide; ji qonaxa ku koda pencereya pop-up hîn nehatiye daxistin û di rûpelê de hîn konteynera pencereya pop-up tune ye guncaw e. Ew klîkan asteng nake.
