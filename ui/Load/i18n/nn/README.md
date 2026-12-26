# Rein CSS-lasteanimasjon

Det er nok å importere `Load` separat for å vise ei ringforma lasteanimeasjon. Når sida allereie har importert `Lg`, tek komponenten over fargepaletten og glasbakgrunnen hennar. Du kan òg bruke `--c-load` for å stille inn fargen på ringen. Komponentane tilpassar seg automatisk systeminnstillingar for reduserte dynamiske effektar, og det blir ikkje eksportert noko ved JS-køyretid.

## Viktige punkt ved integrering

Set `Load`-noden inn i området som ventar. Når førespurnaden startar, set du `aria-busy` på behaldaren. Når den er ferdig, tek du bort indikatorane og gjenopprettar tilstanden. Innanfor knappen bruker du `Load Sm` og set samstundes den opphavlege `disabled`-attributten. Det er kalleren som styrer når han blir aktivert att.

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
- `.LoadBox` viser lasteanimeasjonen sentrert i innhaldsområdet. Standard minste høgd er `120px`.
- `.LoadBox.LoadFloat` viser lasteanimeasjonen midt i synsfeltet. Dette passar for fasen der koden for popup-vindauget enno ikkje er lasta ned og der det heller ikkje finst nokon behaldar for popup-vindauget på sida enno. Han blokkerer ikkje klikk.
