# Telbadge- en statuspillestyle

Suiwer-styl, semi-deurskynende glas mikro-pilvormige badge (`.Badge`), met vaelkleur-agtergrond, fyn omtrek en subtiele bo-hoogligting, gebruik standaard `11px` ewebrede-syfertipografie, met vyf ingeboude semantiese varianties: standaard, hoofkleur, sukses, waarskuwing en fout.

## Aansluippunte

Laai die styl in en voeg `Badge` by die tellingknooppunt. Om die hoeveelheid op te dateer, verander bloot die teks; om die status te wissel, vervang die klasse soos `Ok` en `Err` — geen inicialisering of intekening is nodig nie. Gebruik jy kleur om die status aan te dui, behou terselfdertyd die teksbeskrywing.

## Gebruiksvoorbeelde

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Verduideliking van stylklasse

- `.Badge`: basis glas-tellingspil (hoogte `20px`, lettergrootte `11px`), aktiveer `tabular-nums` ewebrede-syfers
- `.Badge.Main`: hoofkleur vaelkleur-agtergrond en omtrek-inslag
- `.Badge.Ok`: groen vaelkleur-agtergrond en omtrek-inslag
- `.Badge.Warn`: amper vaelkleur-agtergrond en omtrek-inslag
- `.Badge.Err`: rooi vaelkleur-agtergrond en omtrek-inslag
