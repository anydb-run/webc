# Bar nawigaidd tryloyw arnofiannol ar y top

Bar nawigaidd tryloyw heb ffin gyda slotiau ar y ddwy ochr, sy'n cefnogi tynnu'n ôl yn awtomatig wrth sgrolio i lawr a chodi arnofiannol wrth sgrolio i fyny.

## Enghraifft o ddefnydd

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Paramedrau a gwerthoedd dychwelyd

- `dom`：nod hosydd i'w gysylltu arno
- `scroll_view`：cynhwysydd monito sgrolio dewisol; pan gaiff ei drosglwyddo, mae'n actifadu tynnu i lawr a dangos i fyny
- Dychwela `[left, right, unmount]`：cynhwysyddion slot chwith a dde, ynghyd â ffwythiant glanhau dadosoddi
