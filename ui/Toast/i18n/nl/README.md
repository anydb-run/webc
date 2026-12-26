# Gestapelde, lichte meldingsbalk (ondersteunt normale en foutstatus)

Toont een gestapelde meldingsbalk rechtsonder in het scherm, die handmatig kan worden gesloten of automatisch verdwijnt.

## Belangrijke punten voor integratie

Gebruik `toast(msg)` of `toastErr(msg)` voor één tekstregel. Als u acties wilt insluiten, gebruikt u `toastRender(render)`. `render(body, close)` kan een opruimfunctie retourneren. Stel voor aanhoudende meldingen de timeout in op 0 en bewaar de geretourneerde sluitfunctie om deze aan het einde van de taak aan te roepen.

## Gebruiksvoorbeeld

```js
toast('Wijzigingen opgeslagen', 3)
toastRender((body, close) => {
  body.textContent = 'Aangepaste inhoud'
  close()
})
toastErr('Netwerkverzoek mislukt')
```

## Parameters en exporteren

- `toast(msg, timeout_s = 5, dom = null)`: toont een melding met alleen tekst en geeft de `close()`-functie terug; bij `timeout_s = 0` wordt de melding niet automatisch gesloten
- `toastRender(render, timeout_s = 5, dom = null)`: `render(body, close)` definieert aangepaste inhoud en geeft de opruimfunctie terug
- `toastErr(msg, timeout_s = 5, dom = null)`: maakt gebruik van dezelfde onderliggende implementatie en toont een tekstmelding met rode foutstijl
- Standaard exporteren zoals `toast`
