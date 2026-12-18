# Staplad lättviktsmeddelanderad (stödjer vanligt och fel-läge)

Visa meddelandefält staplade i det övre högra hörnet av skärmen, som kan stängas manuellt eller försvinna automatiskt.

## Användningsexempel

```js
toast('Ändringar sparade', 3)
toastRender((body, close) => {
  body.textContent = 'Anpassat innehåll'
  close()
})
toastErr('Nätverksanrop misslyckades')
```

## Parametrar och export

- `toast(msg, timeout_s = 5, dom = null)`: visar en meddelanderad med ren text och returnerar `close()`-funktionen för stängning; vid `timeout_s = 0` stängs den inte automatiskt
- `toastRender(render, timeout_s = 5, dom = null)`: `render(body, close)` anpassar innehållet och returnerar en städningsfunktion
- `toastErr(msg, timeout_s = 5, dom = null)`: använder samma underliggande implementering och visar en meddelanderad med röd felstil
- Standardexporten är densamma som `toast`
