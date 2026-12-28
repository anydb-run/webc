# Stijlen voor tellerbadges en statuspillen

Pure-CSS, semi-transparante glazen mini pill-badge (`.Badge`) met lichtgetinte achtergrond, dunne omlijning en subtiele topglans; standaard `11px` monospace-cijferafronding; vijf ingebouwde semantische varianten: neutraal, primair, succes, waarschuwing en fout.

## Belangrijke integratiepunten

Importeer de stijl en voeg `Badge` toe aan het tellingsknooppunt. Om het aantal bij te werken, wijzigt u de tekst rechtstreeks. Om de status te wisselen, vervangt u de klasse door `Ok`, `Err` of dergelijke; initialisatie of abonnementen zijn niet nodig. Wanneer u kleur gebruikt om de status weer te geven, behoudt u de tekstuele uitleg.

## Gebruiksvoorbeelden

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Uitleg van stijlklassen

- `.Badge`: basis glazen telpill (hoogte `20px`, lettergrootte `11px`), met `tabular-nums` monospace-cijfers ingeschakeld
- `.Badge.Main`: label met primair-gekleurde lichtgetinte achtergrond en omlijning
- `.Badge.Ok`: label met groen-lichtgetinte achtergrond en omlijning
- `.Badge.Warn`: label met amberkleurige lichtgetinte achtergrond en omlijning
- `.Badge.Err`: label met rood-lichtgetinte achtergrond en omlijning
