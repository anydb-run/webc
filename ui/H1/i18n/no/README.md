# Sentrert preget gradient-tittelhode

En sentrert kombinasjon av hovedtittel og undertittel øverst på siden, som gir en tydelig, gravert tekstur ved hjelp av `background-clip: text` og en Crisp-inner skygge.

## Brukseksempel

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Minimalistisk komponentbibliotek for flere plattformer')
```

## Parametere og returverdier

- `dom`：Vertsnode for montering
- `title`：Hovedtitteltekst
- `brief`：Undertitteltekst
- Returnerer `[setTitle, setBrief, unmount]`：Funksjoner for oppdatering av tittel, oppdatering av undertittel og opprydding ved avmontering.
