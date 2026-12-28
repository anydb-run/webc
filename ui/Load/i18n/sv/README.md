# Laddningsanimation i ren CSS

Att inkludera `Load` ensam räcker för att visa en cirkulär laddningsanimation. Om sidan redan har `Lg` såvervs är dess färgschema och glasbakgrund, och man kan även använda `--c-load` för att ställa in ringens färg. Komponenten anpassar sig automatiskt till systeminställningen för minskade rörelseffekter och exporteras utan JS-runtime.

## Viktiga punkter för integration

Placera `Load`-noden i det område som väntar. Sätt behållarens `aria-busy` när begäran startar, och ta bort indikatorn samt återställ tillståndet när den är klar. Använd `Load Sm` i knappen och sätt samtidigt det inbyggda attributet `disabled`. Anroparen styr när knappen återaktiveras.

## Användningsexempel

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Beskrivning av stilklasser

- `.Load`: Ringformad laddningsindikator, `24x24px` som standard
- `.Load.Sm`: Kompakt indikator på `16x16px` för inline- eller knappbruk
- `.Load.Big`: Iögonfallande laddningsindikator på `36x36px`
- `.LoadBox` visar laddningsanimationen centrerat inom innehållsområdet, med en standardminimihöjd på `120px`.
- `.LoadBox.LoadFloat` visar laddningsanimationen mitt i viewporten, vilket passar i det skede då popup-koden ännu inte har laddats ner och det inte finns någon popup-behållare på sidan. Den blockerar inte klick.
