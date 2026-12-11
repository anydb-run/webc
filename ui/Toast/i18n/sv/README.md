# Staplad lättviktsmeddelanderad (stödjer vanligt och fel-läge)

Visa meddelandefält staplade i det övre högra hörnet av skärmen, som kan stängas manuellt eller försvinna automatiskt.

## Användningsexempel

```js
toast('Ändringar sparade', 3)
toastErr('Nätverksanrop misslyckades')
```

## Parametrar och export

- `toast(msg_or_render, timeout_s = 5, dom, cls)`: Visar meddelanderaden och returnerar en `close()`-funktion för stängning, vid `timeout_s = 0` stängs den inte automatiskt
- `toastErr(msg_or_render, timeout_s = 5, dom)`: Visar en meddelanderad med röd felstil
- Standardexporten är densamma som `toast`
