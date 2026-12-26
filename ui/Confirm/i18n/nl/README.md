# Wacht op bevestiging van de gebruiker voordat de actie wordt uitgevoerd

Geschikt voor acties die extra bevestiging vereisen, zoals het verversen van tokens of het verwijderen van records. Klikken op 'Bevestigen' geeft `true` terug; annuleren, op Esc drukken, op de overlay klikken of op de sluitknop hieronder klikken geeft `false` terug. Nadat het pop-upvenster is gesloten en de oorspronkelijke focus is hersteld, beslist de aanroeper of er een verzoek wordt gestart.

```js
if (await Confirm('Token verversen?')) await refresh()
```

## Knoppen benoemen naar de actie

```js
const accepted = await Confirm(
  'Token verwijderen?',
  'Na verwijdering kan dit niet worden ongedaan gemaakt, de gekoppelde applicaties verliezen hun toegang.',
  'Token verwijderen',
  'Behouden'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` geeft `Promise<boolean>` terug. De titel is verplicht; de beschrijving wordt standaard verborgen weergegeven en de knoppen tonen standaard "Bevestigen" en "Annuleren".
- Alle teksten worden als platte tekst weergegeven. Bij het openen staat de focus op de annuleringsknop; met Tab wissel je tussen knoppen, met Enter of Spatiebalk voer je de huidige actie uit.
- Elke aanroep wordt afzonderlijk afgewacht. Bij overlappende vensters annuleert Esc alleen het bovenste.

## Teksten bijwerken en vervroegd sluiten

```js
const [result, init, close] = confirmOpen('Token verwijderen?')
init('Token verwijderen?', 'Na verwijdering kan dit niet worden ongedaan gemaakt.', 'Verwijderen', 'Behouden')
```

- Roep in de `$i18n`-callback van de pagina `init(title, detail?, accept?, cancel?)` aan om de teksten ter plekke bij te werken terwijl de focus behouden blijft. De standaardknopteksten worden bijgewerkt naar de desbetreffende taal.
- Roep bij het verwijderen van de pagina `close()` aan; dit annuleert alleen deze bevestiging, herhaalde aanroepen hebben geen effect. De retourwaarde van `await result` is identiek aan die van `await Confirm(...)`.
- Bij het aanpassen van de [Box](https://webc.site/zh/ui/Box)-indeling geeft `confirmMount(card, done)` `[init, unmount]` terug. Het klikken op een knop roept `done(true)` of `done(false)` aan; de buitenste laag beheert het sluiten en ontkoppelen.
