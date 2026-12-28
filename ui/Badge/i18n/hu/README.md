# Számlálójelvények és állapotjelző-kapszulák stílusa

Tisztán stílusos, félig áttetsző üvegezett mini keksz alakú jelvény (`.Badge`), halvány háttérszín, vékony szegély és finom felső kiemeléssel; alapértelmezetten `11px` monospace számformátumot alkalmaz, öt beépített szemantikai variánssal: alap, elsődleges, sikeres, figyelmeztető és hibás.

## Beillesztési szempontok

A stílusok importálása után adja hozzá a `Badge` elemet a számláló csomópontjához. A mennyiség frissítésekor módosítsa közvetlenül a szöveget, az állapotváltáskor cserélje ki az `Ok`, `Err` és hasonló osztályokat, nincs szükség inicializálásra vagy előfizetésre. Ha színnel jelzi az állapotot, a szöveges leírást is tartsa meg.

## Használati példák

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Stílusosztályok leírása

- `.Badge`: alap üvegezett számláló-keksz (magasság: `20px`, betűméret: `11px`), `tabular-nums` monospace számokkal
- `.Badge.Main`: elsődleges színes halvány háttérrel és szegéllyel ellátott jelvény
- `.Badge.Ok`: zöldes halvány háttérrel és szegéllyel ellátott jelvény
- `.Badge.Warn`: borostyánszínű halvány háttérrel és szegéllyel ellátott jelvény
- `.Badge.Err`: vöröses halvány háttérrel és szegéllyel ellátott jelvény
