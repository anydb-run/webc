# Schakel een instelling in of uit

Klikken op de tekst, klikken op de schakelaar of de spatiebalk indrukken na het focussen, schakelen de status. De schakelaar gebruikt een native selectievakje en ondersteunt het verzenden en resetten van formulieren, alsook toetsenbordbediening.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Bestaande profielfoto')
```

- `Switch(dom, checked, onChange)` staat standaard uit. Wanneer de gebruiker schakelt, wordt de optionele `onChange(checked)` aangeroepen, waarbij een booleaanse waarde wordt meegegeven.
- `init(text)` stelt het zichtbare label en de naam voor schermlezers in. Bij het wijzigen van de taal kan deze opnieuw worden aangeroepen; de status van de schakelaar blijft behouden.
- Gebruik `input.checked` om de status te lezen of in te stellen. Een toewijzing via code activeert de callback niet. Stel `input.disabled = true` in om de schakelaar tijdelijk uit te schakelen.
- Roep `unmount()` aan om de node en de eventlisteners te verwijderen.
