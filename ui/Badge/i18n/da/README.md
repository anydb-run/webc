# Stilar til tællebadges og statuspiller

Rent stilbaseret, halvtransparent glas-mikropillebadge (`.Badge`) med dempet farvet baggrund, tynd kantlinje og subtil top-højlys. Standardtypografien bruger `11px` ens-bredde-cifre, med indbyggede semantiske varianter for standard, primær, succes, advarsel og fejl.

## Nøglepunkter for integration

Efter at have importeret stilen skal du blot tilføje `Badge` til tællingsnoden. Opdateres antallet, ændres teksten direkte. Ved statusskift skiftes klasser som `Ok` og `Err`, uden at der kræves initialisering eller abonnement. Når farve bruges til at udtrykke status, skal en tekstlig beskrivelse også bevares.

## Brugseksempler

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Beskrivelse af stilklasser

- `.Badge`: Basis glas-tællingspille (`20px` høj, `11px` skriftstørrelse), aktiverer `tabular-nums` ens-bredde-cifre
- `.Badge.Main`: Label med dempet primærfarvet baggrund og kantlinje
- `.Badge.Ok`: Label med dempet grøn baggrund og kantlinje
- `.Badge.Warn`: Label med dempet amber baggrund og kantlinje
- `.Badge.Err`: Label med dempet rød baggrund og kantlinje
