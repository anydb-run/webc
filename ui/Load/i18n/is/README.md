# Hrein CSS-hleðsluhreyfing

Það nægir að innleiða `Load` sérstaklega til að sýna hringlaga hleðsluandliti. Ef `Lg` er þegar innleitt á síðunni eru litakerfið og glerbakgrunnurinn notaðir sjálfstæðir, en einnig má stilla lit hringarins með `--c-load`. Íhluturinn aðlagast sjálfkrafa kerfisstillingunni um minni hreyfingar og virkar án JS-lyftiforritunar.

## Aðalatriði við innleiðingu

Settu `Load`-hnútinn á svæðið sem bíður eftir niðurstöðum. Þegar beiðni hefst skaltu setja `aria-busy` á kúpuna, en þegar henni lýkur skaltu fjarlægja vísibikann og endurstilla stöðuna. Notaðu `Load Sm` inni í hnappi og stilltu jafnframt innbyggða `disabled`-eiginleikann; það er kallandið sem ákveður hvenær hann er aftur virkjaður.

## Notkunardæmi

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Lýsing á stílflokkum

- `.Load`: Sjálfgefinn hringlaga hleðsluvísir, `24x24px`
- `.Load.Sm`: Þröngur, `16x16px` vísir í innlínuskeyti eða hnappastærð
- `.Load.Big`: Áberandi hleðsluvísir, `36x36px`
- `.LoadBox` sýnir hleðsluandlitið miðsvæðis í innihaldsgeiranum; sjálfgefin lágmarks hæð er `120px`.
- `.LoadBox.LoadFloat` sýnir hleðsluandlitið miðsvæðis á sýnisgeiranum og hentar vel á því stigi þegar kóði sprettigluggans er ekki enn sóttur og enginn sprettigluggakúpur er til á síðunni. Hann kemur ekki í veg fyrir smelli.
