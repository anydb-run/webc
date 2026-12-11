# Stablede lette meldingsvarsler (støtter normal og feiltilstand)

Varselmeldinger vises stablet i øvre høyre hjørne av skjermen og kan lukkes manuelt eller forsvinne automatisk.

## Brukseksempel

```js
toast('Endringene er lagret', 3)
toastErr('Nettverksforespørselen mislyktes')
```

## Parametere og eksport

- `toast(msg_or_render, timeout_s = 5, dom, cls)`: viser varselet og returnerer `close()`-funksjonen for lukking; når `timeout_s = 0` lukkes det ikke automatisk
- `toastErr(msg_or_render, timeout_s = 5, dom)`: viser et varsel med rød feilstil
- Standardeksport er det samme som `toast`
