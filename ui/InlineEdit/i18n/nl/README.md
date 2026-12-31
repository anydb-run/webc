# Ter plaatse bewerken van éénregeltekst

Geschikt voor korte teksten zoals gebruikersnamen en bijnamen. Klik op het potlood of dubbelklik op de huidige waarde; het invoerveld vervangt de weergave en selecteert de oorspronkelijke tekst. Druk op Enter of klik op het vinkje om op te slaan, of druk op Esc of klik op het kruisje om te annuleren. Als u de focus verplaatst, blijft het concept bewaard.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('gebruikersnaam', 'Deze gebruikersnaam is al in gebruik')
```

- `rename(value)` ontvangt de tekst zonder liggende spaties aan het begin en einde. Bij succesvol opslaan wordt `1` geretourneerd, bij weigering `0`, en bij een netwerkfout wordt de fout direct gegenereerd. Asynchrone retourwaarden worden ondersteund.
- Lege inhoud kan niet worden verzonden. Als de inhoud niet is gewijzigd, wordt het invoerveld direct ingeklapt. Bij een mislukte opslag blijft de invoer behouden; u kunt het na aanpassing opnieuw proberen. De optionele `onSaved(value)` wordt alleen aangeroepen als de wijziging daadwerkelijk is geslaagd.
- De laatste parameter is de `autocomplete` van het native invoerveld, met als standaard `off`.
- `init(title, invalid?)` werkt de label- en weigeringstext bij. Bij een taalwisseling kan de functie opnieuw worden aangeroepen; de huidige invoer blijft behouden.
- Een externe knop kan `start()` aanroepen om het bewerken te starten. Roep bij het verlaten van de pagina `unmount()` aan.

Bij het gezamenlijk verzenden van meerdere invoervelden kunt u `editForm` van [EditRow](https://webc.site/zh/ui/EditRow) gebruiken om het formulier op een aparte pagina te koppelen.
