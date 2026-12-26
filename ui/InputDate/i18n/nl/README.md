# U kunt de datum, maand en het jaar handmatig invoeren of via de kalender selecteren

Selecteer de gewenste precisie. Gebruik `InputDate` voor de vertrekdatum, `InputMonth` voor de factuurmaand en `InputYear` voor het afstudeerjaar. Maanden en jaren worden niet aangevuld met fictieve dagen of maanden.

```js
const departure = InputDate(form)
departure.init('Vertrekdatum')
```

## Invoer en selectie

- Voer `20280229`, `2028/2/29` of `2028-2-29` in. Na het indrukken van Enter of het verlaten van het invoerveld wordt dit uniform weergegeven als `2028-02-29`. Ongeldige datums blijven ongewijzigd met een melding; druk op Esc om de laatst geldige waarde te herstellen.
- Klik op de kalender aan de rechterkant of druk op ↓ in het invoerveld om deze uit te klappen. Klik op het jaar of de maand bovenaan om direct te springen; gebruik de pijltjesknoppen om van pagina te wisselen. Elke week begint op maandag.
- Gebruik de pijltjestoetsen om binnen de datumblokken te navigeren, Page Up en Page Down om van pagina te wisselen, en Enter of Spatie om een datum te selecteren. Druk op Esc om de kalender in te klappen; tijdens het bladeren wordt de geselecteerde waarde niet gewijzigd.
- Onderaan kunt u de invoer wissen of via de lokale datum van het apparaat vandaag, deze maand of dit jaar selecteren.

## Precisie en retourwaarden

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Factuurmaand')
bill.setVal('2026-06')
graduation.init('Afstudeerjaar')
graduation.setVal('2024')
```

- Dezelfde module exporteert standaard `InputDate` en als named exports `InputMonth` en `InputYear`. Alle drie de ingangen accepteren een mount-container en een optionele `onChange(value)`.
- De waarden zijn respectievelijk `YYYY-MM-DD`, `YYYY-MM` en `YYYY`, met een jaarrange van 0001 tot 9999. Bij wissen is de waarde `''`. Er wordt alleen een melding verzonden wanneer een door de gebruiker ingediende geldige waarde verandert.
- `init(label)` werkt het zwevende label bij. Bij een taalwisseling kan de functie opnieuw worden aangeroepen; invoer, selectie en bladwijzerpositie blijven behouden.
- `setVal(text, notify = false)` schrijft de waarde en normaliseert de opmaak. Bij succes wordt `true` geretourneerd; bij ongeldige invoer wordt `false` geretourneerd en blijft de oorspronkelijke waarde behouden. Geef `true` door om een melding te sturen wanneer de waarde verandert.
- `getVal()` retourneert de laatst ingediende geldige waarde. `input` is het native invoerveld en ondersteunt het instellen van `name`, `required` en `disabled`. Gebruik `input.value` om de niet-ingediende ruwe tekst te lezen.
- `unmount()` klapt de kalender in en verwijdert de DOM-knopen en event listeners.
