# Komponent for ikonknapp for kopiering med eitt klikk (med boblevarsel og automatisk tilbakestilling)

Vis «Kopier» ved hovudpeikar. Vis «Kopiert» etter skriving til utklippstavlen, og vis «Kopiering feila» når nettlesaren nekter skriving. Meldinga vender automatisk tilbake etter to sekund.

## Nøkkelpunkt ved integrering

Overgje funksjonen som hentar teksten til `Copy(dom, textGet)`. For å kopiere innhaldet i eit inndatafelt, bruk `Copy(dom, () => input.value)` – den aktuelle verdien blir først henta ved klikk. Tekstendringar krev ikkje ny montering. Kall unmonteringsfunksjonen som returneres når ein forlitar sida.

## Brukseksempel

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Parameterbeskriving

- `dom`: målnode for montering
- `textGet()`：funksjon som les teksten som skal kopierast kvar gong ein klikkar, og må returnere ei streng
- Returverdi: `unmount()`-oppryddingsfunksjon, som øydelegg hendingar, timarar og språkabonnement
