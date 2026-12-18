# Lengvas virtualios užduotos slinkties juostos konteineris

Nuslepiama natyvinė slinkties juosta ir abiomis ašimis braižomi plaukiantys traukiamieji slankstikliai.

## Naudojimo pavyzdys

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametrai ir grąžinamosios reikšmės

- `dom`: išorinis talpinantis mazgas su fiksuotu aukščiu arba plotiu
- `axis`：slinkimo kryptis, `'v'` (vertikali) arba `'h'` (horizontali)
- `cls`：pridedama stilių klasės pavadinimas
- Grąžina `[inner, sync, unmount]`: turinio konteinerį, dydžio perskaičiavimo funkciją ir sunaikinimo funkciją
