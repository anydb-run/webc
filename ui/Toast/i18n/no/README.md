# Stablede lette meldingsvarsler (støtter normal og feiltilstand)

Varselmeldinger vises stablet i øvre høyre hjørne av skjermen og kan lukkes manuelt eller forsvinne automatisk.

## Viktige punkter for tilkobling

En enkelt tekstlinje vises med `toast(msg)` eller `toastErr(msg)`. Hvis du trenger å legge inn en handling, bruker du `toastRender(render)`. `render(body, close)` kan returnere en oppryddingsfunksjon. For varige meldinger setter du tidsavbruddet til 0 og lagrer den returnerte lukkefunksjonen, som kalles når oppgaven er fullført.

## Brukseksempel

```js
toast('Endringene er lagret', 3)
toastRender((body, close) => {
  body.textContent = 'Egendefinert innhold'
  close()
})
toastErr('Nettverksforespørselen mislyktes')
```

## Parametere og eksport

- `toast(msg, timeout_s = 5, dom = null)`：Viser en ren tekstvarselboks og returnerer `close()`-lukkefunksjonen, ved `timeout_s = 0` lukkes den ikke automatisk
- `toastRender(render, timeout_s = 5, dom = null)`：`render(body, close)` for egendefinert innhold, returnerer en oppryddingsfunksjon
- `toastErr(msg, timeout_s = 5, dom = null)`：Deler den underliggende implementeringen, viser en tekstvarselboks med rød feilstil
- Standardeksport er det samme som `toast`
