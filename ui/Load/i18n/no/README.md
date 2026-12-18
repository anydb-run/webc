# Ren CSS-lasteanimasjon

En lett, stilbasert ringformet lasteanimasjonskomponent implementert med designtokener fra `Lg`. Som standard brukes en dempet, nøytral gråtoneskala (kan overskrives med `--c-load`). Tilpasser seg automatisk innstillinger for redusert bevegelse. Ingen eksport av JS-kjørbar kode.

## Bruksempel

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Beskrivelse av stilklasser

- `.Load`: Standard ringformet lasteanviser på `24x24px`
- `.Load.Sm`: Kompakt indikator på `16x16px` for linjebruk eller knappstørrelse
- `.Load.Big`: Iøynefallende lasteanviser på `36x36px`
- `.LoadBox`: Sentrert plassholderbeholder (standard minimumshøyde `120px`), ofte brukt som plassholder før asynkront innhold er montert
