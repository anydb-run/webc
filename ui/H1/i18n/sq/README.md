# Krye me gradacion metalik të qendëruar

Përdoret për kombinimin e titullit kryesor dhe titullit dytësor të qendëruar në pjesën e sipërme të faqes, me një gradacion të imët me efekt metalik dhe një paraqitje të thjeshtë me peshë të lehtë shkronjash.

## Shembull përdorimi

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Bibliotekë minimale komponentësh shumëplatformësh')
```

## Parametrat dhe vlerat e kthyera

- `dom`: nyja pritëse ku do të lidhet elementi
- `title`: teksti i titullit kryesor
- `brief`: teksti i titullit dytësor
- Kthen `[setTitle, setBrief, unmount]`: funksionet për përditësimin e titullit, përditësimin e përshkrimit dhe pastrimin gjatë çmontimit
