# Container voor lichte code-weergave en kopiëren met één klik

Codeblok en commandovak met een lichte, subtiel verlopen glazen textuur, voorzien van een ingebouwde `Copy`-knop met icoon.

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
