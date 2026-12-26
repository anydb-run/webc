# Sentrert preget gradient-tittelhode

En sentrert kombinasjon av hovedtittel og undertittel øverst på siden, som gir en tydelig, gravert tekstur ved hjelp av `background-clip: text` og en Crisp-inner skygge.

## Viktige punkter for integrering

Etter montering, kall `init(title, brief?)` for å synkront stille tittel og undertittel. Hvis det andre argumentet utelates, fjernes undertittelen. Ved språkskifting beholdes den opprinnelige noden; når siden ødelegges, kall `unmount()`.

## Brukseksempel

```js
const [init, unmount] = H1(host)
init('WebC', 'Minimalistisk komponentbibliotek for flere plattformer')
```

## Parametere og returverdier

- `dom`：Vertsnode for montering
- `title`：Hovedtitteltekst
- `brief`：Undertitteltekst
- Returnerer `[init, unmount]`, brukt til å oppdatere innhold og avmontere komponenten
