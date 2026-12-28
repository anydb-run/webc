# Compte enrere circular

Un arc negre s'escurça amb el temps, mentre que al centre es mostra el nombre de segons restants. Es pot col·locar al costat del text d'un botó o utilitzar de manera independent.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` retorna una funció d'inici i una funció de desmuntatge. En iniciar-se, crida immediatament la funció de retorn; després, actualitza cada segon i, en finalitzar, crida `0` i amaga el cercle.
- `init(seconds, end?)` rep el nombre total de segons i, opcionalment, una marca de temps de finalització (en mil·lisegons). Si no s'especifica cap marca de temps, el recompte comença des del moment actual. Per reprendre un compte enrere existent, proporcioneu el nombre total de segons i la marca de temps anteriors; l'arc mantindrà el progrés actual.
- Una nova crida a `init` substitueix el recompte anterior. `init(0)` finalitza immediatament, i `unmount()` elimina el temporitzador i el cercle.
