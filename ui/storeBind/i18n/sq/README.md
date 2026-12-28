# Lidhja dydrejtimëse e storage-s vendore me gjendjen e faqes

Në shfletues, lidhen varget sipas emrit të çelësit. Ripërdoret [store](https://webc.site/zh/ui/store) për lexim dhe shkrim në localStorage, [rx](https://webc.site/zh/ui/rx) për sinkronizimin e instancave brenda të njëjtës faqe, dhe [dom](https://webc.site/zh/ui/dom) për dëgjimin e storage-s të ndarur ndërmjet tab-eve.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` merr si argumente një emër çelësi jo të zbrazët dhe një funksion përditësimi. Gjatë lidhjes së parë, thërrillet menjëherë `apply(value)`. Nëse nuk ekziston asnjë rekord ose storage nuk është i disponueshëm, përcillet varg i zbrazët.
- `save(value)` shkruan vargun dhe njofton lidhjet e tjera me të njëjtin emër, pa u shkruar mbrapsht te ana nismtare. Vlerat e përsëritura nuk shkaktojnë njoftim. Kur një tab tjetër e modifikon ose e pastron regjistrimin, ky çelës lexohet përsëri.
- Fushat e ndryshme përdorin emra të ndryshëm çelësish. Edhe kur storage nuk është i disponueshëm, instancat e montuara në faqen aktuale mund të sinkronizohen ende.
- `unbind()` shpërbën lidhjen dhe çaktivizon funksionin e shkruarjes të kthyer nga kjo thirrje. Mund të thirret disa herë.
