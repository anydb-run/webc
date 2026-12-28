# Bewerken en opslaan in de huidige regel

Links worden de veldnaam en de huidige waarde weergegeven; bij een lege waarde wordt alleen de veldnaam getoond. Klik op het potlood om het formulier uit te vouwen, druk op Enter om op te slaan of op Esc om te annuleren. Veldvalidatie wordt door [Input](https://webc.site/zh/ui/Input) afgehandeld. Bij een afgewezen indiening of een verzoekfout verschijnt er een melding boven de actieknop, en blijft het concept behouden voor een hernieuwde poging.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('Stad')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Stad', 'Vul de stadsnaam in')
```

- `EditRow(dom, value, editor, onSaved?, render?)` ontvangt de huidige tekenreeks en de editor. Standaard wordt de inhoud als tekst weergegeven; via `render(dom, value)` kunnen ook een avatar of andere elementen worden getoond, waarbij een optionale opruifunctie wordt teruggegeven.
- `editor(form, value)` geeft `[eerste invoervak, submit, unmount]` terug. Bij indienen wordt `submit()` aangeroepen; bij succes wordt de nieuwe weergavetekenreeks teruggegeven, bij afwijzing `null`, en bij een uitzondering wordt deze rechtstreeks doorgegeven. Asynchrone indiening wordt ondersteund; na een mislukking blijft de invoer behouden.
- `init(title, invalid?, action?)` werkt de veldnaam, de afwijzingsmelding en de pictogramtoelichting bij en behoudt de content die momenteel wordt bewerkt. Een externe knop kan ook `start(button)` aanroepen om de bewerking te starten.
- Na een geslaagde opslag wordt `onSaved(value)` aangeroepen. `unmount()` ruimt het formulier en de weergegeven inhoud op; reeds ingediende opslagen sturen nog steeds een melding naar de aanroeper.

## Toonregel en formulier afzonderlijk gebruiken

- `editLine(dom, onEdit, pos?)` geeft de toonregel terug. Rop `init(title, value, action)` aan om de tekst bij te werken. De `leading` aan de linkerkant kan een avatar hosten; `current` toont de huidige waarde. Het potlood toont actie-aanwijzingen via [Pop](https://webc.site/zh/ui/Pop), standaard aan de linkerkant. Klikken op het potlood roept `onEdit` aan; bij verlaten van de pagina wordt `unmount()` aangeroepen.
- `editForm(dom, editor, value, onSaved, onCancel)` monteert het formulier binnen de opgegeven container en geeft `[init, unmount]` terug. Rop `init(invalid)` aan om de afwijzingsmelding in te stellen. De editor kan als derde parameter de opslaknop ontvangen; stel `disabled` in totdat de inhoud gereed is.
- Bij het aanpassen van slechts één regel kort tekst kan [InlineEdit](https://webc.site/zh/ui/InlineEdit) rechtstreeks worden gebruikt.
