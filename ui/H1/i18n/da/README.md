# Centeret, præget gradientoverskrift

En centreret kombination af hovedoverskrift og undertekst til toppen af siden, der gennem `background-clip: text` og en Crisp-indvendig skygge skaber en tydelig, graveagtig tekstur.

## Nøglepunkter ved integration

Efter montering kaldes `init(title, brief?)` for synkront at indstille titel og undertitel. Udelades den anden parameter, ryddes underteksten. Ved sprogskift bevares den oprindelige node, og ved sletning af siden kaldes `unmount()`.

## Brugseksempel

```js
const [init, unmount] = H1(host)
init('WebC', 'Minimalt tværplatform-komponentbibliotek')
```

## Parametre og returværdier

- `dom`: Den værtnode, som komponenten monteres på
- `title`: Hovedtiteltekst
- `brief`: Undertiteltekst
- Returnerer `[init, unmount]` til opdatering af indhold og afinstallation af komponenten
