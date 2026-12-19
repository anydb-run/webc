# Stijlen voor tellerbadges en statuspillen

Alleen styling, glazen micro-pilbadge (`.Badge`), deelt het glazen vlak (`--bg-ctl`), haarlijnrand en zachte schaduw met `.BtnC`/`.BtnP`, standaard tabulaire cijferopmaak, met ingebouwde reguliere, primaire, succes- en waarschuwingsvarianten.

## Belangrijke integratiepunten

Importeer de stijl en voeg `Badge` toe aan het tellingsknooppunt. Om het aantal bij te werken, wijzigt u de tekst rechtstreeks. Om de status te wisselen, vervangt u de klasse door `Ok`, `Err` of dergelijke; initialisatie of abonnementen zijn niet nodig. Wanneer u kleur gebruikt om de status weer te geven, behoudt u de tekstuele uitleg.

## Gebruiksvoorbeelden

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Uitleg van stijlklassen

- `.Badge`: basis glazen tellerpil (`20px` hoog), met ingeschakelde `tabular-nums` tabulaire cijfers
- `.Badge.Main`: primair omlijnd tekstlabel
- `.Badge.Ok`: groen omlijnd tekstlabel
- `.Badge.Err`: rood omlijnd tekstlabel
