# Rein CSS-lasteanimasjon

Ein lett komponent for ringforma lasteanimasjon i reine stilar, implementert med `Lg`-designtoken, med ein dempa og nøytral gråskalapalett som standard (kan overstyrast med `--c-load`), automatisk tilpassing til innstillingar for redusert rørsle og ingen JS-runtime-eksport.

## Bruksdøme

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Skildring av stilklassar

- `.Load`: Standard ringforma lasteindikator på `24x24px`
- `.Load.Sm`: Kompakt indikator på `16x16px` for bruk i linje eller i knappar
- `.Load.Big`: Godt synleg lasteindikator på `36x36px`
- `.LoadBox`: Midtstilt plasshaldarkonteinar (standard minstehøgd `120px`), ofte brukt som plasshaldar før asynkront innhald blir montert
