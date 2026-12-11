# Gestapelde, lichte meldingsbalk (ondersteunt normale en foutstatus)

Toont een gestapelde meldingsbalk rechtsonder in het scherm, die handmatig kan worden gesloten of automatisch verdwijnt.

## Gebruiksvoorbeeld

```js
toast('Wijzigingen opgeslagen', 3)
toastErr('Netwerkverzoek mislukt')
```

## Parameters en exporteren

- `toast(msg_or_render, timeout_s = 5, dom, cls)`：Toont een melding en geeft de `close()`-functie terug om deze te sluiten. Wanneer `timeout_s = 0` is, wordt de melding niet automatisch gesloten.
- `toastErr(msg_or_render, timeout_s = 5, dom)`：Toont een foutmelding met een rode stijl
- Standaard exporteren zoals `toast`
