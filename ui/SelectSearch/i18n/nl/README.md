# Eénkeuze-kiezer die zoeken op naam, afkorting en alias ondersteunt

Voer trefwoorden in om opties te filteren. Gebruik de pijltjestoetsen en Enter om te bevestigen, of klik met de muis of het aanraakscherm. Esc annuleert de bewerking en herstelt de oorspronkelijke optie. Wanneer het invoerveld wordt verlaten, wordt een volledige overeenkomst automatisch bevestigd. De zwevende laag wordt gepositioneerd met [dropPanel](https://webc.site/zh/ui/dropPanel). Voor lange lijsten wordt de virtuele scrollbalk van [Scroll](https://webc.site/zh/ui/Scroll) hergebruikt; na het filteren wordt de hoogte automatisch aangepast aan de inhoud.

```js
const city = SelectSearch(form)
city.init('Stad', [['tokyo', 'Tokio'], ['paris', 'Parijs']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Luchthaven', [
  ['pudong', 'Shanghai Pudong', 'PVG', ['Shanghai', 'Pudong']],
  ['haneda', 'Tokio Haneda', 'HND', ['Tokyo', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` wordt gekoppeld aan `dom`. Wanneer de gebruiker een nieuwe optie bevestigt, wordt `onChange(value)` aangeroepen. De zwevende laag heeft standaard dezelfde breedte als het invoerveld; u kunt ook een samengestelde formulierregel als uitlijningselement meegeven.
- `init(label, item_li, value?)` werkt het label en de opties ter plekke bij. Elke optie heeft de vorm `[unieke waarde, naam, afkorting?, lijst met aliassen?]`. Alle velden zijn strings; de lijst met aliassen is een stringarray. De naam ondersteunt gedeeltelijke overeenkomsten, terwijl afkortingen en aliassen op prefixen kunnen worden gezocht. Wanneer een afkorting is ingesteld, wordt deze na selectie weergegeven, met de naam erboven zwevend.
- Wanneer `value` wordt weggelaten, blijft de huidige selectie behouden; bij ongeldige waarden wordt de eerste optie geselecteerd. Een lege lijst schakelt het invoerveld uit. Bij het bijwerken van de lijst blijft het trefwoord dat de gebruiker aan het invoeren is, behouden.
- `input` is een native invoerveld. `getVal()` geeft de bevestigde waarde terug; bij een lege lijst wordt een lege string geretourneerd. `isEditing()` geeft aan of er momenteel een onbevestigde invoer is.
- `setVal(value, notify = false)` stelt de optie in en triggert standaard geen callback. Waarden die niet bestaan, worden genegeerd.
- `unmount()` sluit de zwevende laag en ruimt nodes, listeners en taalsubscriptions op.
