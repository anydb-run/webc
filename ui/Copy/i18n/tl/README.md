# Isang one-click na component ng button para sa pagkopya ng icon (may bubble tooltip at awtomatikong reset)

Isang siksik na kontrol ng pagkopya ng icon; pagkatapos i-hover o i-click, ipinapakita ang status sa pamamagitan ng lumulutang na bubble tooltip at awtomatikong nagre-reset pagkalipas ng dalawang segundo。

## Halimbawa ng paggamit

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Mga paliwanag sa parameter

- `dom`: Ang target na node kung saan ikakabit
- `textGet`：ang string na kopyahin o function para basahin ang teksto `() => string`
- Return value：`unmount()` — ang cleanup function para sirain ang mga event, timer, at subscription sa wika
