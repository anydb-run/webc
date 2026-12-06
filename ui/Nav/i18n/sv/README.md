# Transparent flytande takfastnavigeringsfält

Transparent navigeringsfält utan ram med platser på båda sidor, som automatiskt döljs vid nedåtrullning och visas vid uppåtrullning i rullningsbehållaren.

## Användningsexempel

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Parametrar och returvärden

- `dom`：Värdnoden att montera på
- `scroll_view`：Valfri behållare för rullningsövervakning; vid angivning aktiveras döljning vid nedåtrullning och visning vid uppåtrullning
- Returnerar `[left, right, unmount]`：behållare för vänster- respektive högerslots samt avmonterings- och städningfunktion
