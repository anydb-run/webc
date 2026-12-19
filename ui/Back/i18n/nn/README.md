# Rund tilbakeknapp i matt glass

Rund tilbakeknapp i matt glass, i samsvar med spesifikasjonane til dei globale verktøyknappane. Støttar lenkjesprang og tilpassa klikktilbakekall.

## Viktige punkt ved integrering

Du treng berre å sende `Back(dom, href)` ved lenking. Ved integrering med ruting sender du òg `onTap(event)` – då hindrar komponenten standardlenkinga, og tilbakekallet avgjer kvar brukaren skal. For reine knappar nyttar du ei tom adresse. Når du fjernar navigeringa, kallar du avinstalleringsfunksjonen som blir returnert.

## Bruksempel

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parametrar og returverdi

- `dom`: Vertsnoden knappen skal festast til
- `href`: Adressa lenkja skal gå til, standard `'/'`; ved ein tom streng blir det rendra som ein klikkbar knapp
- `onTap(e)`: Valfritt klikktilbakekall
- Returverdi: `unmount()`-ryddingsfunksjon som fjernar noden og frigjev hendingar og språkabonnement
