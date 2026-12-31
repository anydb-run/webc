# Skakel plaaslike berging en bladsytstatus tweerigting

Koppel 'n string aan 'n sleutelnam in die blaaier. Hergebruik [store](https://webc.site/zh/ui/store) om localStorage te lees en skryf, [rx](https://webc.site/zh/ui/rx) om dieselfde-bladsy-instansies te sinkroniseer, en [dom](https://webc.site/zh/ui/dom) om storage-ontvangers oor tabs te deel.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` vereis 'n nie-leë sleutelnam en 'n opdateringsfunksie. By die eerste koppeling word `apply(value)` onmiddellik aangeroep. As daar geen rekord is of die stoor nie beskikbaar is nie, word 'n leë string oorgegee.
- `save(value)` skryf 'n string en kennisgee ander bindings met dieselfde naam, maar skryf nie terug na die oorsprongsparty nie. Herhalende waardes word nie aangemeld nie. Herlees die sleutel wanneer inskrywings in ander oortjies gewysig of uitgewis word.
- Verskillende velds gebruik verskillende sleutels. Selfs as stowing onbeskikbaar is, kan die gemonteerde instansies op die huidige bladsie steeds sinkroniseer word.
- `unbind()` ontkoppel die binding en deactiveer die skrif-funksie wat hier teruggegee is. Dit kan herhaaldelik aangeroep word.
