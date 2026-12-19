# Krye me titull gradient të embosuar në qendër

Përdoret për kombinimin e titullit kryesor dhe nëntitullit të vendosur në qendër në pjesën e sipërme të faqes, duke përdorur `background-clip: text` dhe hijen e brendshme Crisp për një teksturë të qartë të embosimit.

## Pika kryesore të integrimit

Pas montimit, thirrni `init(title, brief?)` për të vendosur sinkronisht titullin dhe nëntitullin. Kur hilet elementi i dytë, nëntitulli fshihet. Gjatë ndërrimit të gjuhës ruhet nyja origjinale; kur faqja shkatërrohet, thirrni `unmount()`.

## Shembull përdorimi

```js
const [init, unmount] = H1(host)
init('WebC', 'Bibliotekë minimale komponentësh multiplatformë')
```

## Parametrat dhe vlerat e kthyera

- `dom`: nyja pritëse ku do të lidhet elementi
- `title`: teksti i titullit kryesor
- `brief`: teksti i titullit dytësor
- Kthen `[init, unmount]`, për përditësimin e përmbajtjes dhe çmontimin e komponentit
