# Eén-klik-kopieerknopcomponent (met speech-bubble-hint en automatische reset)

Bij het eroverheen bewegen verschijnt "Kopiëren". Na het schrijven naar het klembord verschijnt "Gekopieerd"; als de browser het schrijven weigert, verschijnt "Kopiëren mislukt". De melding keert na twee seconden automatisch terug naar de oorspronkelijke staat.

## Belangrijke integratiepunten

Geef de functie die de tekst ophaalt door aan `Copy(dom, textGet)`. Gebruik bijvoorbeeld `Copy(dom, () => input.value)` om de inhoud van een invoerveld te kopiëren; de huidige waarde wordt pas bij een klik gelezen. Bij wijzigingen in de tekst is opnieuw monteren niet nodig. Roep bij het verlaten van de pagina de geretourneerde deinitialisatiefunctie aan.

## Gebruiksvoorbeeld

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Parameterbeschrijving

- `dom`: het doelknooppunt waaraan wordt gekoppeld
- `textGet()`：Functie die bij elke klik de te kopiëren tekst leest en een string moet retourneren
- Terugkeerwaarde: `unmount()`-functie voor opruiming, die gebeurtenissen, timers en taalabonnementen verwijdert
