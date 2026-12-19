# Telbadge- en statuspillestyle

Puur gestileerde glas mikro-pil-embleem (`.Badge`) wat die glasoppervlak (`--bg-ctl`), hare-dun rand en sagte skaduwees met `.BtnC`/`.BtnP` deel; standaard monospesiale syferopstelling; ingeboude gewone, hoofkleur-, sukses- en waarskuwingssemantiese variasies.

## Aansluippunte

Laai die styl in en voeg `Badge` by die tellingknooppunt. Om die hoeveelheid op te dateer, verander bloot die teks; om die status te wissel, vervang die klasse soos `Ok` en `Err` — geen inicialisering of intekening is nodig nie. Gebruik jy kleur om die status aan te dui, behou terselfdertyd die teksbeskrywing.

## Gebruiksvoorbeelde

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Verduideliking van stylklasse

- `.Badge`: basiese glas-tel-pil (`20px` hoog), met `tabular-nums` monospesiale syfers
- `.Badge.Main`: hoofkleur-omlynde tekstetiket
- `.Badge.Ok`: groen-omlynde tekstetiket
- `.Badge.Err`: rooi-omlynde tekstetiket
