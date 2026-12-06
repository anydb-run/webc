# Centreret titelhoved med metallisk gradient

En kombination af en centreret stor titel og undertitel øverst på siden, med en raffineret metallisk gradient og let introduktionstypografi.

## Brugseksempel

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Minimalistisk komponentbibliotek på tværs af platforme')
```

## Parametre og returværdier

- `dom`: Den værtnode, som komponenten monteres på
- `title`: Hovedtiteltekst
- `brief`: Undertiteltekst
- Returnerer `[setTitle, setBrief, unmount]`: funktioner til opdatering af titlen, opdatering af undertitlen samt afmontering og oprydning
