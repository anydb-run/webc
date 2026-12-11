# Hrein CSS-hleðsluhreyfing

Léttur hringlaga hleðsluþáttur í hreinum stíl, byggður á hönnunarefnum `Lg`. Sjálfgefið róslegt hlutlaust gráskema (hægt að yfirskrifa með `--c-load`), aðlagast sjálfkrafa stillingum fyrir minnkaða hreyfingu, án nokkurs JS-runtime-útflutnings.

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
- `.LoadBox`: Miðjupláshaldari (sjálfgefin lágmarkshæð `120px`), oft notað sem pláshaldari áður en ósamstæðugt efni er fest
