# Midtstilt tittelhode med metallisk gradient

Brukes øverst på siden som en kombinasjon av en stor, midtstilt tittel og undertittel, med en subtil metallisk gradient og lett typografi for introduksjonen.

## Brukseksempel

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Minimalistisk komponentbibliotek for flere plattformer')
```

## Parametere og returverdier

- `dom`：Vertsnode for montering
- `title`：Hovedtitteltekst
- `brief`：Undertitteltekst
- Returnerer `[setTitle, setBrief, unmount]`：Funksjoner for oppdatering av tittel, oppdatering av undertittel og opprydding ved avmontering.
