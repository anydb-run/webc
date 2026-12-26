# Ielādes animācija tikai ar CSS

Pietiek atsevišķi importēt `Load`, lai parādītu apļa formā slodzes animāciju. Ja lapa jau ir importējusi `Lg`, tiks izmantota tās krāsu palete un stikla aizmugure; apļa krāsu var iestatīt arī ar `--c-load`. Komponents automātiski pielāgojas sistēmas iestatījumiem, kas samazina dinamiskos efektus; eksports nav pieejams bez JS izpildlaika.

## Pieslēgšanas pamatprincipi

Ievietojiet `Load` mezglu zonā, kurā notiek gaidīšana. Sākot pieprasījumu, iestatiet konteinera `aria-busy`; pabeigšanā noņemiet indikatoru un atjaunojiet šo stāvokli. Pogā izmantojiet `Load Sm` un vienlaikus iestatiet dzimto `disabled` — atpakaļgriešanas laiku nosaka izsauces puse.

## Lietošanas piemērs

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Stilu klašu apraksts

- `.Load`: noklusējuma `24x24px` gredzenveida ielādes indikators
- `.Load.Sm`: kompakts `16x16px` indikators lietošanai rindā vai pogā
- `.Load.Big`: labi pamanāms `36x36px` ielādes indikators
- `.LoadBox` centrē slodzes animāciju satura zonā; noklusējuma minimālais augstums ir `120px`.
- `.LoadBox.LoadFloat` parāda slodzes animāciju skata loga centrā — piemērots posmam, kad uznirstošā loga kods vēl nav lejupielādēts un lapā vēl nav uznirstošā loga konteinera. Tas nebloķē klikšķus.
