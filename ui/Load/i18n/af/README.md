# Suiwer CSS-laai-animasie

’n Liggewig ringlaai-animasiekomponent met suiwer styl, geïmplementeer op grond van `Lg`-ontwerptokens; dit gebruik by verstek ’n ingetoë neutrale grysskaal (kan met `--c-load` oorskryf word), pas outomaties aan by verminderde-beweging-instellings en het geen JS-looptyduitvoere nie.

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
- `.LoadBox`: gesentreerde plekhouerhouer (standaard minimumhoogte `120px`), word dikwels gebruik as plekhouer voordat asynchrone inhoud gemonteer word
