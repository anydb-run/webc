# Suiwer CSS-laai-animasie

Deur `Load` afsonderlik in te sluit, kan die ringlaaiaanimering vertoon word. Wanneer `Lg` reeds op die bladsy ingesluit is, word sy kleurskema en glasagtergrond oorgeneem; `--c-load` kan ook gebruik word om die ring se kleur in te stel. Die komponent pas outomaties by stelselinstellings wat dinamiese effekte verminder, en word sonder JS uitgevoer.

## Belangrike punte vir integrasie

Plaas die `Load`-node in die gebied wat wag. Wanneer die versoek begin, stel die houer se `aria-busy` in; nadat dit voltooi is, verwyder die aanwyser en herstel dié status. Gebruik `Load Sm` binne die knoppie en stel terselfdertyd die ingeboude `disabled`-eienskap; die aanroeper beheer wanneer dit herstel word.

## Gebruiksvoorbeeld

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Verduideliking van stylklasse

- `.Load`: standaard `24x24px` ringlaai-aanwyser
- `.Load.Sm`: kompakte `16x16px` aanwyser vir inlyngebruik of knoppiegrootte
- `.Load.Big`: opvallende `36x36px` laai-aanwyser
- `.LoadBox` vertoon die laaiaanimering in die middel van die inhoudsgebied, met ’n standaardminimumhoogte van `120px`.
- `.LoadBox.LoadFloat` vertoon die laaiaanimering in die middel van die sigvenster. Dit is geskik vir die stadium waarin die pop-up-kode nog nie afgelaai is nie en daar nog geen pop-uphouer op die bladsy is nie. Dit keer nie klikke nie.
