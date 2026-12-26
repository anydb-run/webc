# Dubbelriktad bindning mellan lokal lagring och sidans tillstånd

Bindar strängar efter nyckelnamn i webbläsaren. Återanvänder [store](https://webc.site/zh/ui/store) för läsning och skrivning till localStorage, [rx](https://webc.site/zh/ui/rx) för att synkronisera instanser på samma sida, samt [dom](https://webc.site/zh/ui/dom) för att dela storage-lyssnare mellan flikar.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` tar ett icke-tomt nyckelnamn och en uppdateringsfunktion. Vid första bindningen anropas `apply(value)` omedelbart. När det saknas post eller lagringen inte är tillgänglig skickas en tom sträng.
- `save(value)` skriver strängen och meddelar andra bindningar med samma namn, men skriver inte tillbaka till initieraren. Duplicerade värden utlöser inget meddelande. Vid ändringar eller rensning av poster mellan flikar läses nyckeln om.
- Använd olika nyckelnamn för olika fält. Även när lagringen inte är tillgänglig kan redan monterade instanser på den aktuella siden synkroniseras.
- `unbind()` avbryter bindningen och inaktiverar den skrivfunktion som returnerades vid detta anrop. Funktionen kan anropas flera gånger.
