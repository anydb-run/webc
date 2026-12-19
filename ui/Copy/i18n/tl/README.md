# Isang one-click na component ng button para sa pagkopya ng icon (may bubble tooltip at awtomatikong reset)

Kapag i-hover, ipakita ang 「Kopyahin」. Pagkatapos isulat sa clipboard, ipakita ang 「Nakopya na」; kapag tinanggihan ng browser ang pagsulat, ipakita ang 「Nabigo ang pagkopya」. Awtomatikong magre-reset ang prompt pagkalipas ng dalawang segundo.

## Mga Pangunahing Punto sa Pag-integrate

Ipasa ang function na kumukuha ng teksto sa `Copy(dom, textGet)`. Halimbawa, para kopyahin ang nilalaman ng input box, gamitin ang `Copy(dom, () => input.value)`; babasahin lamang ang kasalukuyang value sa pag-click. Hindi na kailangang i-mount muli kapag nagbago ang teksto. Kapag aalis sa page, tawagin ang ibinalik na unmount function.

## Halimbawa ng paggamit

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Mga paliwanag sa parameter

- `dom`: Ang target na node kung saan ikakabit
- `textGet()`：Isang function na nagbabasa ng text na kokopyahin sa bawat pag-click, at dapat itong magbalik ng string
- Return value：`unmount()` — ang cleanup function para sirain ang mga event, timer, at subscription sa wika
