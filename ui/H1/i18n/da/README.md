# Centeret, præget gradientoverskrift

En centreret kombination af hovedoverskrift og undertekst til toppen af siden, der gennem `background-clip: text` og en Crisp-indvendig skygge skaber en tydelig, graveagtig tekstur.

## Brugseksempel

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Minimalistisk komponentbibliotek på tværs af platforme')
```

## Parametre og returværdier

- `dom`: Den værtnode, som komponenten monteres på
- `title`: Hovedtiteltekst
- `brief`: Undertiteltekst
- Returnerer `[setTitle, setBrief, unmount]`: funktioner til opdatering af titlen, opdatering af undertitlen samt afmontering og oprydning
