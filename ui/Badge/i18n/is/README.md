# Stíll talningamerkja og stöðupilla

Hreint stílt glert litla pillumerki (`.Badge`) sem deilar gleryfirborði (`--bg-ctl`), hársárþykktum ramma og mjúkum skugga með `.BtnC`/`.BtnP`, sjálfgefin töluleg uppsetning með jafnbreiu leturgerð, innbyggðar skilmerkilegar útgáfur fyrir venjulegt, aðallit, velgengd og viðvörun.

## Lykilatriði um innleiðingu

Eftir að hafa flutt inn sniðin þarf einungis að bæta `Badge` við töluknotinn. Við uppfærslu á fjöldanum nægir að breyta textanum beint, og við skiptingu á stöðu er skipt um flokka á borð við `Ok` og `Err`, án upphafsetningar eða áskriftar. Þegar litir eru notaðir til að bera fram stöðu skal jafnframt halda textalýsingunni.

## Dæmi um notkun

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Skýring á stílflokkum

- `.Badge`: Grundglert talpillumerki (`20px` á hæð), virkar `tabular-nums` jafnbreiu tölur
- `.Badge.Main`: Merki með aðallita úmlínun og texta
- `.Badge.Ok`: Merki með grænni úmlínun og texta
- `.Badge.Err`: Merki með rauðri úmlínun og texta
