# Stapelbar, letvægtsmeddelelsesbjælke (understøtter normal- og fejltilstand)

Vis meddelelsesbjælker stablet øverst til højre på skærmen; de kan lukkes manuelt eller forsvinde automatisk.

## Eksempel på brug

```js
toast('Ændringerne er gemt', 3)
toastRender((body, close) => {
  body.textContent = 'Brugerdefineret indhold'
  close()
})
toastErr('Netværksanmodning mislykkedes')
```

## Parametre og eksport

- `toast(msg, timeout_s = 5, dom = null)`: Viser en ren tekstbaseret meddelelsesbjælke og returnerer en `close()`-lukkfunktion. Ved `timeout_s = 0` lukkes den ikke automatisk.
- `toastRender(render, timeout_s = 5, dom = null)`: `render(body, close)` tilpasser indholdet og returnerer en opryddningsfunktion.
- `toastErr(msg, timeout_s = 5, dom = null)`: Deler den underliggende implementering og viser en meddelelsesbjælke med rød fejltekst.
- Standardeksporten er identisk med `toast`
