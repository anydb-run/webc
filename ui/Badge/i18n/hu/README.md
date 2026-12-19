# Számlálójelvények és állapotjelző-kapszulák stílusa

Kizárólag stílusbeli üveghatású mikropirula jelvény (`.Badge`), amely a `.BtnC`/`.BtnP` elemekkel közöli az üvegfelületet (`--bg-ctl`), a hajszálvékony keretet és a lágy árnyékot; alapértelmezés szerint monospaced számformázású, beépített szokásos, főszínes, sikeres és figyelmeztető jelentésű változatakkal.

## Beillesztési szempontok

A stílusok importálása után adja hozzá a `Badge` elemet a számláló csomópontjához. A mennyiség frissítésekor módosítsa közvetlenül a szöveget, az állapotváltáskor cserélje ki az `Ok`, `Err` és hasonló osztályokat, nincs szükség inicializálásra vagy előfizetésre. Ha színnel jelzi az állapotot, a szöveges leírást is tartsa meg.

## Használati példák

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Stílusosztályok leírása

- `.Badge`: alapvető üveghatású számláló pirula (`20px` magas), `tabular-nums` monospaced számformázással
- `.Badge.Main`: főszín kontúros szövegjelvény
- `.Badge.Ok`: zöld kontúros szövegjelvény
- `.Badge.Err`: piros kontúros szövegjelvény
