# Container voor lichte code-weergave en kopiëren met één klik

Codeblok en commandovak met een lichte, subtiel verlopen glazen textuur, voorzien van een ingebouwde `Copy`-knop met icoon.

## Kernpunten voor integratie

Gebruik `Code(dom, text)` wanneer u slechts één tekstfragment weergeeft. Taalaanduidingen en inline-modi kunnen worden weggelaten. Wanneer het commando wijzigt, roept u direct `setText(next)` aan, waardoor de kopieerknop de bijgewerkte inhoud leest. Wanneer u een codeblok verwijdert, roept u `unmount()` aan om de kopieerinteractie op te ruimen.

## Gebruiksvoorbeeld

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parameters en retourwaarden

- `dom`: host-node waaraan wordt gekoppeld
- `text`: Aanvankelijke code-string, die later ter plekke wordt bijgewerkt via `setText(text)`
- `lang`: optionele taalachtergang
- `inline`: bepaalt of de compacte eenregels commandomodus wordt ingeschakeld, standaard `false`
- Retourneert `[setText, unmount]`: functie voor het bijwerken van de inhoud en functie voor opruimen bij ontkoppeling
- Als er al een codeknooppunt bestaat, gebruikt u de benoemde export `codeCopy(root, code)` om een kopieerknop aan de container toe te voegen. De geretourneerde opruimfunctie verwijdert de knop en behoudt de oorspronkelijke code.
